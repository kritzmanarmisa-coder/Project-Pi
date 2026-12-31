-- PROJECT: Pi 5.0. Run as postgres in a dedicated Supabase project.
-- The web application receives no table privileges on the private schema.
begin;
create schema if not exists pi_private;
revoke all on schema pi_private from public, anon, authenticated;
create table if not exists pi_private.ledger (
  owner_id uuid primary key references auth.users(id) on delete restrict,
  revision bigint not null default 0,
  payload jsonb not null default '{"version":1,"members":[],"records":[],"prices":{},"roll":57,"limits":{}}',
  updated_at timestamptz not null default now()
);
create table if not exists pi_private.activity (
  owner_id uuid not null references auth.users(id) on delete restrict,
  revision bigint not null,
  action text not null,
  reference text,
  created_at timestamptz not null default now(),
  primary key(owner_id,revision)
);
alter table pi_private.ledger enable row level security;
alter table pi_private.activity enable row level security;
revoke all on pi_private.ledger, pi_private.activity from public,anon,authenticated;
-- With no direct policies these tables deny all browser access. Every RPC checks identity.
create or replace function pi_private.owner_id() returns uuid
language plpgsql stable security definer set search_path='' as $$
declare
  uid uuid := auth.uid();
  allowed constant text := 'kritzman.armisa@deped.gov.ph';
begin
  if uid is null or not exists (
    select 1 from auth.users u join auth.identities i on i.user_id=u.id
      join auth.sessions s on s.user_id=u.id
    where u.id=uid and lower(u.email)=allowed and u.email_confirmed_at is not null
      and lower(auth.jwt()->>'email')=allowed
      and i.provider='google' and lower(i.identity_data->>'email')=allowed
      and i.identity_data->>'email_verified'='true'
      and s.id::text=auth.jwt()->>'session_id'
      and (auth.jwt()->'amr') @> '[{"method":"oauth"}]'::jsonb
  ) then raise exception 'Not authorized' using errcode='42501'; end if;
  return uid;
end $$;
revoke all on function pi_private.owner_id() from public,anon,authenticated;

