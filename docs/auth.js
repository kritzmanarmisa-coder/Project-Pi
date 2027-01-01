// Google OAuth with PKCE. Only real user interactions extend the local idle window.
const verifierKey='pi-login:'+location.pathname
const returnURL=location.origin+location.pathname
const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
async function beginLogin(){
  const button=el('loginButton')
  button.disabled=true
  try{
    if(!cloud.configured())throw Error('Complete the Supabase setup in SETUP.md and enter the project URL and publishable key in config.js.')
    if(!window.isSecureContext||location.protocol==='file:')throw Error('Use the HTTPS Pages URL or the local test server. Opening index.html directly does not support sign-in.')
    const verifier=base64url(crypto.getRandomValues(new Uint8Array(48)))
    const challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))))
    sessionStorage.setItem(verifierKey,JSON.stringify({verifier,time:Date.now()}))
    const params=new URLSearchParams({provider:'google',redirect_to:returnURL,code_challenge:challenge,code_challenge_method:'s256',prompt:'select_account',scopes:'openid email profile'})
    location.assign(cloud.url+'/auth/v1/authorize?'+params)
  }catch(e){button.disabled=false;warnUser(e.message)}
}
function clearScreen(){
  piMobile.reset()
  clearInterval(syncTimer);clearTimeout(idleTimer)
  el('app').inert=el('top').inert=false
  activeUser=null;db=null;raw='';revision=-1;filtered=[];copies=[];report=null
  pendingUpdate=false
  el('top').hidden=true;el('app').hidden=true;el('app').replaceChildren()
  el('menuToggle').open=false
  const popup=el('popup')
  if(popup.open)popup.close()
  popup.replaceChildren()
  el('login').hidden=false;el('loginButton').disabled=false
  document.documentElement.dataset.theme='light'
}
function lockApp(message){
  clearScreen()
  cloud.logout().catch(()=>{})
  if(message)warnUser(message)
}
async function logoutPi(){
  if(!await popupBox('Log out?','Are you sure you want to log out of PROJECT: Pi?','Log out'))return
  clearScreen()
  el('loginButton').disabled=true
  try{await cloud.logout()}
  catch{warnUser('This tab is locked. Server sign-out could not be confirmed. Check your connection.')}
  finally{el('loginButton').disabled=false}
}
let idleTimer,starting=false
function scheduleIdle(){
  clearTimeout(idleTimer)
  if(!activeUser)return
  if(!cloud.valid())return lockApp()
  idleTimer=setTimeout(scheduleIdle,cloud.remaining())
}
function checkActivity(e){
  if(!activeUser||!e.isTrusted||document.hidden)return
  if(!cloud.touch()){
    e.preventDefault()
    e.stopImmediatePropagation()
    lockApp()
  }
}
for(const event of ['pointerdown','click','keydown','input','wheel','touchstart']){
  document.addEventListener(event,checkActivity,{capture:true,passive:false})
}
async function bootPi(){
  if(starting||activeUser)return
  starting=true
  const params=new URLSearchParams(location.search)
  const code=params.get('code'),callback=!!code||params.has('error')
  if(callback)history.replaceState(null,'',location.pathname)
  el('loginButton').disabled=true
  try{
    let user
    if(callback){
      const stored=sessionStorage.getItem(verifierKey)
      sessionStorage.removeItem(verifierKey)
      const proof=stored&&JSON.parse(stored)
      if(!code||!proof||Date.now()-proof.time>600000)throw Error('Login was cancelled or expired. Start again here using your authorized Google account.')
      user=await cloud.exchange(code,proof.verifier)
    }else user=cloud.resume()
    if(!user)return
    const result=await cloud.read(-1)
    if(!cloud.valid())return lockApp()
    activeUser=user
    adopt(result)
    setupUI()
    decorate(el('menu'))
    el('login').hidden=true;el('top').hidden=false;el('app').hidden=false
    const saved=cloud.previousReceipt()
    const i=db.records.findIndex(r=>r.id===saved?.id)
    if(i>=0)receipt(i,saved.mode==='Separate'?'Separate':'Together')
    else home()
    scheduleIdle()
    syncTimer=setInterval(()=>{if(!document.hidden&&activeUser&&cloud.valid())syncNow()},15000)
  }catch(e){
    if(e.locked||!cloud.valid())lockApp(e.message)
    else if(await popupBox('Cannot open records',e.message+' Check your connection and retry.','Retry'))setTimeout(bootPi,0)
  }finally{starting=false;el('loginButton').disabled=false}
}
function resumePi(){
  if(document.hidden||!activeUser)return
  if(!cloud.valid())return lockApp()
  scheduleIdle()
  piMobile.resume()
  if(!saving)el('app').inert=el('top').inert=false
  if(!el('popup').open)syncNow()
}
window.addEventListener('pageshow',resumePi)
window.addEventListener('focus',resumePi)
window.addEventListener('online',resumePi)
document.addEventListener('visibilitychange',resumePi)
window.addEventListener('storage',e=>{
  if(activeUser&&(e.key===cloud.key||e.key===null)&&!cloud.valid())lockApp()
})
bootPi()
