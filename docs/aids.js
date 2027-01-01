// Aid lists are projections of general inflows. No separate payment ledger.
const aids=(()=>{
  const types=['Hospital Aid','Death Aid']
  const codes=['HA','DA']
  const clean=s=>String(s??'').trim().replace(/\s+/g,' ')
  const norm=s=>clean(s).normalize('NFC').toLowerCase()
  const kind=x=>types.findIndex(t=>norm(t)===norm(x.purpose))
  function identify(note){
    const text=clean(note)
    const match=text.match(/^(?:collection(?:\s+list)?\s*(?:no\.?)?\s*)?#?\s*(\d+)\s*[:–—-]\s*(.+)$/i)
    if(!match)return {num:'',recipient:text,label:text||'No description',key:'old:'+norm(text)}
    const num=match[1].replace(/^0+(?=\d)/,'')
    return {num,recipient:match[2],label:'Collection '+num+': '+match[2],key:num+':'+norm(match[2])}
  }
  function aidItems(type){
    return general().filter(r=>!r.out&&!r.pay).flatMap(r=>r.items.filter(x=>kind(x)===type).map(x=>({x,date:r.date,...identify(x.note)})))
  }
  const rateKey=(type,c)=>codes[type]+'|'+c.key
  const rate=(type,c)=>db.aidRates?.[rateKey(type,c)]
  function choices(type){
    const set=new Map()
    for(const c of aidItems(type))set.set(c.key,c)
    return [...set.values()].sort((a,b)=>a.label.localeCompare(b.label,'en',{numeric:true}))
  }
  const dropdown=list=>list.map((c,i)=>'<option value="'+i+'">'+esc(c.label)+'</option>').join('')
  const matches=full=>db.members.map((m,i)=>({...m,i})).filter(m=>norm(m.full)===norm(full))
  function setup(form){
    const f=form.elements,note=f.note
    const panel=document.createElement('div')
    panel.className='aidEntry';panel.hidden=true
    note.parentElement.before(panel)
    f.purpose.addEventListener('change',()=>{
      const type=types.indexOf(f.purpose.value)
      panel.replaceChildren()
      panel.hidden=type<0
      note.disabled=note.parentElement.hidden=type>=0
      if(type<0)return
      const list=choices(type)
      panel.innerHTML='<label>Collection<select name="collection"><option value="">New collection</option>'+dropdown(list)+'</select></label>'+
        '<div class="grid fields">'+field('collectionNo','Collection number','number','','min="1" max="999999" step="1" required')+
        field('recipient','Name of recipient')+'</div>'+
        amount('expected','Expected contribution per teacher (₱)')+
        '<label>Description<input name="generated" readonly></label><div class="matchAid"></div>'
      function describe(){
        f.generated.value=f.collection.value!==''?list[+f.collection.value].label:
          'Collection '+f.collectionNo.value+': '+clean(f.recipient.value)
      }
      function change(){
        const c=f.collection.value===''?null:list[+f.collection.value]
        for(const input of [f.collectionNo,f.recipient]){
          input.disabled=!!c
          input.parentElement.hidden=!!c
        }
        f.expected.value=c&&rate(type,c)?rate(type,c)/100:''
        f.expected.readOnly=!!(c&&rate(type,c))
        describe()
      }
      f.collection.onchange=change
      f.collectionNo.oninput=f.recipient.oninput=describe
      change()
      if(f.full){
        f.full.oninput=()=>{
          const candidates=matches(f.full.value)
          panel.querySelector('.matchAid').innerHTML=candidates.length<2?'':'<label>Choose enrolled teacher<select name="whichTeacher" required><option value="">Select a teacher</option>'+candidates.map(m=>'<option value="'+m.i+'">'+esc(m.full+' · '+gradeLabel(m.grade)+' · #'+(m.i+1))+'</option>').join('')+'</select></label>'
        }
        f.full.oninput()
      }
    })
  }
  function read(form,v){
    const type=types.indexOf(v.purpose)
    if(type<0||!form.elements.collection)return null
    const list=choices(type)
    const c=v.collection===''?identify('Collection '+Number(v.collectionNo)+': '+v.recipient):list[+v.collection]
    if(!c||!money(v.expected)){warnUser('Choose a collection and enter the expected contribution.');return false}
    const existing=list.find(o=>o.key===c.key)
    if(existing&&v.collection===''){warnUser('This collection already exists. Select it from the collection list.');return false}
    const members=db.members.map(m=>m.aidId?m:{...m,aidId:crypto.randomUUID()})
    const index=v.whichTeacher!==undefined?+v.whichTeacher:matches(v.full)[0]?.i
    return {label:c.label,index,members,rates:{...db.aidRates,[rateKey(type,c)]:money(v.expected)}}
  }
  function menu(){
    page('Manage Health and Death Aids',actions([['Hospital Aids','aids.show(0)'],['Death Aids','aids.show(1)'],['Summary','aids.show(2)']]))
  }
  function dateUI(){
    return '<label>Payment date<select name="period"><option value="all">All dates</option><option value="one">Specific date</option><option value="range">Date range</option></select></label>'+
      '<div class="grid fields"><label hidden><span>From</span><input type="date" name="start" value="'+today()+'"></label><label hidden>Through<input type="date" name="end" value="'+today()+'"></label></div>'
  }
  function show(type){
    const summary=type===2
    const list=summary?[]:choices(type)
    page(summary?'Summary':types[type]+'s','<form id="aidForm">'+(summary?'':'<label>Description<select required name="collection"><option value="">Select a collection</option>'+dropdown(list)+'</select></label>')+dateUI()+
      (summary?'':amount('expected','Expected contribution per teacher (₱)')+'<div class="row">'+btn('Save amount','aids.persist()')+'<button class="primary" type="submit">Download Excel</button></div>')+'</form><div id="aidResults"></div>','aids.menu()')
    const form=el('aidForm'),f=form.elements
    function range(){
      const all=f.period.value==='all',one=f.period.value==='one'
      f.start.disabled=f.start.parentElement.hidden=all
      f.end.disabled=f.end.parentElement.hidden=all||one
      f.start.required=!all;f.end.required=!all&&!one
      f.start.parentElement.querySelector('span').textContent=one?'Date':'From'
      f.end.min=f.start.value
      return date=>(all||(date>=f.start.value&&date<=(one?f.start.value:f.end.value)))
    }
    function render(exporting=false){
      const view=el('aidResults'),within=range()
      if(!f.start.disabled&&(!f.start.value||(!f.end.disabled&&(!f.end.value||f.end.value<f.start.value)))){
        view.innerHTML='<p>Choose a valid payment date or date range.</p>';return
      }
      if(summary){
        const totals=types.map((t,i)=>sum(aidItems(i).filter(r=>within(r.date)),r=>r.x.amount))
        view.innerHTML='<div class="grid fields">'+types.map((t,i)=>stat(t+'s collected',php(totals[i]))).join('')+'</div>'+stat('Total aid collected',php(totals[0]+totals[1]))
        return
      }
      if(f.collection.value===''){
        view.innerHTML='<p class="card">'+(list.length?'Select a collection to view the collection list.':'No '+types[type]+' receipts yet. Record a payment in Receive first.')+'</p>';return
      }
      const c=list[+f.collection.value],target=money(f.expected.value)
      if(!target||target<0){view.innerHTML='<p>Enter the contribution required for a paid checkmark.</p>';return}
      const entries=aidItems(type).filter(i=>i.key===c.key&&within(i.date))
      const rows=sortedTeachers().sort(receiptOrder).map(m=>({...m,paid:0,level:grades.indexOf(m.grade)>=0?m.grade.slice(6):'-'}))
      const missing=new Set()
      for(const {x} of entries){
        let possible=x.aidId?rows.filter(m=>m.aidId===x.aidId):rows.filter(m=>norm(m.full)===norm(x.full))
        if(possible.length>1&&x.grade)possible=possible.filter(m=>m.grade===gradeLabel(x.grade))
        if(possible.length===1)possible[0].paid+=x.amount
        else missing.add(x.full)
      }
      const heads=header(type,c)
      const warning=missing.size?'<p class="card">Unmatched or ambiguous names are included in Summary only. Check '+esc([...missing].join(', '))+'.</p>':''
      view.innerHTML=warning+(!entries.length?'<p>No payments on these dates.</p>':'')+
        '<div class="aidScroll" tabindex="0" aria-label="Teacher collection list"><table class="aidList"><colgroup><col style="width:7%"><col style="width:36%"><col><col><col><col></colgroup><thead><tr><th colspan="2">'+heads.map(esc).join('<br>')+'</th><th>Curr</th><th>PAID?</th><th>'+types[type].toUpperCase()+'<br>'+php(target)+'</th><th>TOTAL<br>'+php(target)+'</th></tr></thead><tbody>'+
        rows.map((m,i)=>'<tr class="aid'+m.level+'"><td>'+(i+1)+'</td><td>'+esc(m.full)+'</td><td>'+m.level+'</td><td>'+(m.paid>=target?'☑':'☐')+'</td><td>'+php(target)+'</td><td>'+php(m.paid)+'</td></tr>').join('')+'</tbody></table></div>'
      if(exporting){
        if(!rows.length)return warnUser('Add teachers in Members before downloading the list.')
        aidWorkbook(rows,heads,types[type],codes[type],c.num,target)
      }
    }
    if(!summary){
      f.collection.onchange=()=>{
        const c=f.collection.value===''?null:list[+f.collection.value]
        f.expected.value=c&&rate(type,c)?rate(type,c)/100:''
        render()
      }
      form.saveRate=async()=>{
        if(!form.reportValidity())return
        const c=list[+f.collection.value]
        if(await save({...db,aidRates:{...db.aidRates,[rateKey(type,c)]:money(f.expected.value)}}))done('Contribution saved for this collection.')
      }
    }
    form.oninput=e=>{if(e.target.name!=='collection')render()}
    form.onchange=()=>render()
    form.onsubmit=e=>{e.preventDefault();render(!summary)}
    render()
  }
  function header(type,c){
    return ['MATHEMATICS - JUNIOR HIGH SCHOOL','COLLECTION LIST'+(c.num?' '+c.num:''),'FOR: '+codes[type]+' FOR '+(c.recipient||'Unspecified').toUpperCase()]
  }
  return {menu,show,setup,read,persist:()=>el('aidForm').saveRate()}
})()

// A printable Office Open XML workbook using the existing local ZIP writer.
function aidWorkbook(rows,heads,purpose,code,num,target){
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
  const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
  const pkg='http://schemas.openxmlformats.org/package/2006/relationships'
  const mime='application/vnd.openxmlformats-officedocument.spreadsheetml.'
  const files={}
  files['[Content_Types].xml']='<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/xl/workbook.xml" ContentType="'+mime+'sheet.main+xml"/>'+
    '<Override PartName="/xl/styles.xml" ContentType="'+mime+'styles+xml"/>'+
    '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+mime+'worksheet+xml"/></Types>'
  const refs=items=>'<Relationships xmlns="'+pkg+'">'+items.map(([kind,path],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/'+kind+'" Target="'+path+'"/>').join('')+'</Relationships>'
  files['_rels/.rels']=refs([['officeDocument','xl/workbook.xml']])
  files['xl/_rels/workbook.xml.rels']=refs([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']])
  const name=code+' Collection'
  files['xl/workbook.xml']=`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets><definedNames>
    <definedName name="_xlnm.Print_Titles" localSheetId="0">'${name}'!$1:$3</definedName>
    <definedName name="_xlnm.Print_Area" localSheetId="0">'${name}'!$A$1:$F$${rows.length+3}</definedName>
    </definedNames><calcPr fullCalcOnLoad="1"/></workbook>`
  const colors=['B0ADAE','FFFFFF','C6E0B4','FFF2CC','BDD7EE','FCE4D6','E4D9F5','FCE0ED']
  const formats=colors.map((_,i)=>['center','left','center','right'].map((align,k)=>
    `<xf numFmtId="${k===3?164:0}" fontId="${k===2?1:0}" fillId="${i+2}" borderId="1" xfId="0" applyNumberFormat="1" applyAlignment="1" applyFill="1" applyFont="1" applyBorder="1"><alignment horizontal="${align}" vertical="center" wrapText="1"/></xf>`).join('')).join('')
  const border=['left','right','top','bottom'].map(side=>'<'+side+' style="thin"><color rgb="FF000000"/></'+side+'>').join('')
  files['xl/styles.xml']=`<styleSheet xmlns="${ns}"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;₱&quot;#,##0.00"/></numFmts>
    <fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><sz val="14"/><name val="Segoe UI Symbol"/></font></fonts>
    <fills count="10"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${colors.map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('')}</fills>
    <borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${border}<diagonal/></border></borders>
    <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
    <cellXfs count="33"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${formats}</cellXfs>
    <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
  const cell=(ref,style,value,fx='')=>{
    const start='<c r="'+ref+'" s="'+style+'"'
    if(value===null)return start+'/>'
    if(fx)return start+(typeof value==='string'?' t="str"':'')+'><f>'+xmlSafe(fx)+'</f><v>'+xmlSafe(value)+'</v></c>'
    return start+(typeof value==='number'?'><v>'+value+'</v>':' t="inlineStr"><is><t>'+xmlSafe(value)+'</t></is>')+'</c>'
  }
  const row=(n,height,cells)=>'<row r="'+n+'" ht="'+height+'" customHeight="1">'+cells.join('')+'</row>'
  const data=[
    row(1,20,[cell('A1',1,heads[0]),cell('B1',1,null),cell('C1',1,'Curr'),cell('D1',1,'PAID?'),cell('E1',1,purpose.toUpperCase()),cell('F1',1,'TOTAL')]),
    row(2,20,['A','B','C','D','E','F'].map(col=>cell(col+'2',1,col==='A'?heads[1]:null))),
    row(3,19*Math.ceil(heads[2].length/38),[cell('A3',2,heads[2]),cell('B3',1,null),cell('C3',1,null),cell('D3',1,null),cell('E3',4,target/100),cell('F3',4,target/100,'E3')])
  ]
  rows.forEach((m,i)=>{
    const n=i+4,s=m.level==='-'?5:9+(Number(m.level)-7)*4
    data.push(row(n,20*Math.max(1,Math.ceil(m.full.length/32)),[
      cell('A'+n,s,i+1),cell('B'+n,s+1,m.full),cell('C'+n,s,m.level==='-'?'-':Number(m.level)),
      cell('D'+n,s+2,m.paid>=target?'☑':'☐','IF(F'+n+'>=E'+n+',"☑","☐")'),
      cell('E'+n,s+3,target/100,'$E$3'),cell('F'+n,s+3,m.paid/100)
    ]))
  })
  const merges=['A1:B1','A2:B2','A3:B3','C1:C3','D1:D3','E1:E2','F1:F2']
  files['xl/worksheets/sheet1.xml']=`<worksheet xmlns="${ns}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
    <dimension ref="A1:F${rows.length+3}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
    <cols>${[5.5,40,8,9,15,15].map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')}</cols>
    <sheetData>${data.join('')}</sheetData><mergeCells count="7">${merges.map(a=>'<mergeCell ref="'+a+'"/>').join('')}</mergeCells>
    <printOptions horizontalCentered="1"/><pageMargins left="0.25" right="0.25" top="0.4" bottom="0.5" header="0.2" footer="0.22"/>
    <pageSetup paperSize="1" orientation="portrait" fitToWidth="1" fitToHeight="0"/>
    <headerFooter><oddFooter>&amp;CPage &amp;P of &amp;N</oddFooter></headerFooter></worksheet>`
  download(zip(files),code+'-Collection-'+(num||'List')+'-'+today()+'.xlsx',mime+'sheet')
}
