// The existing main key remains readable by previous builds. Its exact bytes
// are the precondition for each write, including recovery and reset.
const localKey='local-workshops-v2',backupKey=localKey+'-backup'
const disk={raw:null,backup:null,issue:'',stale:false,writer:!navigator.locks,waiting:false}
const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
function requireData(ok){
 if(!ok)throw Error('Ungültiger lokaler Stand')
}
function checkPlan(d){
 requireData(record(d)&&Model.id(d.id)&&d.id.startsWith('guide-')&&validRevision(d.revision)&&
  Model.workshops.includes(d.work)&&typeof d.title==='string'&&typeof d.goal==='string'&&typeof d.kit==='string')
 pinned(d)
 if(d.live!==undefined){
  const g=d.live
  requireData(g.id===d.id&&Array.isArray(g.steps)&&shortText(g.goal,400)&&shortText(g.kit,400))
  Model.validate(g)
  for(const s of g.steps){
   const src=lookup(s.id)
   requireData(src&&s.art===src.art&&s.frame===src.frame&&validPart(edition(s),s.id)&&
    JSON.stringify(s.cards)===JSON.stringify(src.cards))
  }
 }
}
function checkStore(data){
 requireData(record(data)&&['cards','projects','submissions','names'].every(k=>Array.isArray(data[k]))&&
  ['passes','academy','votes'].every(k=>record(data[k]))&&typeof data.brand==='string'&&data.names.every(v=>typeof v==='string'))
 for(const k of ['grids','positions','stepDrafts','stepEdits','exams','h2checks','reasons']){
  if(k in data)requireData(record(data[k]))
 }
 for(const k of ['desk','history','paper'])if(k in data)requireData(Array.isArray(data[k]))
 for(const v of [...Object.values(data.votes),...data.paper||[]])requireData(Number.isSafeInteger(v)&&v>=0)
 for(const [id,g] of Object.entries(data.grids||{})){
  requireData(Model.id(id)&&Array.isArray(g.size)&&g.size.length===2&&g.size.every(n=>Number.isInteger(n)&&n>=1&&n<=25)&&record(g.filled))
  for(const [slot,value] of Object.entries(g.filled)){
   const [key,r,c]=slot.split('-')
   requireData(key===id&&+r>=1&&+r<=g.size[0]&&+c>=1&&+c<=g.size[1]&&typeof value==='string')
  }
 }
 for(const [id,v] of Object.entries(data.stepEdits||{})){
  const s=lookup(id)
  requireData(s&&validPart(edition({...s,...v}),id)&&validRevision(v.revision))
 }
 for(const [id,v] of Object.entries(data.stepDrafts||{})){
  const {feedback,...part}=v
  requireData(validPart(part,id)&&(!feedback||typeof feedback==='string'))
 }
 const desk=data.desk||[]
 requireData(Model.unique(desk)&&Model.unique(data.projects)&&Model.unique(data.submissions))
 desk.forEach(checkPlan)
 for(const entry of data.history||[]){
  requireData(record(entry.data)&&typeof entry.kind==='string'&&validDate(entry.date))
  if(entry.kind==='Bauplan')checkPlan(entry.data)
 }
 for(const c of data.cards){
  requireData(record(c)&&Model.id(c.id)&&typeof c.title==='string'&&(!c.tags||Array.isArray(c.tags)))
 }
 for(const s of data.submissions){
  requireData(record(s)&&Model.id(s.id)&&validRevision(s.revision)&&typeof s.title==='string'&&safeImage(s.photo))
 }
 const books=new Set([...sourceBooks.map(g=>g.id),...desk.filter(d=>d.live).map(d=>d.id)])
 for(const p of data.projects){
  requireData(Model.id(p.id))
  readProject(p,books,true)
 }
 return data
}
function parseStand(raw){
 if(raw===null)return null
 try{return checkStore(JSON.parse(raw))}catch{return null}
}
function loadLocal(){
 try{
  disk.raw=localStorage.getItem(localKey)
  const saved=parseStand(disk.raw)
  if(saved)return saved
  const backup=localStorage.getItem(backupKey)
  if(disk.raw!==null||backup!==null){
   disk.issue='damaged'
   disk.backup=backup
   disk.recovered=parseStand(backup)
   if(disk.recovered)return structuredClone(disk.recovered)
  }
 }catch{disk.issue='unavailable'}
 return structuredClone(seed)
}
function storageStatus(){
 const old=$('#storageStatus')
 let message='',actions=''
 if(disk.stale){
  message='Ein anderer Tab hat den Stand geändert. Kopiere offene Eingaben und lade die Seite neu.'
  actions='<button data-click="reloadPage()">Neu laden</button>'
 }else if(disk.issue==='unavailable'){
  message='Browserspeicher nicht verfügbar. Änderungen können hier nicht gespeichert werden.'
 }else if(disk.issue==='damaged'){
  message='Lokale Daten fehlen oder sind beschädigt. Speichern ist gesperrt. '
  if(disk.recovered){
   message+='Du siehst die letzte lesbare Sicherung.'
   actions='<button data-click="restoreLocal()">Sicherung wiederherstellen</button>'
  }else message+='Keine lesbare Sicherung. Sichere die Rohdaten vor dem Zurücksetzen.'
  if(role!=='Lehrkraft')message+=' Die Lehrkraft kann die Rohdaten sichern.'
  else if(disk.raw!==null)actions+='<button data-click="saveRaw()">Rohdaten sichern</button>'
 }else if(disk.waiting){
  message='Nur Lesen. Zum Speichern zuerst den anderen MakerHub-Tab schließen.'
 }
 if(!message){old?.remove();return}
 const box=old||document.createElement('section')
 box.id='storageStatus'
 box.className='notice noprint'
 box.setAttribute('role','alert')
 box.innerHTML=message+(actions?'<div class="row">'+actions+'</div>':'')
 if(!old)$('#main').prepend(box)
}
function saveRaw(){
 if(role==='Lehrkraft'&&disk.issue==='damaged')download(disk.raw,'makerhub-rohdaten.txt',true)
}
function sameStand(){
 if(localStorage.getItem(localKey)!==disk.raw){
  disk.stale=true
  storageStatus()
 }
 return !disk.stale
}
function canWrite(repair=false){
 if(disk.issue==='unavailable'||!repair&&disk.issue){
  alert('Speichern fehlgeschlagen. Prüfe den Hinweis zum lokalen Speicher.')
  return false
 }
 if(!sameStand()){
  alert('Ein anderer Tab hat den Stand geändert. Eingaben sichern und neu laden.')
  return false
 }
 if(!disk.writer){
  alert('Speichern fehlgeschlagen. Schließe zuerst den anderen MakerHub-Tab und versuche es erneut.')
  return false
 }
 return true
}
function save(next=store){
 try{
  if(!canWrite())return false
  checkStore(next)
  const raw=JSON.stringify(next)
  if(raw!==disk.raw){
   // A failed backup or main write leaves the current main value untouched.
   if(disk.raw!==null)localStorage.setItem(backupKey,disk.raw)
   if(!sameStand()){
    alert('Speichern fehlgeschlagen. Ein anderer Tab hat den Stand geändert.')
    return false
   }
   localStorage.setItem(localKey,raw)
   if(disk.raw===null){
    // A first save has no previous state. Mirror it if space permits.
    try{localStorage.setItem(backupKey,raw)}catch{console.warn('Kein Platz für erste Sicherung')}
   }
   disk.raw=raw
  }
  store=next
  return true
 }catch(e){
  alert('Speichern fehlgeschlagen. Der bisherige Stand bleibt erhalten. Prüfe die Eingaben und den freien Browserspeicher.')
  return false
 }
}
function saveLearningState(change){return save({...store,...change})}
function restoreLocal(){
 if(!disk.recovered||!confirm('Beschädigten Stand durch die angezeigte Sicherung ersetzen?'))return
 try{
  if(!canWrite(true))return
  if(localStorage.getItem(backupKey)!==disk.backup)throw Error()
  localStorage.setItem(localKey,disk.backup)
  location.reload()
 }catch{alert('Wiederherstellung fehlgeschlagen. Prüfe den Speicher und lade die Seite neu.')}
}
function resetDemo(){
 if(!confirm('Alle lokalen Projekte, Beiträge, Änderungen und Sicherungen dieser Demo löschen? Heruntergeladene Dateien bleiben erhalten.'))return
 try{
  if(!canWrite(true))return
  for(const key of [backupKey,'workshop-recovery',localKey])localStorage.removeItem(key)
  location.reload()
 }catch{alert('Zurücksetzen fehlgeschlagen. Prüfe den lokalen Speicher.')}
}

// A single editor per origin keeps synchronous localStorage updates serial.
// A queued tab also verifies its initial bytes when it becomes the editor.
function requestWriter(){
 if(!navigator.locks)return
 const token=new AbortController()
 let release
 const held=new Promise(resolve=>{release=resolve})
 window.addEventListener('pagehide',()=>{
  disk.writer=false
  token.abort()
  release()
 },{once:true})
 const timer=setTimeout(()=>{if(!disk.writer){disk.waiting=true;storageStatus()}},200)
 navigator.locks.request(localKey,{signal:token.signal},async()=>{
  clearTimeout(timer)
  disk.waiting=false
  if(token.signal.aborted)return
  disk.writer=true
  if(disk.issue!=='unavailable')sameStand()
  storageStatus()
  await held
 }).catch(e=>{
  clearTimeout(timer)
  if(e.name!=='AbortError'){disk.issue='unavailable';storageStatus()}
 })
}
window.addEventListener('pageshow',e=>{if(e.persisted)requestWriter()})
window.addEventListener('storage',e=>{
 if(e.key!==localKey&&e.key!==null)return
 if(e.newValue===null){location.reload();return}
 sameStand()
})
store=loadLocal()
initCards()
initStudio()
requestWriter()
