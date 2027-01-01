
'use strict'
const el=id=>document.getElementById(id),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),today=()=>{
  let d=new Date();
  return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
},sizes='3XS 2XS XS S M L XL 2XL 3XL 4XL Others'.split(' '),sources=['Cash','GCash','Maya','Maribank','Bank Transfer','Others'],sum=(a,f)=>a.reduce((s,x)=>s+f(x),0),php=n=>'₱'+(n/100).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}),money=v=>Math.round(Number(v)*100),options=(a,x)=>a.map(v=>'<option '+(x==v?'selected':'')+'>'+esc(v)+'</option>').join(''),btn=(s,f,c='')=>`<button type=button class="${c}" onclick="${f}">${esc(s)}</button>`,field=(n,l,t='text',v='',attr='required')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(v)}" maxlength="140" ${attr}></label>`,amount=(n='amount',l='Amount (₱)',v='')=>field(n,l,'number',v,'required step=".01" min=".01" max="999999999"'),select=(n,l,a,v)=>`<label>${l}<select name="${n}">${options(a,v)}</select></label>`,source=()=>select('source','Payment source',sources),yearNow=+today().slice(0,4)
let year=yearNow,db,raw
function page(title,html,back='home()'){
  if(!activeUser)return
  if(title!=='Receipt preview')cloud.rememberReceipt()
  piScreen=back?'detail':'dashboard'
  el('menuToggle').open=false
  const shortcut=back&&back!=='home()'&&!html.includes('Return to Home')
  const nav=back?'<div class="row pageNav">'+btn('Back',back)+(shortcut?btn('Go Back to Home','home()','right'):'')+'</div>':''
  el('app').innerHTML=nav+'<h1>'+esc(title)+'</h1>'+html
  decorate(el("app"))
  scrollTo(0,0)
}

function actions(a){
  return '<div class=actions>'+a.map(([s,f],i)=>`<button onclick="${f}">${s}</button>`).join('')+'</div>'
}
const general=()=>db.records.filter(r=>!r.year),annual=()=>db.records.filter(r=>r.year===year),stat=(s,v)=>'<div class=card><small>'+s+'</small><strong>'+v+'</strong></div>',paid=r=>r.pay?sum(r.pay,p=>p.amount):r.amount,due=r=>r.amount-paid(r),qty=r=>sum(r.q,x=>x),sizeText=r=>sizeLines(r).map(x=>x.label+' × '+x.count).join(', ')

function home(){
  let a=general();
  page('Welcome, '+activeUser.first+'!',`<div class=grid>${stat('Total Received',php(sum(a,r=>r.out?0:r.amount)))}${stat('Total Cash-out',php(sum(a,r=>r.out?r.amount:0)))}</div>`+actions([['Receive','receive()'],['Cash-out','entry(1)'],['Manage T-shirts','shirts()']])+'<div class=row><h2>Recent transactions</h2>'+btn('View all','historyView()','right')+'</div>'+list(a.slice(-5),'home'), '')
}

function receive(){
  page('Receive',actions([['Individual Payment','entry()'],['Group Payment','entry(2)']]))
}

function values(f){
  let o=Object.fromEntries(new FormData(f));
  for(let k in o){
    o[k]=o[k].trim();
    if(!o[k]&&f.elements.namedItem(k)?.required){
      warnUser('Please complete all required fields.');
      return
    }
  }
  return o
}
const nameBox=()=>field('full','Name','text','','required list=people')+'<datalist id=people>'+db.members.map(m=>'<option value="'+esc(m.full)+'">'+esc(m.grade)+'</option>').join('')+'</datalist>',dateBox=(y=false)=>field('date','Date','date',y&&year!==yearNow?year+'-01-01':today(),y?`required min="${year}-01-01" max="${year}-12-31"`:'required'),details=(i='')=>amount('amount'+i)+purposeField(i)+field('note'+i,'Description (optional)','text','',''),submit='<button class=primary>Review & save</button>'

function entry(k=0){
  let group=k===2,y=k===3;
  if(group&&!db.members.length)return page('Group Payment','<p>Open ☰ → Members to add teachers first.</p>','receive()')
  const heading=['Individual Payment','Cash-out','Group Payment','T-shirt cash-out · '+year][k]
  page(heading,`<form onsubmit="record(event,${k})" ${group?'oninput="updateGroup()"':''}>
    <div class="grid fields">${dateBox(y)+source()}</div>
    ${group?groupForm():nameBox()+details()}${submit}</form>`,y?'shirts()':group||!k?'receive()':'home()')
  if(k===0||k===2)aids.setup(el('app').querySelector('form'))
  if(group)updateGroup()
}

