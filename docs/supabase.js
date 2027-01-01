// Small Supabase Auth + PostgREST client. Persist login separately from financial records.
const cloud=(()=>{
  const {url,publishableKey}=window.PI_CONFIG
  let session=null,refresh=null
  const key='pi52:'+url+':'+new URL('.',location.href).pathname
  const activity=key+':last', receiptKey=key+':receipt', idle=24*60*60*1000
  let persistent=true, last=0
  function get(k){
    try{return localStorage.getItem(k)}catch{persistent=false;return null}
  }
  function put(k,v){
    try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}
    catch{persistent=false}
  }
  function saved(){
    try{return JSON.parse(get(key))}catch{return null}
  }
  function valid(){
    if(!session)return false
    const value=saved()
    if(persistent){
      if(value?.id!==session.id)return false
      last=Number(get(activity))
    }
    return last>0&&Date.now()-last<idle
  }
  function touch(){
    if(!valid())return false
    last=Date.now()
    put(activity,String(last))
    return true
  }
  function resume(){
    session=saved()
    if(!session)return null
    if(!valid()||!session.profile||!session.refresh||!session.token){
      put(key,null);put(activity,null);session=null;return null
    }
    return session.profile
  }
  function rememberReceipt(id,mode){
    try{
      if(id&&session)sessionStorage.setItem(receiptKey,JSON.stringify({id,mode,session:session.id}))
      else sessionStorage.removeItem(receiptKey)
    }catch{}
  }
  function previousReceipt(){
    try{
      const r=JSON.parse(sessionStorage.getItem(receiptKey))
      if(r&&r.session===session?.id)return r
    }catch{}
    return null
  }
  const configured=()=>/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&/^sb_publishable_[\w-]+$/.test(publishableKey)&&!publishableKey.includes('REPLACE_ME')
  async function post(endpoint,body,bearer){
    if(!configured())throw Error('Finish config.js using the instructions in SETUP.md.')
    const headers={apikey:publishableKey,'Content-Type':'application/json'}
    if(bearer)headers.Authorization='Bearer '+bearer
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),25000)
    try{
      const response=await fetch(url+endpoint,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal})
      const result=await response.json().catch(()=>null)
      if(!response.ok){
        const conflict=result?.message==='PI_CONFLICT'
        const err=Error(conflict?'Another device saved changes.':result?.message==='Invalid or duplicate reference'?'The backup contains duplicate or invalid references.':response.status===403?'Access denied. Use the authorized Google account.':response.status===404?'Check your project URL and run schema.sql.':'Request failed. Check your connection and Supabase setup.')
        err.locked=[401,403].includes(response.status)||(response.status===400&&endpoint.includes('grant_type=refresh_token'))
        err.conflict=conflict
        throw err
      }
      return result
    }finally{clearTimeout(timer)}
  }
  function accept(data,profile){
    if(!data?.access_token||!data.refresh_token)throw Object.assign(Error('Sign-in failed. Please try again.'),{locked:true})
    if(profile){
      session={id:crypto.randomUUID(),profile}
      last=Date.now()
      put(activity,String(last))
    }
    session={...session,token:data.access_token,refresh:data.refresh_token,expires:Date.now()+data.expires_in*1000}
    put(key,JSON.stringify(session))
  }
  function requireSession(){
    if(!valid())throw Object.assign(Error('Please sign in again.'),{locked:true})
  }
  async function rotate(){
    requireSession()
    if(persistent)session=saved()
    if(session.expires>Date.now()+90000)return
    const id=session.id
    const data=await post('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh})
    requireSession()
    if(session.id!==id)throw Error('Session changed.')
    accept(data)
  }
  async function token(){
    requireSession()
    if(session.expires<=Date.now()+90000){
      if(!refresh)refresh=(navigator.locks?navigator.locks.request(key,rotate):rotate()).finally(()=>{refresh=null})
      await refresh
    }
    requireSession()
    return session.token
  }
  async function rpc(name,body){
    const requestToken=await token()
    const result=await post('/rest/v1/rpc/'+name,body,requestToken)
    requireSession()
    if(!session||!Number.isSafeInteger(result?.revision))throw Error('Unable to confirm cloud state.')
    return result
  }
  return {
    url,configured,resume,touch,valid,rememberReceipt,previousReceipt,key,activity,
    remaining:()=>Math.max(1,last+idle-Date.now()),
    async exchange(code,verifier){
      const data=await post('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:verifier})
      const google=data.user.identities?.find(i=>i.provider==='google')?.identity_data
      if(!google)throw Error('Use Google to log in.')
      const name=google.full_name||google.name||data.user.email.split('@')[0]
      const profile={name,first:google.given_name||name.trim().split(/\s+/)[0],email:data.user.email,picture:google.picture||google.avatar_url||''}
      accept(data,profile)
      return profile
    },
    read:known_revision=>rpc('pi_load',{known_revision}),
    write:(expected_revision,new_data,operation,record_index)=>rpc('pi_save',{expected_revision,new_data,operation,record_index}),
    async logout(){
      const previous=session
      if(previous&&saved()?.id===previous.id){put(key,null);put(activity,null)}
      session=null
      rememberReceipt()
      if(previous)await post('/auth/v1/logout?scope=local',{},previous.token)
    }
  }
})()

let revision=-1,activeUser=null,syncTimer,checking=false,saving=false,piScreen='',pendingUpdate=false
function adopt(result){
  revision=result.revision
  db=result.data
  raw=JSON.stringify(db)
  pendingUpdate=false
  el('sync').textContent='Synced'
}
function showCloudChange(result){
  if(!activeUser)return
  if(result.revision!==revision){
    if(piScreen==='dashboard'&&!el('popup').open){
      adopt(result);applyTheme();home()
    }else{
      pendingUpdate=true
      el('sync').textContent='Updates available · Refresh'
    }
  }else el('sync').textContent=pendingUpdate?'Refresh required':'Synced'
}
async function syncNow(manual=false){
  if(!activeUser||saving||checking)return
  if(manual&&piScreen!=='dashboard'&&!await popupBox('Refresh records?','Return home with the latest cloud records? Unsaved form entries will be lost.','Refresh'))return
  const before=revision
  checking=true
  try{
    const result=await cloud.read(before)
    if(!activeUser||saving||revision!==before)return
    if(manual){pendingUpdate=false;if(result.data)adopt(result);applyTheme();home();el('sync').textContent='Synced'}
    else showCloudChange(result)
  }catch(e){
    if(e.locked)lockApp('Please log in again.')
    else el('sync').textContent='Offline · Retry'
  }finally{checking=false}
}
async function save(d,action='settings',index=-1){
  if(!activeUser||saving)return false
  if(pendingUpdate){await warnUser('Changes detected. Use Refresh at the top before editing again.');return false}
  saving=true
  el('app').inert=true
  el('top').inert=true
  el('sync').textContent='Saving…'
  try{
    const result=await cloud.write(revision,d,action,index)
    if(!activeUser)return false
    adopt(result)
    return true
  }catch(e){
    if(e.locked){lockApp('Access expired. Please log in again.');return false}
    pendingUpdate=true
    el('sync').textContent='Refresh required'
    await warnUser((e.conflict?'Your changes were not saved. Another device updated the records.':'Save not confirmed. '+e.message)+' Refresh at the top and check history before trying again.')
    return false
  }finally{
    saving=false
    el('app').inert=false
    el('top').inert=false
  }
}
