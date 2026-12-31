// Small Supabase Auth + PostgREST client. No persistent session or financial cache.
const cloud=(()=>{
  const {url,publishableKey}=window.PI_CONFIG
  let session=null,refresh=null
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
        err.locked=[401,403].includes(response.status)
        err.conflict=conflict
        throw err
      }
      return result
    }finally{clearTimeout(timer)}
  }
  function accept(data){
    if(!data?.access_token||!data.refresh_token)throw Error('Sign-in failed. Please try again.')
    session={token:data.access_token,refresh:data.refresh_token,expires:Date.now()+data.expires_in*1000}
  }
  async function token(){
    if(!session)throw Object.assign(Error('Please sign in again.'),{locked:true})
    if(session.expires<Date.now()+90000){
      const before=session
      if(!refresh)refresh=post('/auth/v1/token?grant_type=refresh_token',{refresh_token:before.refresh})
        .then(data=>{if(session===before)accept(data)})
        .catch(e=>{e.locked=true;throw e}).finally(()=>{refresh=null})
      await refresh
    }
    if(!session)throw Error('Signed out.')
    return session.token
  }
  async function rpc(name,body){
    const result=await post('/rest/v1/rpc/'+name,body,await token())
    if(!session||!Number.isSafeInteger(result?.revision))throw Error('Unable to confirm cloud state.')
    return result
  }
  return {
    url,configured,
    async exchange(code,verifier){
      const data=await post('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:verifier})
      accept(data)
      const google=data.user.identities?.find(i=>i.provider==='google')?.identity_data
      if(!google)throw Error('Use Google to log in.')
      const name=google.full_name||google.name||data.user.email.split('@')[0]
      return {name,first:google.given_name||name.trim().split(/\s+/)[0],email:data.user.email,picture:google.picture||google.avatar_url||''}
    },
    read:known_revision=>rpc('pi_load',{known_revision}),
    write:(expected_revision,new_data,operation,record_index)=>rpc('pi_save',{expected_revision,new_data,operation,record_index}),
    async logout(){
      const previous=session
      session=null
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