function record(e,k){
  e.preventDefault();
  let v=values(e.target);
  if(!v)return;
  const aid=(k===0||k===2)?aids.read(e.target,v):null
  if(aid===false)return
  let items=[];
  function add(full,i='',grade='',index=-1){
    items.push({full,grade,amount:money(v['amount'+i]),purpose:v['purpose'+i]==='Others'?v['custom'+i]:v['purpose'+i],note:aid?aid.label:v['note'+i],...(aid?{aidId:aid.members[index]?.aidId}: {})})
  }
  if(k===2){
    if(!v.payer?.trim())return warnUser('Enter the name of the payer.')
    for(const m of sortedTeachers().sort(receiptOrder)){
      if(v['pick'+m.i])add(m.full,'',m.grade,m.i)
    }
  }else add(v.full,'','',aid?.index)
  if(!items.length)return warnUser('Select members first.')
  return commit({items,...(k===2?{payer:v.payer.trim()}:{}),date:v.date,source:v.source,year:k===3?year:0,out:k===1||k===3,amount:sum(items,x=>x.amount)},aid)
}

async function commit(r,aid){
  let a=db.records;
  r.id=nextReference(r.date,r.batch);
  if(!r.id)return;
  r.time=new Date().toLocaleTimeString('en-GB');
  let dup=a.some(x=>x.year===r.year&&x.date===r.date&&x.out===r.out&&x.amount===r.amount&&title(x)===title(r));
  const lines=[kind(r)+(r.batch?' · Batch '+r.batch:'')+' · '+r.date+' · '+r.source]
  if(r.items){
    if(r.payer)lines.push('Payer: '+r.payer,groupCaption(r))
    lines.push(r.items[0].purpose)
    if(aid)lines.push(aid.label)
    for(const x of r.items)lines.push(x.full+' · '+php(x.amount))
  }else lines.push(r.full+' · '+sizeText(r),'Paid '+php(paid(r)))
  lines.push('Total '+php(r.amount))
  if(await popupBox(dup?'Possible duplicate':'Review transaction',lines.join('\n'),dup?'Save anyway':'Save transaction')
     &&await save({...db,...(aid?{members:aid.members,aidRates:aid.rates}:{}),records:[...a,r]},'transaction')){
    receipt(a.length)
    done('Transaction saved · '+db.records[a.length].id)
  }
}
const groupCaption=r=>'Group Payment · '+r.items.length+(r.items.length===1?' Teacher':' Teachers')
const title=r=>r.payer||r.full||r.items.map(x=>x.full).join(', '),kind=r=>r.pay?'Shirt request':r.out?'Cash-out':'Payment'

function list(a,origin='summary'){
  return [...a].reverse().map(r=>{
    const i=db.records.indexOf(r)
    const tone=r.out?'peach':'mint'
    const state=r.release?'released':r.pay&&due(r)?'partial':'paid'
    const badge=r.pay?'<span class="badge '+state+'">'+({released:'Released',partial:'Partial payment',paid:'Fully paid'})[state]+'</span>':''
    const detail=r.pay?(due(r)?php(due(r))+' due':sizeText(r)):r.items[0].purpose
    return `<div class="transaction ${tone}">
      <button class="item" onclick="receipt(${i})"><span>${esc(title(r))} ${badge}<small>${r.date} · ${esc(r.id)} · ${flow(r)}<br>${r.payer?groupCaption(r):kind(r)} · ${esc(detail)}</small></span><b>${php(r.amount)}</b></button>
      <button class="trash" type="button" aria-label="Delete ${esc(r.id)}" title="Delete transaction" onclick="deleteTransaction(${i},'${origin}')"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>
    </div>`
  }).join('')||'<p class=card>No transactions to show.</p>'
}

// Keep sequence numbers even after removing the last record or restoring a backup.
function sequenceLimits(...databases){
  const limits={}
  for(const data of databases){
    for(const [prefix,n] of Object.entries(data.limits||{})){
      if(/^PI-\d{4}-(?:\d{2}-)?$/.test(prefix)&&Number.isSafeInteger(n))
        limits[prefix]=Math.max(limits[prefix]||0,n)
    }
    for(const r of data.records)for(const id of [r.id,...(r.pay||[]).map(p=>p.id)]){
      const match=/^(PI-\d{4}-(?:\d{2}-)?)(\d{3,5})$/.exec(id)
      if(match)limits[match[1]]=Math.max(limits[match[1]]||0,+match[2])
    }
  }
  return limits
}

async function deleteTransaction(i,origin){
  const r=db.records[i]
  if(!r)return
  const scope=r.pay?'This removes the order and all payments on it.':r.items.length>1?'This removes the entire group payment.':''
  if(!await popupBox('Delete transaction?',[r.id+' · '+title(r),kind(r)+' · '+php(r.amount),scope,'This cannot be undone.'].filter(Boolean).join('\n'),'Delete','danger'))return
  if(!await save({...db,limits:sequenceLimits(db),records:db.records.filter((_,j)=>i!==j)},'delete',i))return
  copies=[]
  if(origin==='home')home()
  else if(origin==='summary')summary()
  else filterRows(el('filters'),origin==='shirts')
  done('Transaction deleted.')
}
let filtered=[],allShirts=false,statementFiltered=false
function toggleShirtList(){
  allShirts=!allShirts
  filterRows(el('filters'),true)
}

