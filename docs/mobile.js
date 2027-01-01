// PROJECT: Pi — device-local export and thermal printing. No external print service.
const piMobile=(()=>{
  const modal=el('transfer'),books=new WeakMap(),urls=new Set()
  const ios=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
  const phone=()=>ios()||/Android|Mobile/i.test(navigator.userAgent)||navigator.userAgentData?.mobile===true
  const enabled=()=>phone()||choice('files')==='dialog'
  const choice=k=>{try{return localStorage.getItem('pi5.device.'+k)||'auto'}catch{return 'auto'}}
  function prefer(key,value){
    try{localStorage.setItem('pi5.device.'+key,value)}
    catch{return warnUser('Allow site storage to remember printer options.')}
    if(key==='print'&&value!=='auto')disconnect()
    status()
  }
  const icons={
    open:'M14 3h7v7M21 3L10 14M9 5H4v15h15v-5',
    save:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
    share:'M12 15V2M7 7l5-5 5 5M7 10H4v11h16V10h-3',
    close:'M6 6l12 12M6 18L18 6', print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6z',
    bluetooth:'M5 6l13 12-6 5V1l6 5L5 18'
  }
  const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
  function element(tag,text,parent=modal){
    const node=document.createElement(tag)
    node.textContent=text
    parent.append(node)
    return node
  }
  let handoff=0,epochShare=0
  function resume(){
    // A share sheet may suspend Safari indefinitely without settling its Promise.
    if(handoff&&modal.open)close()
  }
  function panel(title,info){
    handoff=0
    modal.replaceChildren()
    element('h2',title).id='transferTitle'
    if(info)element('div',info).className='meta'
    if(!modal.open)modal.showModal()
    modal.scrollTop=0
  }
  function action(label,key,fn,primary=false,link=false){
    const b=element(link?'a':'button',label)
    b.insertAdjacentHTML('afterbegin',icon(key))
    if(primary)b.className='primary'
    if(fn)b.onclick=fn
    return b
  }
  const close=()=>{modal.close();modal.replaceChildren()}
  const cancel=()=>action('Cancel','close',close)
  function blobURL(file){
    const url=URL.createObjectURL(file)
    urls.add(url)
    return url
  }
  modal.addEventListener('close',()=>{
    if(modal.open)return
    modal.replaceChildren()
    for(const url of urls){
      setTimeout(()=>{URL.revokeObjectURL(url);urls.delete(url)},120000)
    }
  })
  const canShare=f=>{try{return !!navigator.share&&!!navigator.canShare?.({files:[f]})}catch{return false}}
  function remember(files,blob){
    if(enabled()&&files['xl/workbook.xml'])books.set(blob,files)
    return blob
  }
  // Render cell text from the same in-memory workbook used for the XLSX.
  function workbook(files,box){
    const xml=s=>new DOMParser().parseFromString(s,'application/xml')
    const styles=xml(files['xl/styles.xml'])
    const formats=new Map(Array.from(styles.getElementsByTagName('numFmt'),n=>[n.getAttribute('numFmtId'),n.getAttribute('formatCode')]))
    const xfs=styles.getElementsByTagName('cellXfs')[0]?.children
    function value(c){
      const read=t=>c.getElementsByTagName(t)[0]?.textContent
      const v=read('v')
      if(!v||!Number.isFinite(+v))return read('t')??v??(read('f')?'ƒ':'')
      const format=formats.get(xfs?.[+c.getAttribute('s')]?.getAttribute('numFmtId'))||''
      if(/mm\/dd\/yy/i.test(format))return receiptDate(new Date((+v-25569)*86400000).toISOString().slice(0,10))
      return format.includes('₱')?php(Math.round(+v*100)):v
    }
    const names=Array.from(xml(files['xl/workbook.xml']).getElementsByTagName('sheet'),s=>s.getAttribute('name'))
    const picker=element('select','',box)
    picker.setAttribute('aria-label','Worksheet')
    names.forEach((name,i)=>picker.add(new Option(name,String(i+1))))
    element('p','First 60 rows · Open in Excel for charts, formatting and calculated values.',box)
    const view=element('div','',box)
    view.className='peek'
    picker.onchange=()=>{
      view.replaceChildren()
      const src=files['xl/worksheets/sheet'+picker.value+'.xml']
      const rows=xml(src).getElementsByTagName('row')
      if(!rows.length){view.textContent='Open the saved file in Excel to view this worksheet.';return}
      const table=element('table','',view)
      for(let i=0;i<Math.min(rows.length,60);i++){
        const tr=element('tr','',table)
        let col=0
        for(const c of rows[i].getElementsByTagName('c')){
          const address=c.getAttribute('r')?.match(/^[A-Z]+/)?.[0]||''
          const target=Array.from(address).reduce((n,ch)=>26*n+ch.charCodeAt(0)-64,0)
          while(col<target-1&&col<128){element('td','',tr);col++}
          element('td',value(c),tr);col++
        }
      }
    }
    picker.onchange()
  }
  function file(data,name,type,options={}){
    const f=new File([data],name,{type})
    const u=blobURL(f),print=!!options.print,shareable=canShare(f)
    panel(print?'Thermal receipt':'File options',name+' · '+Math.max(1,Math.ceil(f.size/1024))+' KB')
    const msg=element('p',options.note||'')
    const box=element('div','')
    const note=element('p','')
    const saveHint=ios()?'If Safari opens a preview, tap Share → Save to Files. Check Files → Downloads.':'Check Downloads in your browser or Files app.'
    if(!print&&ios()&&shareable)msg.textContent='For a folder you can choose, tap Share File → Save to Files.'
    if(print){
      const area=element('div','',box);area.className='peek'
      const img=element('img','',area);img.src=u;img.alt='Thermal receipt preview'
      if(!msg.textContent)msg.textContent='Choose a Bluetooth printer app in Share, or save the image and import it in that app.'
    }else if(books.has(data)||type==='application/json'){
      action('Open / Preview','open',async()=>{
        if(box.childElementCount){box.replaceChildren();return}
        if(books.has(data))workbook(books.get(data),box)
        else element('div',await f.text(),box).className='peek'
      })
    }else if(type==='application/pdf'){
      const a=action('Open / Preview','open',null,false,true)
      a.href=u;a.target='_blank';a.rel='noopener'
    }
    function share(){
      // Release the modal focus trap BEFORE handing the page to the OS.
      const ticket=++epochShare
      const origin=el('app').firstElementChild
      handoff=ticket
      close()
      const deadline=Date.now()+60000
      function recover(e){
        if(Date.now()>deadline||document.hidden)return
        if(handoff!==ticket||!activeUser||origin!==el('app').firstElementChild||modal.open)return
        handoff=0
        file(data,name,type,{...options,auto:false,note:e.name==='AbortError'?'Sharing cancelled. Choose another action.':'Sharing unavailable. Save the file and open it from Files.'})
      }
      try{navigator.share({files:[f]}).then(()=>{if(handoff===ticket)handoff=0},recover)}
      catch(e){recover(e)}
    }
    if(print&&shareable)action('Share to printer app','share',share,true)
    const save=action('Save to Device','save',()=>{note.textContent=saveHint},!print,true)
    save.href=u;save.download=name;save.target='_blank';save.rel='noopener'
    if(!print){
      if(shareable)action('Share File','share',share)
      else element('p','This browser cannot share this file type. Save it, then share from Files.')
    }else action('Use system print','print',()=>systemPrint(options.test))
    cancel()
    if(print&&shareable&&options.auto)share()
  }

  // Lay out the existing receipt articles as thermal dots. Use the same raster
  // for ESC/POS and PNG so names, accents and handwritten fields match.
  function render(test){
    const width=db.roll===67?496:384
    const articles=test?[testArticle()]:Array.from(el('paper').children)
    const canvas=document.createElement('canvas')
    const pen=canvas.getContext('2d')
    let y=10
    const lines=[]
    function rule(){lines.push({y:y+5});y+=12}
    function row(source,center=false,bold=false,size=19){
      const text=source.trim().replace(/\s+/g,' ')
      if(!text)return
      const font=(bold?'bold ':'')+size+'px Arial, sans-serif'
      pen.font=font
      let line=''
      function flush(){
        if(!line)return
        lines.push({text:line,y:y+size,center,font})
        line='';y+=size+5
      }
      for(const word of text.split(' ')){
        const next=line?line+' '+word:word
        if(pen.measureText(next).width<=width-12){line=next;continue}
        flush()
        for(const ch of word){
          if(pen.measureText(line+ch).width>width-12)flush()
          line+=ch
        }
      }
      flush()
    }
    function walk(node){
      const c=node.classList
      if(node.tagName==='HR')return rule()
      if(c.contains('handwrite')){
        y+=24
        row(node.textContent+' _______________',false,true,18)
      }else if(c.contains('total')){
        rule();row(node.textContent,false,true,21);rule()
      }else if(node.tagName==='CENTER'){
        let heading=''
        for(const part of node.childNodes){
          if(part.nodeName==='BR'){row(heading,true,true,18);heading=''}
          else heading+=part.textContent
        }
        row(heading,true,true,18)
      }else if(c.contains('line')||c.contains('size-line')||c.contains('teacherName')){
        row(node.textContent,c.contains('size-line'))
      }else if(node.children.length&&node.tagName!=='B'){
        for(const child of node.children)walk(child)
      }else row(node.textContent,false,true)
    }
    for(const a of articles){walk(a);y+=36}
    if(y>15000)throw Error('This image is too long. Switch to consolidated receipts or print the PDF in smaller sections.')
    canvas.width=width;canvas.height=y
    pen.fillStyle='white';pen.fillRect(0,0,width,y);pen.fillStyle='black'
    for(const line of lines){
      if(!line.text){for(let x=6;x<width-6;x+=10)pen.fillRect(x,line.y,6,2);continue}
      pen.font=line.font
      pen.textAlign=line.center?'center':'left'
      pen.fillText(line.text,line.center?width/2:6,line.y)
    }
    return canvas
  }
  function testArticle(){
    const a=document.createElement('article')
    a.innerHTML='<center>MATHEMATICS DEPARTMENT</center><hr><center>TEST PRINT</center><div>1234567890 · PHP 100.00</div><hr><center>No transaction recorded</center>'
    return a
  }
  function systemPrint(test){
    if(modal.open)close()
    if(!test)return window.print()
    el('app').querySelector('.test-sheet')?.remove()
    const sheet=element('div','',el('app'))
    sheet.id='paper';sheet.className='test-sheet';sheet.style.setProperty('--roll',db.roll===67?'62mm':'48mm')
    sheet.append(testArticle())
    window.addEventListener('afterprint',()=>sheet.remove(),{once:true})
    window.print()
  }
  function fallback(canvas,test,note='',auto=false){
    if(!activeUser)return
    const base=test?'Pi-test':copies[0][1][1]
    const bytes=atob(canvas.toDataURL('image/png').split(',')[1])
    if(!bytes)throw Error('Cannot create the image. Use system print instead.')
    file(Uint8Array.from(bytes,c=>c.charCodeAt(0)),base+'-thermal.png','image/png',{print:true,note,auto,test})
  }

  // Only connect to known serial printer endpoints on the device chosen by the user.
  const profiles=[
    ['49535343-fe7d-4ae5-8fa9-9fafd205e455','49535343-8841-43f4-a8d4-ecbe34729bb3'],
    [0x18f0,0x2af1],[0xff00,0xff02],[0xffe0,0xffe1],
    ['6e400001-b5a3-f393-e0a9-e50e24dcca9e','6e400002-b5a3-f393-e0a9-e50e24dcca9e']
  ]
  const ble=()=>!!(window.isSecureContext&&navigator.bluetooth?.requestDevice)
  let device=null,port=null,busy=false,epoch=0
  const connected=()=>!!(port&&device?.gatt?.connected)
  function controls(){
    const option=(key,val,label)=>'<option value="'+val+'" '+(choice(key)===val?'selected':'')+'>'+label+'</option>'
    return '<div id="printerPanel"><h3>Mobile printing</h3>'+
      '<label>Print Receipt on this device<select onchange="piMobile.prefer(\'print\',this.value)">'+
      option('print','auto','Automatic')+option('print','share','Share to printer app')+option('print','system','System print')+'</select></label>'+
      '<p id="printerState" role="status"></p><div class="row">'+
      btn('Connect Bluetooth','piMobile.connect()','primary')+btn('Test Print','piMobile.print(true)')+btn('Disconnect','piMobile.disconnect()')+'</div>'+
      '<p>For the PT-210 select 57 mm. On iPhone use a printer app that accepts images. On Android try Chrome with Bluetooth Low Energy. Pairing alone may not enable printing.</p>'+
      '<label>File actions on this device<select onchange="piMobile.prefer(\'files\',this.value)">'+
      option('files','auto','Dialog on mobile only')+option('files','dialog','Always show dialog')+'</select></label></div>'
  }
  function status(){
    const s=el('printerState')
    if(!s)return
    const buttons=el('printerPanel').querySelectorAll('button')
    s.textContent=busy?'Printer busy…':connected()?'Connected · '+(device.name||'Bluetooth printer'):
      !ble()?'Direct Bluetooth unavailable here. Manage the connection in your printer app.':'Bluetooth disconnected · Select the printer to connect.'
    buttons[0].disabled=busy||connected()||!ble()
    buttons[1].disabled=busy
    buttons[2].disabled=busy||!device
  }
  function disconnect(){
    const prev=device
    device=port=null
    if(prev?.gatt?.connected)prev.gatt.disconnect()
    status()
  }
  async function pair(){
    const current=epoch
    const chosen=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:profiles.map(p=>p[0])})
    if(current!==epoch)throw Error('Session ended.')
    const server=await chosen.gatt.connect()
    try{
      for(const [service,id] of profiles){
        let ch
        try{ch=await (await server.getPrimaryService(service)).getCharacteristic(id)}catch{continue}
        if(!ch.properties.write&&!ch.properties.writeWithoutResponse)continue
        if(current!==epoch||!server.connected)break
        device=chosen;port=ch
        chosen.addEventListener('gattserverdisconnected',()=>{
          if(device===chosen){port=device=null;status()}
        },{once:true})
        return
      }
      throw Error('No supported Bluetooth printer endpoint.')
    }catch(e){server.disconnect();throw e}
  }
  async function connect(){
    if(busy||!ble()||connected())return
    busy=true;status()
    try{
      await pair()
      prefer('print','auto')
      const mode=el('printerPanel')?.querySelector('select')
      if(mode)mode.value='auto'
      if(activeUser)done('Connected. Use Test Print before printing a receipt.')
    }catch(e){
      if(activeUser&&e.name!=='NotFoundError')warnUser('Cannot connect. Wake the printer and close other printer apps, or choose Share to printer app.')
    }finally{busy=false;status()}
  }
  // GS v 0 raster bands, MSB first. A 20-byte ceiling accommodates the default BLE MTU.
  function* raster(canvas){
    const {width:w,height:h}=canvas,ctx=canvas.getContext('2d'),stride=w/8
    yield new Uint8Array([27,64])
    for(let y=0;y<h;y+=24){
      const rows=Math.min(24,h-y)
      const pixels=ctx.getImageData(0,y,w,rows).data
      const band=new Uint8Array(8+stride*rows)
      band.set([29,118,48,0,stride&255,stride>>8,rows,0])
      for(let i=0;i<rows*w;i++)if(pixels[i*4]<165)band[8+(i>>3)]|=128>>(i%8)
      yield band
    }
    yield new Uint8Array([10,10])
  }
  let stop=false
  async function send(canvas){
    const target=port
    const ack=target.properties.write
    const write=ack?target.writeValueWithResponse:target.writeValueWithoutResponse
    panel('Sending to printer',device.name||'Bluetooth printer')
    const bar=element('progress','');bar.max=Math.ceil(canvas.height/24)+2;bar.value=0
    element('p','Keep this tab open until the transfer finishes.')
    stop=false
    action('Stop printing','close',()=>{stop=true})
    for(const band of raster(canvas)){
      for(let n=0;n<band.length;n+=20){
        if(stop||!connected()||port!==target||!activeUser||!modal.open)throw Error('Transfer stopped.')
        await (write||target.writeValue).call(target,band.slice(n,n+20))
        if(!ack)await new Promise(r=>setTimeout(r,12))
      }
      bar.value++
    }
    close()
    if(activeUser)done('Receipt sent. Check the paper before printing again.')
  }
  async function print(test=false){
    if(!activeUser||busy)return
    const mode=choice('print')
    if(mode==='system'||(mode==='auto'&&!phone()&&!connected()))return systemPrint(test)
    let canvas
    try{
      canvas=render(test)
      if(mode==='share'||!ble())return fallback(canvas,test,'',true)
      if(db.roll===67)return fallback(canvas,test,'Direct PT-210 printing requires the 57 mm setting. Choose a compatible app for 67 mm.')
      busy=true;status()
      if(!connected()){
        try{await pair()}
        catch(e){return fallback(canvas,test,'Direct connection unavailable or cancelled. Share the image with a compatible printer app.')}
      }
      try{await send(canvas)}
      catch{
        disconnect()
        if(activeUser)fallback(canvas,test,'Transfer interrupted. Check for a partial print and restart the printer before retrying.')
      }
    }catch(e){
      if(modal.open)close()
      if(activeUser)warnUser(e.message||'Printing failed. Try System print in Settings.')
    }finally{
      busy=false;status()
      if(canvas)canvas.width=canvas.height=0
    }
  }
  function reset(){
    handoff=0;epoch++;stop=true;disconnect();close()
    for(const u of urls)URL.revokeObjectURL(u)
    urls.clear()
  }
  return {resume,controls,status,prefer,connect,disconnect,print,reset,enabled,file,remember}
})()
