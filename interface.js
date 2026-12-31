// Shared interface helpers. All preferences are stored in the existing local backup.
const grades=Array.from({length:6},(_,i)=>'Grade '+(i+7))
const gradeLabel=value=>grades.find(g=>g===value||String(value).trim()===g.slice(6))||value
const sortedTeachers=()=>db.members.map((m,i)=>({...m,i,grade:gradeLabel(m.grade)}))
  .sort((a,b)=>a.full.localeCompare(b.full,'en',{sensitivity:'base'})||a.grade.localeCompare(b.grade,'en',{numeric:true}))

function setupUI(){
  applyTheme()
  const menu=el('menuToggle')
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target)||e.target.closest('#menu button:not(:disabled)'))menu.open=false
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}
  })
  document.addEventListener('focusin',e=>{if(!menu.contains(e.target))menu.open=false})
  // Use the same dialog for required fields and range validation.
  document.addEventListener('invalid',e=>{
    e.preventDefault()
    if(!el('popup').open){
      const input=e.target
      const label=input.closest('label')?.firstChild.textContent.trim()
      warnUser((label?label+'\n':'')+input.validationMessage).then(()=>input.focus())
    }
  },true)
}
function popupBox(title,message,action='',tone='normal'){
  const box=el('popup')
  if(box.open)return Promise.resolve(false)
  const path=tone==='success'?'M4 12l5 5L20 6':tone==='danger'?'M12 7v6m0 3v1M12 2L1 21h22Z':'M12 10v7m0-11v1M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0'
  box.className=tone
  box.innerHTML=`<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
    <h2 id="promptTitle">${esc(title)}</h2><div id="promptText">${esc(message)}</div>
    <div class="response">${action?'<button id="cancelPrompt">Cancel</button>':''}
    <button class="primary" id="acceptPrompt">${esc(action||'OK')}</button></div>`
  return new Promise(resolve=>{
    let closing=false
    function finish(value){
      if(closing)return
      closing=true
      box.classList.add('leaving')
      setTimeout(()=>{box.close();resolve(value)},110)
    }
    box.oncancel=event=>{event.preventDefault();finish(false)}
    if(action)el('cancelPrompt').onclick=()=>finish(false)
    el('acceptPrompt').onclick=()=>finish(true)
    box.showModal()
  })
}
function warnUser(message){return popupBox('Please check',message,'','danger')}
function done(message){return popupBox('Success',message,'','success')}
function applyTheme(){
  document.documentElement.dataset.theme=db.theme==='dark'?'dark':'light'
}
function chooseTheme(mode){
  save({...db,theme:mode})
  applyTheme()
}
function settings(i=-1){
  page('Settings',`
    <section class="card"><h2>Appearance</h2>
    <label>Theme<select onchange="chooseTheme(this.value)">
    <option value="light">Light mode</option><option value="dark" ${db.theme==='dark'?'selected':''}>Dark mode</option>
    </select></label></section>
    <form onsubmit="saveOpeningBalance(event)">
    <h2>Financial statement</h2>
    <label>Initial cash on hand (₱)<input type="number" name="opening" step="0.01" min="-99999999999" max="99999999999" value="${(db.initialCash??0)/100}" required></label>
    <p>This amount precedes the first general transaction. Unfiltered Excel statements carry balances across years. Filtered exports start at zero.</p>
    <button class="primary">Save starting balance</button></form>
    <section class="card"><h2>Printer</h2>
    <label>Thermal paper size<select onchange="save({...db,roll:Number(this.value)})">
    <option value="57">PT-210 · 57 × 40 mm (48 mm print)</option>
    <option value="67" ${db.roll===67?'selected':''}>67 mm · compatible printers only</option>
    </select></label><p>Use continuous paper, 100% scale, no margins and no headers or footers.</p></section>
    <section class="card"><h2>Backup &amp; restore</h2>
    <p>Keep a private backup of all years, teachers, profile and settings. Restoring replaces this browser’s current records.</p>
    ${btn('Export backup','backup()','primary')}<hr>
    <label>Restore from backup<input type=file accept=".json" onchange="restore(this.files[0]);this.value=''"></label></section>`,
    i<0?'home()':'receipt('+i+')')
}
let profilePicture=''
function editProfile(){
  const p=db.profile||{full:'Kritzman E. Armisa',position:'Treasurer',department:'Mathematics Department'}
  profilePicture=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.picture||'')?p.picture:''
  page('Profile',`<form onsubmit="saveProfile(event)">
    <div class="row"><img id="portrait" alt="Profile picture"><label>Profile picture<input type="file" accept="image/*" onchange="loadPicture(this)"></label>
    ${btn('Remove picture',"setPicture('');this.form.querySelector('input').value=''")}</div>
    ${field('full','Full name','text',p.full)+field('position','Position','text',p.position)+field('department','Department','text',p.department)}
    <p>Only your profile changes. The homepage greeting and receipt details stay the same.</p>
    <button class="primary" id="saveProfileButton">Save profile</button></form>`)
  setPicture(profilePicture)
}
function setPicture(url){
  profilePicture=url
  const photo=el('portrait')
  photo.hidden=!url
  if(url)photo.src=url
  else photo.removeAttribute('src')
}
async function loadPicture(input){
  const file=input.files[0]
  if(!file)return
  const button=el('saveProfileButton')
  button.disabled=true
  const url=URL.createObjectURL(file)
  try{
    const img=new Image()
    img.src=url
    await img.decode()
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=320
    const size=Math.min(img.naturalWidth,img.naturalHeight)
    canvas.getContext('2d').drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,0,0,320,320)
    if(input.isConnected&&file===input.files[0])setPicture(canvas.toDataURL('image/jpeg',.85))
  }catch{if(input.isConnected)warnUser('Select a readable image file.')}
  finally{URL.revokeObjectURL(url);button.disabled=false}
}
function saveProfile(e){
  e.preventDefault()
  const p=values(e.target)
  if(p&&save({...db,profile:{...p,picture:profilePicture}}))done('Your profile has been saved.')
}
function members(edit=-1){
  const m=db.members[edit]||{full:'',grade:'Grade 7'}
  page('Members',`<form onsubmit="saveTeacher(event,${edit})">
    <h2>${edit<0?'Add teacher':'Edit teacher'}</h2>
    <div class="grid fields">${field('full','Full name','text',m.full)+select('grade','Grade level',grades,gradeLabel(m.grade))}</div>
    <button class="primary">${edit<0?'Add teacher':'Save changes'}</button> ${edit<0?'':btn('Cancel','members()')}</form>
    <h2>Teachers · ${db.members.length}</h2>
    <div class="grid fields" oninput="renderTeachers()">${teacherFilters()}</div>
    <section id="teacherList"></section>`)
  renderTeachers()
}
function teacherFilters(){
  return '<label>Search teachers<input id="teacherQuery" type="search" placeholder="Full name"></label><label>Grade level<select id="teacherGrade">'+options(['All grades',...grades])+'</select></label>'
}
function matchesTeacher(m){
  const query=el('teacherQuery').value.trim().toLowerCase(),grade=el('teacherGrade').value
  return m.full.toLowerCase().includes(query)&&(grade==='All grades'||m.grade===grade)
}
function renderTeachers(){
  const target=el('teacherList')
  target.innerHTML=sortedTeachers().filter(matchesTeacher).map(m=>`<div class="card row">
    <span>${esc(m.full)}<br><small>${esc(m.grade)}</small></span>
    ${btn('Edit','members('+m.i+')','right')+btn('Delete','removeMember('+m.i+')','deleteTeacher')}</div>`).join('')||'<p>No teachers to display.</p>'
  decorate(target)
}
async function saveTeacher(event,index){
  event.preventDefault()
  const teacher=values(event.target)
  if(!teacher)return
  const list=db.members.slice()
  if(list.some((x,i)=>i!==index&&x.full.toLowerCase()===teacher.full.toLowerCase()&&gradeLabel(x.grade)===teacher.grade)
     &&!await popupBox('Possible duplicate',teacher.full+' already appears in this grade.','Save anyway'))return
  list[index<0?list.length:index]=teacher
  if(save({...db,members:list})){members();done(index<0?'Teacher added.':'Teacher updated.')}
}
async function removeMember(index){
  if(await popupBox('Delete teacher?',db.members[index].full+' will be removed from the checklist. Existing receipts will remain.','Delete','danger')
    &&save({...db,members:db.members.filter((_,i)=>i!==index)})){members();done('Teacher removed.')}
}