function filters(y){
  return `<form id="filters" oninput="filterRows(this,${y})" onsubmit="return false">${field('search','Search name, purpose, size or reference','search','','')}<div class=grid>${field('start','From','date','','')+field('end','Through','date','','')+select('type','Type',y?['All','Shirt request','Cash-out','Unpaid','Ready','Released']:['All','Payment','Cash-out'])+select('method','Source',['All',...sources])}</div>${btn(y?'Download filtered Excel':'Download Financial Statement · Excel','ledger(filtered)')}</form><div id=results></div>`
}

function filterRows(f,y){
  let v=Object.fromEntries(new FormData(f));
  filtered=(y?annual():general()).filter(r=>(!v.start||r.date>=v.start)&&(!v.end||r.date<=v.end)&&(v.type==='All'||kind(r)===v.type||r.pay&&v.type===(due(r)?'Unpaid':r.release?'Released':'Ready'))&&(v.method==='All'||(r.pay?r.pay.some(p=>p.source===v.method):r.source===v.method))&&(flow(r)+JSON.stringify(r)+(r.pay?sizeText(r):'')).toLowerCase().includes(v.search.trim().toLowerCase()));
  const active=v.search.trim()||v.start||v.end||v.type!=='All'||v.method!=='All'
  if(!y)statementFiltered=!!active
  const recent=y&&!active&&!allShirts
  const heading=active?'Matching transactions':recent?'Recent transactions':'All transactions'
  const toggle=y&&!active?btn(allShirts?'Show recent':'View All Transactions','toggleShirtList()','right'):''
  el('results').innerHTML='<div class=row><h2>'+heading+'</h2>'+toggle+'</div>'+list(recent?filtered.slice(-5):filtered,y?'shirts':'history')
  decorate(el('results'))
}

function historyView(){
  page('Transaction history',filters(false));
  filterRows(document.querySelector('form'),false)
}

function shirts(){
  allShirts=false
  page('Manage T-shirts',`<label class="compact">Year<select onchange="year=+this.value;shirts()">${options(Array.from({length:151},(_,i)=>2000+i),year)}</select></label><form class=row onsubmit="event.preventDefault();saveShirtPrice(this)">${amount('price','Default price per shirt (₱)',db.prices[year])}<button>Save price</button></form>`+actions([['Request a Shirt','order()'],['Cash-out','entry(3)'],['Summary','summary()']])+'<h2>'+year+' records</h2>'+filters(true));
  filterRows(document.querySelectorAll('form')[1],true)
}

function order(){
  page('Request a Shirt · '+year,`<form id=order oninput="calculate(this)" onsubmit="place(event)">${dateBox(true)+batchChoices()+nameBox()+amount('price','Unit price (₱) · all sizes',db.prices[year])}<div class=sizes>${sizes.slice(0,-1).map((s,i)=>field('q'+i,s,'number',0,'required min=0 max=9999')).join('')}</div><div class="other-box"><b>Others</b> ${btn('Add custom size','addSize()')}<div id="extraSizes"></div></div>${source()+select('status','Payment status',['Fully paid','Partial payment'])}<fieldset id=partial>${field('deposit','Amount paid (₱)','number',0,'required min=0 step=.01')}</fieldset><h3 id=calc></h3>${submit}</form>`,'shirts()');
  calculate(el('order'))
}

function calculate(f){
  const custom=Array.from(f.querySelectorAll('.custom-size'),row=>({
    label:row.querySelector('input[type=text]').value.trim(),count:+row.querySelector('input[type=number]').value
  }))
  const q=sizes.slice(0,-1).map((s,i)=>+f['q'+i].value)
  q.push(sum(custom,x=>x.count))
  let price=money(f.price.value),total=sum(q,x=>x)*price,full=f.status.value==='Fully paid';
  el('partial').hidden=el('partial').disabled=full;
  let deposit=full?total:money(f.deposit.value);
  el('calc').innerText=sum(q,x=>x)+' shirts · '+php(total)+' total · '+php(total-deposit)+' due';
  return {q,custom,price,amount:total,deposit}
}

