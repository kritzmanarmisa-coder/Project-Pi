// Same-tab Google OAuth with PKCE. Only the short-lived verifier survives the redirect.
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
  clearInterval(syncTimer)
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
async function bootPi(){
  const params=new URLSearchParams(location.search)
  const code=params.get('code')
  if(!code&&!params.has('error')&&!location.hash)return
  history.replaceState(null,'',location.pathname)
  el('loginButton').disabled=true
  try{
    const stored=sessionStorage.getItem(verifierKey)
    sessionStorage.removeItem(verifierKey)
    const proof=stored&&JSON.parse(stored)
    if(!code||!proof||Date.now()-proof.time>600000)throw Error('Login was cancelled or expired. Start again here using your authorized Google account.')
    const user=await cloud.exchange(code,proof.verifier)
    const result=await cloud.read(-1)
    activeUser=user
    adopt(result)
    setupUI()
    decorate(el('menu'))
    el('login').hidden=true;el('top').hidden=false;el('app').hidden=false
    home()
    syncTimer=setInterval(()=>{if(!document.hidden)syncNow()},15000)
  }catch(e){lockApp(e.message)}
}
window.addEventListener('pagehide',()=>{
  if(activeUser){clearScreen();cloud.logout().catch(()=>{})}
})
window.addEventListener('pageshow',event=>{if(event.persisted)clearScreen()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()})
bootPi()