// Use the grade stored on the payment, so directory changes cannot alter a reprint.
function receiptOrder(a,b){
  const rank=m=>{
    const n=grades.indexOf(gradeLabel(m.grade))
    return n<0?grades.length:n
  }
  return rank(a)-rank(b)||a.full.localeCompare(b.full,'en',{sensitivity:'base'})
}
function gradeSections(){
  const grouped=new Map()
  for(const teacher of sortedTeachers().sort(receiptOrder)){
    const grade=teacher.grade||'Unassigned'
    if(!grouped.has(grade))grouped.set(grade,[])
    grouped.get(grade).push(teacher)
  }
  return [...grouped].map(([grade,teachers])=>`<section>
    <label class="gradeHeading">
      <input type="checkbox" oninput="selectGrade(this)">
      ${esc(grade)} <small></small>
    </label>
    ${teachers.map(m=>`<label data-teacher="${m.i}"><input type="checkbox" name="pick${m.i}"> ${esc(m.full)}</label>`).join('')}
  </section>`).join('')
}
function groupForm(){
  return `${field('payer','Name of Payer','text','','required autocomplete="off"')}
    <p class="payerHint">The payer is counted only if selected below.</p>
    <h2>Select teachers</h2>
    <label>Search teachers<input id="teacherQuery" type="search" placeholder="Full name"></label>
    <div class="gradeButtons">
      <button type="button" id="pickAll" aria-pressed="false" onclick="selectTeachers(true)">Select All</button>
      ${btn('Deselect All','selectTeachers(false)')}
    </div>
    <small>Both buttons apply to visible names. A grade checkbox selects the whole grade, including names hidden by search.</small>
    <div id="roster">${gradeSections()}</div>
    <p id="groupCount" aria-live="polite"></p>
    ${amount('amount','Amount per teacher (₱)')+purposeField('')+field('note','Description (optional)','text','','')}
    <h3 id="groupTotal" aria-live="polite"></h3>`
}
function updateGroup(){
  const root=el('roster'),query=el('teacherQuery').value.trim().toLowerCase()
  let selected=0,visible=0,shownChecked=0
  for(const section of root.children){
    const rows=section.querySelectorAll('[data-teacher]')
    let checked=0,shown=0
    for(const row of rows){
      row.hidden=!db.members[row.dataset.teacher].full.toLowerCase().includes(query)
      if(!row.hidden)shown++
      if(row.firstElementChild.checked){
        checked++
        if(!row.hidden)shownChecked++
      }
    }
    const toggle=section.querySelector('input')
    toggle.checked=checked===rows.length
    toggle.indeterminate=checked>0&&!toggle.checked
    section.querySelector('small').textContent=checked+' / '+rows.length
    section.hidden=!shown
    selected+=checked
    visible+=shown
  }
  el('pickAll').disabled=!visible
  el('pickAll').setAttribute('aria-pressed',String(visible>0&&shownChecked===visible))
  el('groupCount').textContent=selected+' selected in total · '+visible+' shown'
  el('groupTotal').textContent='Total · '+php(selected*money(root.closest('form').elements.amount.value))
}
function selectTeachers(checked){
  for(const row of el('roster').querySelectorAll('[data-teacher]'))if(!row.hidden)row.firstElementChild.checked=checked
  updateGroup()
}

// The input event bubbles up to the form, which refreshes counts and totals.
function selectGrade(toggle){
  for(const row of toggle.closest('section').querySelectorAll('[data-teacher]')){
    row.firstElementChild.checked=toggle.checked
  }
}