function place(e){
  e.preventDefault();
  let v=values(e.target);
  if(!v)return;
  let {q,custom,price,amount,deposit}=calculate(e.target);
  const labels=new Set(sizes.map(s=>s.toLowerCase()))
  for(const x of custom){
    if(labels.has(x.label.toLowerCase()))return warnUser('Use each size only once. Change the quantity on its existing row.')
    labels.add(x.label.toLowerCase())
  }
  if(!amount||!Number.isSafeInteger(amount)||deposit>amount||v.status!=='Fully paid'&&deposit===amount)return warnUser('Check quantities and payment. Partial payment must be below the total.');
  return commit({year,batch:v.batch,custom,full:v.full,date:v.date,source:v.source,q,price,amount,pay:[{amount:deposit,date:v.date,source:v.source,by:'Kritzman E. Armisa'}]})
}

async function updateOrder(e,i,release){
  e.preventDefault();
  let v=values(e.target);
  if(!v)return;
  let d=JSON.parse(raw),r=d.records[i];
  if(v.date<r.pay.at(-1).date)return warnUser('Use a date on or after the latest payment.')
  if(release){
    if(due(r)||r.release||!await popupBox('Release shirts?', 'Mark all shirts released to '+r.full+'?', 'Release'))return;
    r.release=v.date
  }else{
    let amount=money(v.amount);
    if(amount>due(r))return warnUser('Payment exceeds balance.');
    if(!await popupBox('Record payment?',(r.pay.some(p=>p.date===v.date&&p.amount===amount)?'Possible duplicate. ':'')+'Collect '+php(amount)+' from '+r.full+'?', 'Record payment'))return;
    const id=nextReference(v.date); if(!id)return;
    r.pay.push({...v,amount,id})
  }
  if(await save(d,release?'release':'payment',i)){receipt(i);done(release?'Shirts marked as released.':'Payment recorded.')}
}
let copies=[]

function receipt(i,mode='Together'){
  let r=db.records[i],group=!!r.payer||r.items?.length>1
  cloud.rememberReceipt(r.id,mode)
  if(r.year)year=r.year
  const participants=r.payer?[...r.items].sort(receiptOrder):r.items
  copies=(group&&mode==='Separate'?participants.map(x=>[x]):[participants]).map((items,j)=>{
    let rows=[['Mathematics Department',r.pay?'T-shirt order':r.out?'Cash-out voucher':'Payment receipt'],['Reference No',r.id],['Direction',flow(r)],['Date',r.date],['Time',r.time]]
    if(r.payer){
      rows[1][0]='Receipt No.'
      const first=items[0]
      rows.push(['Name',r.payer],['Purpose',first.purpose],['Description',first.note||''],
        ['Amount',first.amount/100],['Group Payment of',items.map(x=>({name:x.full,level:gradeLabel(x.grade)||'Not recorded'}))],['Source',r.source],
        ['Total',sum(items,x=>x.amount)/100],['RECEIVED BY:',''],['Treasurer','Kritzman E. Armisa'],['Signature',''])
      if(mode==='Separate')rows[9][2]=j+1
      return rows
    }
    if(mode==='Separate')rows.push(['Member',String(j+1)+' of '+r.items.length])
    if(r.year)rows.push(['Shirt year',String(r.year)])
    if(r.pay){
      // Thermal output is rendered separately by shirtSlip.
      rows[0][1]='T-shirt Request Receipt'
      const payments=r.pay.filter(p=>p.amount>0)
      const sources=[...new Set(payments.map(p=>p.source))].join(', ')||r.source
      const collectors=[...new Set(payments.map(p=>p.by).filter(Boolean))].join(', ')||'—'
      return rows.concat([
        ['Customer name',r.full],['Sizes and quantities',sizeText(r)],['Total quantity',String(qty(r))],
        ['Price per shirt',r.price/100],['Total',r.amount/100],['Payment source',sources],
        ['Amount paid',paid(r)/100],['Remaining balance',due(r)/100],['Received by',collectors],
        ['Order status',r.release?'Released':due(r)?'Partial Payment':'Fully Paid'],
        ['Release date',r.release?receiptDate(r.release):'']
      ])
    }else{
      items.forEach(x=>rows.push(['Name',x.full+(x.grade?' · '+x.grade:'')],['Purpose',x.purpose],...(x.note?[['Description',x.note]]:[]),...(items.length>1?[['Amount',x.amount/100]]:[])));
      rows.push(['Source',r.source],['Total',sum(items,x=>x.amount)/100])
    }
    if(r.out)return rows.concat([['RECEIVED BY:',''],['Name:',items[0].full],['Signature:','________________________']])
    return rows.concat([['Treasurer','Kritzman E. Armisa'],['Signature','________________']])
  })
  const again=r.pay?'order()':r.out?(r.year?'entry(3)':'entry(1)'):'receive()'
  page('Receipt preview','<div class="grid tools">'+btn('Print Receipt','piMobile.print()','primary')+
    btn('Download PDF','downloadPDF()')+btn('New Transaction',again)+btn('Return to Home','home()')+
    '</div><div class=row>'+btn('Paper size','settings('+i+')')+(group?btn(mode==='Together'?'Individual receipts':'Consolidated receipt',`receipt(${i},'${mode==='Together'?'Separate':'Together'}')`):'')+'</div><div id=paper>'+(r.pay?shirtSlip(r):copies.map(thermal).join(''))+'</div>'+(r.pay&&!r.release?`<form onsubmit="updateOrder(event,${i},${!due(r)})"><h2>${due(r)?'Collect balance':'Release shirts'}</h2>${dateBox(true)+(due(r)?amount('amount','Payment (₱)',due(r)/100)+source()+field('by','Received by','text','Kritzman E. Armisa'):'')}<button class=primary>${due(r)?'Record payment':'Mark released'}</button></form>`:''),r.year?'shirts()':'historyView()');
  document.documentElement.style.setProperty('--roll',db.roll===67?'62mm':'48mm')
}
let report