-- Optional Before User Created hook. Enable in Authentication > Hooks.
create or replace function public.pi_before_user_created(event jsonb) returns jsonb
language plpgsql set search_path='' as $$
begin
  if lower(event#>>'{user,email}')='kritzman.armisa@deped.gov.ph'
    and event#>>'{user,app_metadata,provider}'='google' then return '{}'::jsonb; end if;
  return '{"error":{"http_code":403,"message":"This account is not invited."}}'::jsonb;
end $$;
revoke all on function public.pi_before_user_created(jsonb) from public,anon,authenticated;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.pi_before_user_created(jsonb) to supabase_auth_admin;

create or replace function public.pi_load(known_revision bigint default -1) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  u uuid:=pi_private.owner_id();
  r pi_private.ledger%rowtype;
begin
  select * into r from pi_private.ledger where owner_id=u;
  if not found then
    insert into pi_private.ledger(owner_id) values (u) on conflict do nothing;
    select * into strict r from pi_private.ledger where owner_id=u;
  end if;
  return jsonb_build_object('revision',r.revision,'data',case when known_revision=r.revision then null else r.payload end);
end $$;

-- Preserve sequence high-water marks in the locked ledger, including after deletion/restore.
create or replace function public.pi_save(expected_revision bigint, new_data jsonb, operation text, record_index integer default -1)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  u uuid:=pi_private.owner_id();
  r pi_private.ledger%rowtype;
  d jsonb:=new_data;
  lim jsonb;
  item jsonb;
  prefix text;
  ref text;
  seq integer;
  digits integer:=5;
  old_count integer;
  path text[];
  entry record;
  rec_date date;
begin
  select * into strict r from pi_private.ledger where owner_id=u for update;
  if r.revision is distinct from expected_revision then
    raise exception 'PI_CONFLICT' using errcode='40001';
  end if;
  if operation is null or operation not in ('transaction','payment','release','delete','restore','member','settings','profile')
    or (d->>'version') is distinct from '1'
    or jsonb_typeof(d->'members') is distinct from 'array'
    or jsonb_typeof(d->'records') is distinct from 'array'
    or jsonb_typeof(d->'prices') is distinct from 'object'
    then raise exception 'Invalid data'; end if;
  lim:=coalesce(r.payload->'limits','{}'::jsonb);
  old_count:=jsonb_array_length(r.payload->'records');
  if operation='restore' then
    for entry in select key,value from jsonb_each_text(coalesce(d->'limits','{}'::jsonb)) loop
      if entry.key ~ '^PI-[0-9]{4}-([0-9]{2}-)?$' and entry.value ~ '^[0-9]{1,5}$' then
        lim:=jsonb_set(lim,array[entry.key],to_jsonb(greatest(coalesce((lim->>entry.key)::integer,0),entry.value::integer)));
      end if;
    end loop;
    for entry in
      select id,count(*) as copies from (
        select x->>'id' as id from jsonb_array_elements(d->'records') x
        union all
        select p->>'id' from jsonb_array_elements(d->'records') x,
          lateral jsonb_array_elements(x->'pay') p where p ? 'id'
      ) ids group by id
    loop
      if entry.copies>1 or entry.id is null or entry.id !~ '^PI-([A-Z0-9]+|[0-9]{4}-([0-9]{2}-[0-9]{3,5}|[0-9]{5}))$'
        then raise exception 'Invalid or duplicate reference'; end if;
      if entry.id ~ '^PI-[0-9]{4}-' then
        prefix:=regexp_replace(entry.id,'[0-9]+$','');
        seq:=substring(entry.id from '([0-9]+)$')::integer;
        lim:=jsonb_set(lim,array[prefix],to_jsonb(greatest(seq,coalesce((lim->>prefix)::integer,0))));
      end if;
    end loop;
  elsif operation='transaction' then
    if jsonb_array_length(d->'records')<>old_count+1 or ((d->'records') - old_count)<>r.payload->'records'
      then raise exception 'Invalid append'; end if;
    item:=d->'records'->old_count;
    rec_date:=(item->>'date')::date;
    path:=array['records',old_count::text,'id'];
  elsif operation in ('payment','release','delete') then
    if record_index is null or record_index<0 or record_index>=old_count then raise exception 'Unknown record'; end if;
    item:=r.payload->'records'->record_index;
    ref:=item->>'id';
    if operation='delete' then
      d:=jsonb_set(d,'{records}',(r.payload->'records') - record_index);
    else
      if not (item ? 'pay') or item ? 'release' or
        ((d->'records') - record_index)<>((r.payload->'records') - record_index) then raise exception 'Invalid order'; end if;
      if operation='payment' then
        if (d->'records'->record_index #- '{pay,-1}') is distinct from item then raise exception 'Invalid payment'; end if;
        path:=array['records',record_index::text,'pay','-1','id'];
        rec_date:=(d#>>array['records',record_index::text,'pay','-1','date'])::date;
      elsif ((d->'records'->record_index) - 'release') is distinct from item or
        (select sum((p->>'amount')::bigint) from jsonb_array_elements(item->'pay') p)<>(item->>'amount')::bigint then
        raise exception 'Release requires full payment';
      end if;
    end if;
  elsif d->'records' is distinct from r.payload->'records' then raise exception 'Invalid change';
  end if;
  if path is not null then
    prefix:='PI-'||to_char(rec_date,'YYYY')||'-';
    if operation='transaction' and item ? 'pay' then
      if coalesce(item->>'batch','') !~ '^[0-9]{2}$' then raise exception 'Invalid batch'; end if;
      prefix:=prefix||(item->>'batch')||'-';
      digits:=3;
    end if;
    seq:=coalesce((lim->>prefix)::integer,0)+1;
    if prefix is null or length(seq::text)>digits then raise exception 'Reference limit reached'; end if;
    ref:=prefix||lpad(seq::text,digits,'0');
    lim:=jsonb_set(lim,array[prefix],to_jsonb(seq));
    d:=jsonb_set(d,path,to_jsonb(ref));
  end if;
  d:=jsonb_set(d,'{limits}',lim);
  update pi_private.ledger set revision=r.revision+1,payload=d,updated_at=now() where owner_id=u;
  insert into pi_private.activity(owner_id,revision,action,reference) values(u,r.revision+1,operation,ref);
  return jsonb_build_object('revision',r.revision+1,'data',d);
end $$;
revoke all on function public.pi_load(bigint),public.pi_save(bigint,jsonb,text,integer) from public,anon,authenticated;
grant execute on function public.pi_load(bigint),public.pi_save(bigint,jsonb,text,integer) to authenticated;
commit;
