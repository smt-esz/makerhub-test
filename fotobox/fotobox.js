// Fotobox mit Greenscreen. Grundlage ist die eigene App smt-esz/greenscreen_fotobox.
// Aufnahmen liegen nur im Arbeitsspeicher: Mit der Seite ist auch jede Aufnahme weg.
// Gespeichert wird nur ein eigener Hintergrund, und nur wenn jemand auf „Behalten“ tippt.
const $=id=>document.getElementById(id)
const c=$('c'),gl=c.getContext('webgl',{preserveDrawingBuffer:true})
const v=document.createElement('video')
v.muted=true
v.playsInline=true

// Grün wegrechnen. Je weiter ein Bildpunkt von der gemerkten Farbe weg ist, desto deckender bleibt er.
let key=[0.1,0.7,0.25],bgSize=[1920,1080],pick=null
let setBg=()=>{},paint=()=>{}
function prepareScreen(){
 const compile=(type,source)=>{
  const s=gl.createShader(type)
  gl.shaderSource(s,source)
  gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  return s
 }
 const p=gl.createProgram()
 gl.attachShader(p,compile(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'))
 gl.attachShader(p,compile(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D cam,bg;uniform vec3 key;uniform float tol,soft,mir;uniform vec2 bs;
vec2 cc(vec3 c){float y=dot(c,vec3(.299,.587,.114));return vec2(c.b-y,c.r-y);}
void main(){vec2 q=vec2(mix(u.x,1.-u.x,mir),u.y);vec3 f=texture2D(cam,q).rgb;
float a=smoothstep(tol,tol+soft,distance(cc(f),cc(key)));
if(key.g>key.r&&key.g>key.b)f.g=min(f.g,max(f.r,f.b)+.08);
else if(key.b>key.r)f.b=min(f.b,max(f.r,f.g)+.08);
vec3 b=texture2D(bg,(u-.5)*bs+.5).rgb;gl_FragColor=vec4(mix(b,f,a),1);}`))
 gl.linkProgram(p)
 gl.useProgram(p)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const corner=gl.getAttribLocation(p,'a')
 gl.enableVertexAttribArray(corner)
 gl.vertexAttribPointer(corner,2,gl.FLOAT,false,0,0)
 const at=n=>gl.getUniformLocation(p,n)
 const texture=unit=>{
  const t=gl.createTexture()
  gl.activeTexture(gl.TEXTURE0+unit)
  gl.bindTexture(gl.TEXTURE_2D,t)
  for(const [k,x] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x)
  return t
 }
 const load=(unit,t,source)=>{
  gl.activeTexture(gl.TEXTURE0+unit)
  gl.bindTexture(gl.TEXTURE_2D,t)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source)
 }
 const camera=texture(0),behind=texture(1)
 gl.uniform1i(at('cam'),0)
 gl.uniform1i(at('bg'),1)
 setBg=b=>{load(1,behind,b);bgSize=[b.width,b.height]}
 paint=()=>{
  gl.viewport(0,0,c.width,c.height)
  load(0,camera,v)
  const ca=c.width/c.height,ba=bgSize[0]/bgSize[1]
  gl.uniform2f(at('bs'),Math.min(1,ca/ba),Math.min(1,ba/ca))
  gl.uniform3fv(at('key'),key)
  gl.uniform1f(at('tol'),+$('tol').value)
  gl.uniform1f(at('soft'),+$('soft').value)
  gl.uniform1f(at('mir'),$('mir').checked?1:0)
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
}

// Hintergründe
const OWN='Eigene Bilder',own=[]
let current=null,run=0
const madeBy=who=>who?'Hintergrund mit KI erstellt ('+who+')':''
const blank=document.createElement('canvas')
blank.width=16
blank.height=9
blank.getContext('2d').fillRect(0,0,16,9)
function select(b){
 current=b
 setBg(b?b.full:blank)
 for(const x of $('strip').querySelectorAll('button'))x.setAttribute('aria-pressed',x===b)
 $('del').hidden=!b?.own
 $('ki').hidden=!b?.ki
 $('ki').textContent=madeBy(b?.ki)
}
function add(full,name,{ki='',mine=null}={}){
 const b=document.createElement('button'),i=new Image()
 i.src=full.toDataURL('image/jpeg',.7)
 i.alt=''
 b.append(i)
 if(ki){
  const mark=document.createElement('span')
  mark.textContent='KI'
  b.append(mark)
 }
 b.full=full
 b.ki=ki
 b.own=mine
 b.setAttribute('aria-label',name+(ki?', mit KI erstellt':''))
 b.onclick=()=>select(b)
 $('strip').append(b)
 return b
}
function scene(name,top,bottom,draw){
 const b=document.createElement('canvas')
 b.width=1920
 b.height=1080
 const x=b.getContext('2d'),g=x.createLinearGradient(0,0,0,1080)
 g.addColorStop(0,top)
 g.addColorStop(1,bottom)
 x.fillStyle=g
 x.fillRect(0,0,1920,1080)
 draw(x)
 return add(b,name,{ki:'Claude'})
}
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
function toCanvas(i){
 const k=Math.min(1,2048/Math.max(i.width,i.height)),b=document.createElement('canvas')
 b.width=i.width*k
 b.height=i.height*k
 b.getContext('2d').drawImage(i,0,0,b.width,b.height)
 return b
}
async function showSeason(name){
 const me=++run
 $('season').value=name
 // Fehlt ein Foto, etwa beim ersten Öffnen ohne Netz, bleiben die gemalten Bilder.
 const photos=await Promise.all((PHOTOS[name]||[]).map(([file,title])=>load(file).then(i=>[toCanvas(i),title],()=>null)))
 if(me!==run)return
 $('strip').textContent=''
 for(const p of photos)if(p)add(p[0],p[1],{ki:'Google Gemini'})
 SEASONS[name]?.()
 for(const x of own)if(x.season===name)add(x.full,x.name,{mine:x})
 select($('strip').querySelector('button'))
 $('strip').scrollTo(0,0)
 if(!current)$('strip').textContent='Tipp oben auf „Mehr“ und dann auf „Eigener Hintergrund“.'
}
for(const n of [...Object.keys(SEASONS),OWN])$('season').add(new Option(n,n))
$('season').onchange=e=>showSeason(e.target.value)
$('file').onchange=async e=>{
 const files=[...e.target.files],season=$('season').value
 e.target.value=''
 let first=null
 const fresh=[]
 for(const f of files){
  const url=URL.createObjectURL(f)
  try{
   const x={season,full:toCanvas(await load(url)),name:'Eigener Hintergrund '+(own.length+1)}
   own.push(x)
   fresh.push(x)
   if($('season').value===season){
    if(!$('strip').querySelector('button'))$('strip').textContent=''
    const b=add(x.full,x.name,{mine:x})
    first??=b
   }
  }catch{alert('Dieses Bild lässt sich nicht laden.')}
  URL.revokeObjectURL(url)
 }
 if(first){select(first);first.scrollIntoView()}
 if(fresh.length&&window.indexedDB)askKeep(fresh)
}
// Eigene Hintergründe behalten. Die Datenbank entsteht erst mit dem ersten „Behalten“.
const DB='makerhub-fotobox',SHELF='hintergruende'
function shelf(mode,work){
 return new Promise((ok,no)=>{
  const q=indexedDB.open(DB,1)
  q.onupgradeneeded=()=>q.result.createObjectStore(SHELF,{keyPath:'id',autoIncrement:true})
  q.onerror=()=>no(q.error)
  q.onsuccess=()=>{
   const db=q.result,t=db.transaction(SHELF,mode),r=work(t.objectStore(SHELF))
   t.oncomplete=()=>{db.close();ok(r.result)}
   t.onerror=t.onabort=()=>{db.close();no(t.error)}
  }
 })
}
function askKeep(list){
 $('asktitle').textContent=list.length>1?'Hintergründe behalten?':'Hintergrund behalten?'
 $('ask').showModal()
 $('asknow').onclick=()=>$('ask').close()
 $('askkeep').onclick=async()=>{
  $('ask').close()
  try{
   for(const x of list){
    const data=await new Promise(r=>x.full.toBlob(r,'image/jpeg',.9))
    x.id=await shelf('readwrite',s=>s.add({season:x.season,name:x.name,data}))
   }
  }catch{alert('Behalten hat nicht geklappt. Bis zum Schließen kannst du ihn benutzen.')}
 }
}
async function loadKept(){
 if(!window.indexedDB)return
 try{
  if(indexedDB.databases&&!(await indexedDB.databases()).some(d=>d.name===DB))return
  for(const {id,season,name,data} of await shelf('readonly',s=>s.getAll())){
   const url=URL.createObjectURL(data)
   try{own.push({id,season,name,full:toCanvas(await load(url))})}catch{}
   URL.revokeObjectURL(url)
  }
 }catch{}
}
$('del').onclick=async()=>{
 const x=current.own
 if(x.id){
  try{await shelf('readwrite',s=>s.delete(x.id))}
  catch{return alert('Entfernen hat nicht geklappt. Versuch es noch einmal.')}
 }
 own.splice(own.indexOf(x),1)
 showSeason($('season').value)
}

// Kamera
let stream=null,running=false,busy=false
async function openCamera(){
 stream?.getTracks().forEach(t=>t.stop())
 stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:$('front').checked?'user':'environment',width:{ideal:1920},height:{ideal:1080}}})
 v.srcObject=stream
 await v.play()
}
// Solange der Startbildschirm steht, ist alles dahinter auch für Tastatur und Vorlesen gesperrt.
function showStart(on){
 $('start').hidden=!on
 $('shot').disabled=on
 for(const id of ['bar','stage','strip'])$(id).inert=on
}
function fail(e){
 const reasons={NotAllowedError:'Die Kamera ist gesperrt. Lade die Seite neu und tipp auf „Erlauben“. Klappt es nicht, hol die Aufsicht.',
  NotFoundError:'Hier gibt es keine Kamera. Nimm ein iPad.',
  NotReadableError:'Ein anderes Programm benutzt die Kamera gerade. Schließ es und versuch es noch einmal.'}
 $('err').textContent=!gl?'Dieses Gerät kann den Hintergrund nicht tauschen. Nimm ein anderes iPad.':
  !navigator.mediaDevices?'Die Kamera geht nur, wenn die Adresse mit https beginnt. Sag der Aufsicht Bescheid.':
  reasons[e?.name]||'Die Kamera geht gerade nicht. Versuch es noch einmal oder hol die Aufsicht.'
 showStart(true)
}
$('go').onclick=async()=>{
 if(!gl||!navigator.mediaDevices)return fail()
 try{
  await openCamera()
  showStart(false)
  $('err').textContent=''
  if(!running){running=true;draw()}
 }catch(e){fail(e)}
}
$('front').onchange=()=>openCamera().catch(fail)
// Zurück aus einer anderen App: Läuft das Bild von selbst weiter, fragt das iPad nicht noch einmal nach der Kamera.
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden||!running||!$('start').hidden)return
 const track=stream?.getVideoTracks()[0]
 if(track?.readyState==='live'){
  v.play().catch(()=>{})
  for(let n=0;n<15&&track.muted;n++)await new Promise(r=>setTimeout(r,100))
  if(track!==stream?.getVideoTracks()[0]||document.hidden||track.readyState==='live'&&!track.muted)return
 }
 openCamera().catch(fail)
})
function draw(){
 requestAnimationFrame(draw)
 if(v.readyState<2||!v.videoWidth)return
 if(c.width!==v.videoWidth||c.height!==v.videoHeight){c.width=v.videoWidth;c.height=v.videoHeight}
 if(pick){
  const t=document.createElement('canvas'),sum=[0,0,0]
  t.width=t.height=9
  const x=t.getContext('2d')
  x.drawImage(v,pick[0]*c.width-4,pick[1]*c.height-4,9,9,0,0,9,9)
  const d=x.getImageData(0,0,9,9).data
  for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)sum[k]+=d[i+k]
  key=sum.map(n=>n/81/255)
  pick=null
 }
 paint()
 mirrorBoard()
}
// Höchstens eine Klappe ist offen.
function openPanel(id){
 for(const [button,part] of [['set','panel'],['more','extra']]){
  $(part).hidden=part!==id||!$(part).hidden
  $(button).setAttribute('aria-expanded',!$(part).hidden)
 }
}
$('set').onclick=()=>openPanel('panel')
$('more').onclick=()=>openPanel('extra')
c.onclick=e=>{
 if($('panel').hidden)return
 const r=c.getBoundingClientRect(),s=Math.min(r.width/c.width,r.height/c.height)
 const x=(e.clientX-r.left-(r.width-c.width*s)/2)/(c.width*s),y=(e.clientY-r.top-(r.height-c.height*s)/2)/(c.height*s)
 if(x>=0&&x<=1&&y>=0&&y<=1)pick=[$('mir').checked?1-x:x,y]
}

// Fotos
const shots=[],chosen=new Set()
let timer=true,last=null,split=false,pos=0,tick
$('cd').onclick=()=>{
 timer=!timer
 $('cd').textContent='Countdown '+(timer?'an':'aus')
 $('cd').setAttribute('aria-pressed',timer)
}
$('shot').onclick=async()=>{
 if(busy)return
 busy=true
 openPanel('')
 for(let n=timer?3:0;n;n--){$('count').textContent=n;await new Promise(r=>setTimeout(r,1000))}
 $('count').textContent=''
 const ki=current?.ki||''
 c.toBlob(b=>{
  busy=false
  if(!b)return alert('Das hat nicht geklappt. Versuch es noch einmal.')
  last={data:b,url:URL.createObjectURL(b),ki,saved:false}
  shots.push(last)
  count()
  if(split){slide(shots.length-1);restart(6000)}
  else if(!boardOpen()){
   $('review').src=last.url
   $('rvki').hidden=!ki
   $('rvki').textContent=madeBy(ki)
   $('rv').showModal()
  }
 },'image/jpeg',.93)
}
const unsaved=()=>shots.filter(x=>!x.saved).length
function count(){$('galbtn').textContent='Fotos ('+shots.length+')'}
function remove(list){
 for(const x of list){
  URL.revokeObjectURL(x.url)
  shots.splice(shots.indexOf(x),1)
  chosen.delete(x)
 }
 count()
 slide(shots.length-1)
}
async function keep(list){
 const files=list.map((x,n)=>new File([x.data],'fotobox-'+Date.now()+'-'+(n+1)+'.jpg',{type:'image/jpeg'}))
 if(navigator.canShare?.({files})){
  try{await navigator.share({files})}
  catch(e){
   if(e.name!=='AbortError')alert(list.length>1?'Das waren zu viele auf einmal. Tipp ein paar Fotos an und sichere sie nacheinander.':'Sichern hat nicht geklappt. Versuch es noch einmal.')
   return
  }
 }else for(const f of files){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(f)
  a.download=f.name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 for(const x of list)x.saved=true
}
$('back').onclick=()=>$('rv').close()
$('save').onclick=()=>keep([last])
$('drop').onclick=()=>{remove([last]);$('rv').close()}
$('rv').onclose=()=>$('review').removeAttribute('src')
function galleryLabel(){$('galsave').textContent=chosen.size?chosen.size+' sichern':'Alle sichern'}
function gallery(){
 chosen.clear()
 galleryLabel()
 $('grid').textContent=shots.length?'':'Noch keine Fotos.'
 $('galsave').disabled=$('galdel').disabled=!shots.length
 ;[...shots].reverse().forEach((x,n)=>{
  const b=document.createElement('button'),i=new Image()
  i.src=x.url
  i.alt='Foto '+(shots.length-n)
  b.append(i)
  b.setAttribute('aria-pressed',false)
  b.onclick=()=>{
   chosen.has(x)?chosen.delete(x):chosen.add(x)
   b.setAttribute('aria-pressed',chosen.has(x))
   galleryLabel()
  }
  $('grid').append(b)
 })
}
$('galbtn').onclick=()=>{gallery();$('gal').showModal()}
$('galclose').onclick=()=>$('gal').close()
$('galsave').onclick=()=>keep(chosen.size?[...chosen]:[...shots])
$('galdel').onclick=()=>{
 if(!confirm('Alle '+shots.length+' Fotos löschen? Das lässt sich nicht rückgängig machen.'))return
 remove([...shots])
 gallery()
}

// Diashow neben dem Kamerabild
const caption=n=>'Foto '+(n+1)+' von '+shots.length+(shots[n].ki?' · Hintergrund mit KI erstellt':'')
function slide(n){
 $('slide').hidden=!shots.length
 if(!shots.length){
  $('slide').removeAttribute('src')
  $('info').textContent='Noch keine Fotos'
  return
 }
 pos=(n+shots.length)%shots.length
 $('slide').src=shots[pos].url
 $('info').textContent=caption(pos)
}
function restart(first=4000){
 clearTimeout(tick)
 if(split)tick=setTimeout(()=>{slide(pos+1);restart()},first)
}
function setSplit(on){
 split=on
 document.body.classList.toggle('split',on)
 $('show').hidden=!on
 $('split').textContent='Diashow '+(on?'an':'aus')
 $('split').setAttribute('aria-pressed',on)
 slide(shots.length-1)
 restart()
}
$('split').onclick=()=>setSplit(!split)

// Zweites Fenster für die Tafel. Es zeigt nur, was hier passiert, und speichert nichts.
let board=null,boardPos=0,boardTime=0,boardCount=0,boardState=''
function boardOpen(){return !!board&&!board.closed}
function boardPart(id){try{return board.document.getElementById(id)}catch{return null}}
function mirrorBoard(){
 if(!boardOpen())return
 const t=boardPart('live')
 if(!t)return
 if(t.width!==c.width||t.height!==c.height){t.width=c.width;t.height=c.height}
 t.getContext('2d').drawImage(c,0,0)
}
function closeBoard(){
 const w=board
 board=null
 $('tafel').textContent='Tafel-Ansicht'
 if(w&&!w.closed)w.close()
}
function syncBoard(){
 if(!board)return
 if(board.closed)return closeBoard()
 if(!boardPart('x'))return
 const thumbs=[...$('strip').querySelectorAll('button')]
 boardPart('x').onclick=()=>{closeBoard();window.focus()}
 boardPart('n').textContent=$('count').textContent
 boardPart('ki').hidden=!current?.ki
 boardPart('ki').textContent=madeBy(current?.ki)
 const state=run+'|'+thumbs.length+'|'+thumbs.indexOf(current)
 if(state!==boardState||!boardPart('bgs').children.length){
  boardState=state
  boardPart('bgs').textContent=''
  thumbs.forEach((b,k)=>{
   const [d,m,n]=['div','img','b'].map(t=>board.document.createElement(t))
   m.src=b.querySelector('img').src
   m.alt=b.getAttribute('aria-label')
   n.textContent=k+1
   d.className=b===current?'on':''
   d.append(m,n)
   boardPart('bgs').append(d)
  })
 }
 boardPart('side').hidden=!shots.length
 if(!shots.length){boardCount=0;return}
 const now=Date.now()
 if(shots.length!==boardCount){boardPos=shots.length-1;boardCount=shots.length;boardTime=now+2000}
 else if(now-boardTime>4000){boardPos=(boardPos+1)%shots.length;boardTime=now}
 if(boardPart('slide').getAttribute('src')!==shots[boardPos].url)boardPart('slide').src=shots[boardPos].url
 boardPart('info').textContent=caption(boardPos)
}
setInterval(syncBoard,200)
$('tafel').onclick=()=>{
 if(boardOpen())return closeBoard()
 board=window.open('tafel.html','makerhubTafel')
 if(!board)return alert('Das zweite Fenster ist gesperrt. Hol die Aufsicht.')
 boardState=''
 boardCount=0
 setSplit(false)
 $('tafel').textContent='Tafel schließen'
}

// Schließen löscht alles. Vorher fragen, wenn noch etwas ungesichert ist.
let leaving=false
function leave(){
 const n=unsaved()
 if(n&&!confirm((n===1?'Ein Foto ist':n+' Fotos sind')+' noch nicht gesichert und danach weg. Trotzdem schließen?'))return
 leaving=true
 // Aus dem Heft geht es zurück zum selben Schritt, sonst in die Werkstatt.
 const from=document.referrer&&new URL(document.referrer)
 if(from&&from.origin===location.origin&&from.pathname.replace(/index\.html$/,'')===new URL('../',location.href).pathname&&history.length>1)history.back()
 else location.replace('../#/Medien/Start')
}
$('home').onclick=$('home2').onclick=leave
addEventListener('beforeunload',e=>{if(!leaving&&unsaved())e.preventDefault()})
function forget(){
 closeBoard()
 clearTimeout(tick)
 stream?.getTracks().forEach(t=>t.stop())
 v.srcObject=null
 for(const x of shots)URL.revokeObjectURL(x.url)
 shots.length=own.length=0
 chosen.clear()
 last=null
 for(const id of ['review','slide'])$(id).removeAttribute('src')
 $('grid').textContent=''
 c.width=c.height=1
}
addEventListener('pagehide',forget)
// Holt der Browser die alte Seite aus dem Zwischenspeicher zurück, beginnt sie neu und leer.
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

if(gl)prepareScreen()
showStart(true)
showSeason(MONTHS[new Date().getMonth()])
loadKept().then(()=>{if(own.length)showSeason($('season').value)})
// Über das Symbol merkt sich das iPad die Erlaubnis für die Kamera nicht.
$('again').hidden=!navigator.standalone
if(!gl||!navigator.mediaDevices)fail()