function summary(){
  let a=annual(),o=a.filter(r=>r.pay),sales=sum(o,r=>r.amount),cash=sum(o,paid),cost=sum(a,r=>r.out?r.amount:0),counts=sizes.map((s,i)=>sum(o,r=>r.q[i])),total=sum(o,qty),released=sum(o,r=>r.release?qty(r):0),partial=o.filter(due),metrics=[['Collected',cash],['Outstanding',sales-cash],['Total sales',sales],['Spent',cost],['Net cash',cash-cost],['Profit / loss',sales-cost]],inventory=[['Requested',total],['Released',released],['Unreleased',total-released],['Fully paid orders',o.length-partial.length],['Partial orders',partial.length]]
  report=[['T-shirts '+year,'PHP','Size','Quantity'],['Order value','Amount','Orders','Units'],...sizes.map((s,i)=>[metrics[i]?.[0]||'',metrics[i]?metrics[i][1]/100:'',s,counts[i]])]
  report.push(...inventory)
  const extra=new Map()
  for(const r of o)for(const x of r.custom||[])extra.set(x.label,(extra.get(x.label)||0)+x.count)
  if(extra.size)report.push(['Others breakdown','Units'],...extra.entries())
  const breakdown=extra.size?'<div class=card><h2>Others breakdown</h2>'+Array.from(extra,([label,count])=>esc(label)+' · '+count).join('<br>')+'</div>':''
  let angle=0,colors=counts.map((n,i)=>{
    let start=angle;
    angle+=360*n/(total||1);
    return 'hsl('+i*32+' 60% 70%) '+start+'deg '+angle+'deg'
  })
  page('T-shirt summary · '+year,'<div class=row>'+btn('Excel with pie charts','xlsx(report,2,"Shirts-"+year)','primary')+btn('Detailed records','detailedWorkbook()')+'</div><p>Profit uses total sales less expenses. Net cash uses payments collected less expenses.</p><div class=grid>'+metrics.map(([k,v])=>stat(k,php(v))).join('')+'</div><div class="grid fields"><div class=card><h2>Order value</h2><div class=pie style="background:'+(sales?'conic-gradient(#86d5ba '+100*cash/sales+'%,#ffc19f 0)':'#eee')+'"></div>🟢 Collected · 🟠 Outstanding<hr>'+inventory.map(x=>x.join(' · ')).join('<br>')+'</div><div class=card><h2>Sizes</h2><div class=pie style="background:'+(total?'conic-gradient('+colors+')':'#eee')+'"></div>'+sizes.map((s,i)=>'<span style="color:hsl('+i*32+' 60% 60%)">●</span> '+s+' · '+counts[i]).join('<br>')+'</div></div>'+breakdown+'<h2>Outstanding balances</h2>'+list(partial),'shirts()')
}

function download(data,name,type){
  if(piMobile.enabled())return piMobile.file(data,name,type)
  let a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data],{type}));
  a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}

function backup(){
  download(raw,'Pi-'+today()+'.json','application/json')
}
async function restore(file){
  if(!file)return;
  try{
    let d=JSON.parse(await file.text());
    if(d.version!==1||(d.initialCash!==undefined&&!Number.isSafeInteger(d.initialCash))||![57,58,67].includes(d.roll)||!d.prices||!d.members.every(m=>m.full&&m.grade)||!d.records.every(r=>/^PI-(?:[A-Z0-9]+|[0-9]{4}-(?:[0-9]{2}-[0-9]{3,5}|[0-9]{5}))$/.test(r.id)&&Number.isSafeInteger(r.amount)&&r.amount>0&&/^\d{4}-\d\d-\d\d$/.test(r.date)&&(r.pay?r.q.length===11&&validCustom(r)&&qty(r)*r.price===r.amount&&r.pay.length&&due(r)>=0:r.items.length&&sum(r.items,x=>x.amount)===r.amount)))throw Error();
    if(d.profile)d.profile={position:d.profile.position,department:d.profile.department}
    d.limits=sequenceLimits(db,d)
    if(await popupBox('Restore backup?','Replace cloud records across all devices with '+d.records.length+' transactions and '+d.members.length+' members? This cannot be undone.','Restore','danger')&&await save(d,'restore')){applyTheme();home();done('Backup restored.')}
  }catch{
    warnUser('Invalid backup file.')
  }
}


