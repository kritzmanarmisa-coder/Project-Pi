// Offline Excel export for the filtered records of a single shirt year.
function exportBatches(records,selectedYear){
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
  const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
  const pkg='http://schemas.openxmlformats.org/package/2006/relationships'
  const mime='application/vnd.openxmlformats-officedocument.spreadsheetml.'
  const files={},sheets=[],groups=new Map(),expenses=[]
  const ordered=records.filter(r=>r.year===selectedYear).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time))
  for(const r of ordered){
    if(r.out){expenses.push(r);continue}
    if(!r.pay)continue
    const label=/^\d{1,2}$/.test(r.batch)?'Batch '+Number(r.batch):'Unassigned'
    if(!groups.has(label))groups.set(label,[])
    groups.get(label).push(r)
  }
  if(!groups.size&&!expenses.length)return warnUser('No records selected.')
  const column=i=>i<26?String.fromCharCode(65+i):column(Math.floor(i/26)-1)+column(i%26)
  const day=v=>v?Date.parse(v+'T00:00:00Z')/86400000+25569:null
  const cell=(s,v=null,f='')=>({s,v,f})
  const currency=n=>n/100
  function buildSheet(name,widths,headers){
    const rows=[],merges=[]
    function add(cells,h=27){
      const n=rows.length+1
      const content=cells.map(({s,v,f},i)=>{
        const attr='<c r="'+column(i)+n+'" s="'+s+'"'
        if(v===null)return attr+'/>'
        if(f)return attr+(typeof v==='string'?' t="str"':'')+'><f>'+xmlSafe(f)+'</f><v>'+xmlSafe(v)+'</v></c>'
        return attr+(typeof v==='number'?'><v>'+v+'</v>':' t="inlineStr"><is><t>'+xmlSafe(v)+'</t></is>')+'</c>'
      }).join('')
      rows.push('<row r="'+n+'" ht="'+Math.min(408,h)+'" customHeight="1">'+content+'</row>')
    }
    function merge(a,b,n,m=n){merges.push(column(a)+n+':'+column(b)+m)}
    function finish(validation=''){
      const end=column(widths.length-1)+rows.length
      const cols=widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')
      const xml=`<worksheet xmlns="${ns}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
        <dimension ref="A1:${end}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0">
        <pane xSplit="3" ySplit="${headers}" topLeftCell="D${headers+1}" activePane="bottomRight" state="frozen"/>
        <selection pane="topRight" activeCell="D1" sqref="D1"/><selection pane="bottomLeft" activeCell="A${headers+1}" sqref="A${headers+1}"/><selection pane="bottomRight" activeCell="D${headers+1}" sqref="D${headers+1}"/></sheetView></sheetViews>
        <sheetFormatPr defaultRowHeight="22"/><cols>${cols}</cols><sheetData>${rows.join('')}</sheetData>
        <mergeCells count="${merges.length}">${merges.map(r=>'<mergeCell ref="'+r+'"/>').join('')}</mergeCells>
        ${validation}<printOptions horizontalCentered="1"/><pageMargins left="0.22" right="0.22" top="0.38" bottom="0.45" header="0.15" footer="0.18"/>
        <pageSetup paperSize="1" orientation="landscape" fitToWidth="1" fitToHeight="0"/>
        <headerFooter><oddFooter>&amp;LMathematics Department · ${selectedYear}&amp;RPage &amp;P of &amp;N</oddFooter></headerFooter></worksheet>`
      sheets.push({name,headers,xml})
    }
    return {add,merge,finish}
  }
  const textWidth=(data,minimum,maximum)=>Math.min(maximum,Math.max(minimum,...data.map(v=>String(v).length+3)))
  const lines=(value,w)=>Math.ceil(String(value||'').length/Math.max(1,w-4))
  for(const [name,orders] of [...groups].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true}))){
    const custom=new Map()
    for(const r of orders)for(const x of r.custom||[])custom.set(x.label.trim().toLowerCase(),x.label.trim())
    // Others holds only older, unlabeled quantities. Named custom sizes have their own columns.
    const labels=[...sizes,...custom.values()]
    const sizeWidths=labels.map((x,i)=>i<10?6:Math.max(9,Math.min(24,x.length+3)))
    const q=3+labels.length, price=q+1, total=q+2, amount=q+5, balance=q+7, rb=q+8, status=q+9
    const moneyWidth=textWidth(orders.map(r=>php(r.amount)),15,25)
    const widths=[21,13,textWidth(orders.map(r=>r.full),23,38),...sizeWidths,10,14,moneyWidth,17,15,moneyWidth,15,moneyWidth,15,14,13,20]
    const lastCol=widths.length-1
    const {add,merge,finish}=buildSheet(name,widths,3)
    const titles=['REFERENCE NO.','ORDER DATE','NAME','T-SHIRT SIZES',...Array(labels.length-1).fill(null),
      'QUANTITY','PRICE PER SHIRT','ACTUAL TOTAL AMOUNT','PAYMENT SOURCE','PAYMENT STATUS','AMOUNT PAID','PAYMENT DATE (INITIAL)','REMAINING BALANCE','IS (RB) ALREADY PAID?','Status','Date Released','Received By']
    add([cell(1,name.toUpperCase())],26);merge(0,lastCol,1)
    add(titles.map((v,i)=>cell(i>=rb?3:2,v)),30)
    add(titles.map((v,i)=>cell(i>=rb?3:2,i>=3&&i<q?labels[i-3]:null)),Math.max(28,...labels.map((v,i)=>lines(v,sizeWidths[i])*15)))
    merge(3,q-1,2)
    titles.forEach((_,i)=>{if(i<3||i>=q)merge(i,i,2,3)})
    const totals=labels.map(()=>0)
    orders.forEach((r,j)=>{
      const n=j+4,ref=i=>column(i)+n
      const counts=labels.map(()=>0)
      for(const x of sizeLines(r)){
        const i=labels.findIndex(v=>v.toLowerCase()===x.label.toLowerCase().trim())
        if(i>=0){counts[i]+=x.count;totals[i]+=x.count}
      }
      const sources=[...new Set(r.pay.filter(p=>p.amount>0).map(p=>p.source))].join(', ')||r.source
      const initial=r.pay.find(p=>p.amount>0)
      const rows=[cell(4,r.id),cell(5,day(r.date)),cell(6,r.full),...counts.map(v=>cell(6,v||null)),
        cell(6,qty(r),'SUM(D'+n+':'+ref(q-1)+')'),cell(7,currency(r.price)),
        cell(7,currency(r.amount),'ROUND('+ref(q)+'*'+ref(price)+',2)'),cell(6,sources),
        cell(6,due(r)?'Partial Payment':'Fully Paid','IF('+ref(balance)+'=0,"Fully Paid","Partial Payment")'),
        cell(7,currency(paid(r))),cell(5,day(initial?.date)),
        cell(7,currency(due(r)),'MAX(0,ROUND('+ref(total)+'-'+ref(amount)+',2))'),
        cell(8,due(r)?'No':'Yes','IF('+ref(balance)+'=0,"Yes","No")'),
        cell(8,r.release?'Released':'Unreleased'),cell(9,day(r.release)),cell(8)]
      add(rows,Math.max(38,18*Math.max(lines(r.full,widths[2]),lines(sources,17))+8))
    })
    const end=orders.length+3,n=end+1
    const range=i=>column(i)+'4:'+column(i)+end
    const sumCell=(i,num,style=10)=>cell(style,num,'SUM('+range(i)+')')
    const footer=widths.map((_,i)=>cell(i>=rb?12:10))
    footer[0]=cell(10,'BATCH TOTALS');merge(0,2,n)
    totals.forEach((v,j)=>footer[j+3]=sumCell(j+3,v))
    footer[q]=sumCell(q,sum(orders,qty))
    for(const [i,fn] of [[total,r=>r.amount],[amount,paid],[balance,due]])footer[i]=sumCell(i,currency(sum(orders,fn)),11)
    add(footer,30)
    const released=sum(orders,r=>r.release?qty(r):0)
    const summary=widths.map(()=>cell(12))
    summary[0]=cell(12,'Released shirts');merge(0,1,n+1)
    summary[2]=cell(12,released,'SUMIF('+range(status)+',"Released",'+range(q)+')')
    summary[3]=cell(12,'Unreleased shirts');merge(3,7,n+1)
    summary[8]=cell(12,sum(orders,qty)-released,column(q)+n+'-C'+(n+1));merge(8,10,n+1)
    summary[11]=cell(12,'RB = remaining balance   •   Received By is for manual entry');merge(11,lastCol,n+1)
    add(summary,28)
    finish(`<dataValidations count="1"><dataValidation type="list" allowBlank="0" showErrorMessage="1" errorTitle="Invalid selection" error="Select Yes or No." sqref="${range(rb)}"><formula1>"Yes,No"</formula1></dataValidation></dataValidations>`)
  }
  {
    const {add,merge,finish}=buildSheet('Cash-out Records',[22,14,28,18,19,25,40],2)
    add([cell(1,'CASH-OUT RECORDS · '+selectedYear)],28);merge(0,6,1)
    add(['Reference No.','Date','Name','Amount','Source','Purpose','Description'].map(v=>cell(2,v)),30)
    const items=expenses.flatMap(r=>r.items.map(x=>({r,x})))
    items.forEach(({r,x})=>add([cell(4,r.id),cell(5,day(r.date)),cell(6,x.full),cell(7,currency(x.amount)),cell(6,r.source),cell(6,x.purpose),cell(6,x.note||'')],Math.max(32,18*Math.max(lines(x.full,28),lines(x.note,40),lines(x.purpose,25))+8)))
    if(!items.length){add([cell(6,'No matching cash-outs')]);merge(0,6,3)}
    const end=2+Math.max(1,items.length)
    add([cell(10,'TOTAL CASH-OUT'),cell(10),cell(10),cell(11,currency(sum(expenses,r=>r.amount)),'SUM(D3:D'+end+')'),cell(10),cell(10),cell(10)],28)
    merge(0,2,end+1)
    finish()
  }
  const colors=['FCE4D6','D9E2F3','C2AFA3','F5C9AC','B9CBE5']
  const fills=colors.map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('')
  const border=['left','right','top','bottom'].map(edge=>'<'+edge+' style="thin"><color rgb="FF000000"/></'+edge+'>').join('')
  const format=(font,fill,fmt=0)=>`<xf numFmtId="${fmt}" fontId="${font}" fillId="${fill}" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" ${fmt?'shrinkToFit="1"':'wrapText="1"'}/></xf>`
  const formats=[format(2,0),format(1,2),format(1,3),format(0,4),format(0,2,165),format(0,2),format(0,2,164),format(0,3),format(0,3,165),format(1,5),format(1,5,164),format(1,6)]
  files['xl/styles.xml']=`<styleSheet xmlns="${ns}">
    <numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;₱&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="mm/dd/yy"/></numFmts>
    <fonts count="3">${[11,11,15].map((n,i)=>'<font>'+(i?'<b/>':'')+'<sz val="'+n+'"/><name val="Calibri"/></font>').join('')}</fonts>
    <fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fills}</fills>
    <borders count="2"><border/><border>${border}</border></borders>
    <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
    <cellXfs count="13"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${formats.join('')}</cellXfs>
    <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
  const parts=(fn)=>sheets.map((s,i)=>fn(s,i+1)).join('')
  sheets.forEach((s,i)=>files['xl/worksheets/sheet'+(i+1)+'.xml']=s.xml)
  files['[Content_Types].xml']=`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>
    <Override PartName="/xl/workbook.xml" ContentType="${mime}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}styles+xml"/>
    ${parts((s,i)=>`<Override PartName="/xl/worksheets/sheet${i}.xml" ContentType="${mime}worksheet+xml"/>`)}</Types>`
  files['_rels/.rels']=`<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`
  files['xl/_rels/workbook.xml.rels']=`<Relationships xmlns="${pkg}"><Relationship Id="rStyle" Type="${rel}/styles" Target="styles.xml"/>${parts((s,i)=>`<Relationship Id="rId${i}" Type="${rel}/worksheet" Target="worksheets/sheet${i}.xml"/>`)}</Relationships>`
  files['xl/workbook.xml']=`<workbook xmlns="${ns}" xmlns:r="${rel}"><bookViews><workbookView/></bookViews><sheets>
    ${parts((s,i)=>`<sheet name="${s.name}" sheetId="${i}" r:id="rId${i}"/>`)}</sheets><definedNames>
    ${parts((s,i)=>`<definedName localSheetId="${i-1}" name="_xlnm.Print_Titles">'${s.name}'!$1:$${s.headers}</definedName>`)}
    </definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`
  download(zip(files),'T-Shirts-'+selectedYear+'-Records.xlsx',mime+'sheet')
}