function zip(files){
  let body=[],dir=[],offset=0,encode=s=>new TextEncoder().encode(s),w=n=>[n&255,n>>>8&255],u=n=>[...w(n),...w(n>>>16)]
  for(let [name,str] of Object.entries(files)){
    let n=encode(name),b=typeof str==="string"?encode(str):str,crc=-1
    for(let c of b){
      crc^=c;
      for(let i=0;i<8;i++)crc=crc>>>1^(crc&1?0xedb88320:0)
    }
    let h=[20,0,0,0,0,0,0,0,33,0,...u(~crc),...u(b.length),...u(b.length),...w(n.length),0,0],start=new Uint8Array([80,75,3,4,...h,...n])
    body.push(start,b);
    dir.push(80,75,1,2,20,0,...h,...Array(10).fill(0),...u(offset),...n);
    offset+=start.length+b.length
  }
  let count=w(body.length/2);
  return piMobile.remember(files,new Blob([...body,new Uint8Array([...dir,80,75,5,6,0,0,0,0,...count,...count,...u(dir.length),...u(offset),0,0])]))
}

function xlsx(rows,t,name,archive){
  let files={...templates[t]},path='xl/worksheets/sheet1.xml',widths=[[24,44],[17,18,23,15,14,20,27,18],[30,16,19,13]][t]
  if(t===2&&rows.length>18){
    const drawing='xl/drawings/drawing1.xml'
    files[drawing]=files[drawing].replace(/<row>([0-9]+)<\/row>/g,(_,n)=>'<row>'+(Number(n)+rows.length-18)+'</row>')
  }
  let xml=rows.map((row,i)=>{
    let h=18*Math.max(1,...row.map((v,j)=>Math.ceil(String(v).length/widths[j])))+6;
    return '<row r="'+(i+1)+'" ht="'+h+'" customHeight="1">'+row.map((v,j)=>{
      let num=typeof v==='number';
      return '<c r="'+String.fromCharCode(65+j)+(i+1)+'" s="'+(i===0||t===1&&i===1||t===0&&row[0]==='RECEIVED BY:'?1:num&&(t!==2||i<8&&j===1)?3:2)+'" '+(num?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t>'+esc(v).replace(/[\x00-\x08\x0b-\x1f]/g,'')+'</t></is>')+'</c>'
    }).join('')+'</row>'
  }).join('')
  files[path]=files[path].replace(/<dimension [^>]*\/>/,'').replace(/<sheetData>.*?<\/sheetData>/s,()=>'<sheetData>'+xml+'</sheetData>')
  if(t===2)for(let [cell,formula] of Object.entries({B5:'SUM(B3:B4)',B7:'B3-B6',B8:'B5-B6',B14:'SUM(D3:D13)',B16:'B14-B15'}))files[path]=files[path].replace('<c r="'+cell+'" s="'+(cell.length===2?3:2)+'" t="n">',x=>x+'<f>'+formula+'</f>')
  let b=zip(files);
  if(archive)return b;
  download(b,name+'.xlsx','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
}
async function exportCopies(){
  if(copies.length===1)return xlsx(copies[0],0,copies[0][1][1]);
  let files={};
  for(let [index,rows] of copies.entries())files[rows[1][1]+'-member-'+(index+1)+'.xlsx']=new Uint8Array(await xlsx(rows,0,'',true).arrayBuffer());
  download(zip(files),'Receipts.zip','application/zip')
}

function ledger(a){
  if(!a.length)return warnUser('No records selected.');
  if(!a[0].year)return exportStatement(a,statementFiltered)
  return exportBatches(a,year)
}
const categories=['Hospital Aid','Death Aid','Labor','Foods','Materials','Refund','Gifts','Others']
function purposeField(i){
  return `<label>Purpose<select name="purpose${i}" required onchange="toggleCustom(this)">
    <option value="">Choose a purpose</option>${options(categories)}</select></label>
    <label hidden>Custom purpose<input name="custom${i}" required disabled maxlength="140"></label>`
}
function toggleCustom(select){
  const label=select.parentElement.nextElementSibling
  label.hidden=label.firstElementChild.disabled=select.value!=='Others'
  if(!label.hidden)label.firstElementChild.focus()
}
function flow(r){
  if(r.pay&&!paid(r))return 'UNPAID – NO PAYMENT RECEIVED'
  return r.out?'OUTFLOW – PAYMENT RELEASED':'INFLOW – PAYMENT RECEIVED'
}
function nextReference(date,batch){
  // Include legacy four- and five-digit orders when continuing a batch.
  const suffix=batch ? /^\d{3,5}$/ : /^\d{5}$/
  const prefix='PI-'+date.slice(0,4)+'-'+(batch?batch+'-':'')
  let last=db.limits?.[prefix]||0
  for(const r of db.records){
    for(const ref of [r.id,...(r.pay||[]).map(p=>p.id)]){
      if(ref?.startsWith(prefix)&&suffix.test(ref.slice(prefix.length)))last=Math.max(last,Number(ref.slice(prefix.length)))
    }
  }
  if(last>=(batch?999:99999)||!Number.isFinite(last)){warnUser(batch?'This batch has reached 999. Select a new batch.':'No reference numbers available for this year.');return}
  return prefix+String(last+1).padStart(batch?3:5,'0')
}
const hand='M2 14h4v7H2z M6 15l5-2 5 1q2 2-1 3h-4 M15 17l6-3q3 1 0 3l-7 5-8-2'
const person='M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M3 21q0-7 8-7t8 7'
const icons=[
 [/Manage HA|Hospital Aid/,'M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13ZM9 11h6m-3-3v6'],
 [/Death Aid/,'M7 21h10M9 19V10h6v9M12 8c-4-1-1-5 1-7 0 3 4 5-1 7Z'],
 [/Collection list/i,'M4 4h16v16H4zM7 9l1 1 2-3m3 2h4M7 15l1 1 2-3m3 2h4'],
 [/Connect Bluetooth/,'M5 6l13 12-6 5V1l6 5L5 18'],
 [/Disconnect/,'M3 3l18 18M5 18l4-4m3-7V1l6 5-3 3m-3 7v7l5-4'],
 [/Logout/,'M9 3H3v18h6M8 12h13m-5-5 5 5-5 5'],
 [/Profile|Add teacher/,person],
 [/Edit/,'M4 16L16 4l4 4L8 20H4zM13 7l4 4'],
 [/Delete/,'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15'],
 [/Select all|Deselect all|^Grade /i,'M3 3h18v18H3zM6 12l4 4 8-8'],
 [/Cancel/,'M5 5l14 14M19 5 5 19'],
 [/^Receive$|Record payment/,hand+' M12 2v8m-4-4 4 4 4-4'],
 [/Cash-out/,hand+' M12 10V2m-4 4 4-4 4 4'],
 [/Group|members|Consolidated/i,person+' M17 4q6 3 0 7m2 3q4 2 4 7'],
 [/Individual|Enroll/,person],
 [/shirt/i,'M8 3L2 6L4 11L7 10V21H17V10L20 11L22 6L16 3Q12 9 8 3Z'],
 [/Print/,'M6 8V3h12v5M6 18H2V8h20v10h-4M6 14h12v8H6zM18 11h1'],
 [/Excel|Detailed|PDF/,'M4 3h16v18H4zM4 9h16M4 15h16M10 9v12'],
 [/Summary|Financial/,'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8q-1-7-8-8z'],
 [/save/i,'M3 3h15l3 3v15H3zM7 3v6h10V3M7 21v-8h10v8'],
 [/Home|Dashboard/,'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7'],
 [/^Back$/,'M20 12H4m7-7-7 7 7 7'],
 [/Add custom size|New/,'M12 4v16M4 12h16'],
 [/Backup|Export/,'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5'],
 [/Settings|Paper/,'M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zM13 14h4v6h-4z'],
 [/Remove|Close/,'M5 5l14 14M19 5 5 19'],
 [/released/,'M3 12l6 6L21 5'],
 [/history|view all|show recent/i,'M4 7a9 9 0 1 1-1 9M4 2v6h6M12 7v6l4 2'],
 [/./,'M5 2h14v20l-4-2-3 2-3-2-4 2zM9 8h6M9 13h6']
]
function decorate(root){
  for(const b of root.querySelectorAll('button')){
    if(b.querySelector('svg'))continue
    const text=b.classList.contains('item')?'Receipt':b.textContent.trim()
    const path=icons.find(([re])=>re.test(text))[1]
    b.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`)
  }
}
function batchChoices(){
  const previous=db.records.slice().reverse().find(r=>r.year===year&&r.batch)
  return select('batch','Batch',Array.from({length:99},(_,n)=>String(n+1).padStart(2,'0')),previous?.batch||'01').replace('<label>','<label class=compact>')
}
let customIndex=0
function addSize(){
  const n=++customIndex
  const box=el('extraSizes')
  box.insertAdjacentHTML('beforeend',`<div class="custom-size">
    ${field('size'+n,'Other size','text','','required maxlength="30" placeholder="e.g. 5XL"')}
    ${field('count'+n,'Quantity','number',1,'required min="1" max="9999"')}
    ${btn('Remove','removeSize(this)')}
  </div>`)
  decorate(box)
  box.lastElementChild.querySelector('input').focus()
  calculate(el('order'))
}
function removeSize(button){
  button.parentElement.remove()
  calculate(el('order'))
}
function sizeLines(r){
  const regular=sizes.map((label,i)=>({label,count:r.q[i]})).filter(x=>x.count)
  return r.custom?.length ? regular.filter(x=>x.label!=='Others').concat(r.custom) : regular
}
function validCustom(r){
  return r.custom===undefined || (Array.isArray(r.custom)&&r.custom.every(x=>typeof x.label==='string'&&x.label.trim()&&Number.isSafeInteger(x.count)&&x.count>0)&&sum(r.custom,x=>x.count)===r.q.at(-1))
}
function receiptDate(date){
  const [year,month,day]=date.split('-')
  return month+'-'+day+'-'+year
}
function shirtSlip(r){
  const icon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 3L2 6L4 11L7 10V21H17V10L20 11L22 6L16 3Q12 9 8 3Z"/></svg>'
  const cash=n=>'PHP '+php(n).slice(1)
  const line=(label,value)=>'<div class="line"><b>'+label+':</b> '+esc(value)+'</div>'
  const names=[...new Set(r.pay.filter(p=>p.amount).map(p=>p.by))]
  return `<article class="shirt-slip">
    <center>MATHEMATICS DEPARTMENT</center>
    <center class="slip-title">${icon} T-SHIRT REQUEST RECEIPT ${icon}</center>
    <center>Reference No.: ${esc(r.id)}</center><hr>
    ${line('Date',receiptDate(r.date))}${line('Time',r.time)}${line('Name',r.full)}
    <b>Sizes:</b>
    ${sizeLines(r).map(x=>'<div class="size-line">'+esc(x.label)+' ---- '+x.count+(x.count===1?' pc':' pcs')+'</div>').join('')}
    ${line('Quantity',qty(r)+(qty(r)===1?' pc':' pcs'))}${line('Unit Price',cash(r.price))}
    <div class="total">TOTAL: ${cash(r.amount)}</div>
    <div class="release-box"><b>CASH RECEIVED:</b>
    ${line('Amount Paid',cash(paid(r)))}${line('Received by',names.join(', ')||'—')}${line('Balance',cash(due(r)))}
    <div><b>Status: ${due(r)?'PAY REMAINING AMOUNT':'OKAY TO RELEASE'}</b></div>
    <div class="handwrite"><b>Release Date:</b><span></span></div>
    <div class="handwrite"><b>Received By:</b><span></span></div></div>
  </article>`
}

function groupSlip(rows){
  const cash=v=>'PHP '+php(Math.round(v*100)).slice(1)
  const line=([key,value])=>'<div class="line"><b>'+esc(key)+':</b> '+esc(typeof value==='number'?cash(value):value)+'</div>'
  return `<article class="groupSlip"><center>MATHEMATICS DEPARTMENT<br>PAYMENT RECEIPT<br>Receipt No.: ${esc(rows[1][1])}<br>INFLOW – PAYMENT RECEIVED</center><hr>
    ${line(['Date',receiptDate(rows[3][1])])}${rows.slice(4,9).map(line).join('')}
    <b>Group Payment of:</b>
    ${rows[9][1].map(({name},i)=>'<div class="teacherName">'+(rows[9][2]||i+1)+'. '+esc(name)+'</div>').join('')}
    ${line(rows[10])}
    <div class="signoff"><div class="total">TOTAL: ${cash(rows[11][1])}</div>
    <b>RECEIVED BY:</b>${line(rows[13])}<div class="handwrite">Signature:<span></span></div></div></article>`
}
function thermal(rows){
  if(rows[1][0]==='Receipt No.')return groupSlip(rows)
  const cashOut=rows.at(-3)?.[0]==='RECEIVED BY:'
  const footer=cashOut?`<div style="break-inside:avoid"><b>RECEIVED BY:</b>
    <div class="line"><b>Name:</b> ${esc(rows.at(-2)[1])}</div>
    <div class="handwrite">Signature:<span></span></div></div>`:''
  return '<article>'+(cashOut?rows.slice(0,-3):rows).map(([label,value],i)=>{
    if(!i)return '<center>MATHEMATICS DEPARTMENT<br>'+value.toUpperCase()+'</center>'
    if(label==='Reference No')return '<center>Reference No.: '+esc(value)+'</center>'
    if(label==='Date')value=receiptDate(value)
    if(label==='Direction')return '<center>'+value+'</center><hr>'
    const display=typeof value==='number'?'PHP '+php(Math.round(value*100)).slice(1):esc(value)
    return '<div class="'+(label==='Total'?'total':'line')+'"><b>'+esc(label)+':</b> '+display+'</div>'
  }).join('')+footer+'</article>'
}


async function saveShirtPrice(form){
  if(await save({...db,prices:{...db.prices,[year]:form.price.value}})){shirts();done('Default price saved.')}
}
