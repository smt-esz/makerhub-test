const pages=['Start','Academy','Explore','Library','Lab','Projects','LEAF','Mein Bereich','Namenswerkstatt','Fuehrerschein']
function rememberSearch(){
 history.replaceState({reading:{role,work,query,filter}},'',location.href)
}
function navigate(target,restore=false){
 page=target
 const state=restore&&page==='Library'&&history.state?.reading
 const reuse=state&&state.role===role&&state.work===work
 query=reuse?state.query:''
 filter=reuse?state.filter:'Alle'
 const route='#/'+work+'/'+encodeURIComponent(page)+(page==='Guide'?'/'+guide.id:page==='Fuehrerschein'?passRoute():'')
 if(!restore && location.hash!==route) history.pushState(null,'',route)
 $('#modal').close()
 dropLookup()
 $('#nav').classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
 render()
 $('#main').focus({preventScroll:true})
 scrollTo(0,0)
}
function recoverRoute(message){
 history.replaceState(null,'','#/'+work+'/Start')
 navigate('Start',true)
 if(message)$('#main').insertAdjacentHTML('afterbegin',`<p role="status" class="notice">${esc(message)}</p>`)
}
function restoreRoute(){
 const parts=location.hash.split('/')
 const [prefix,area,path,id,stepId,layer]=parts
 const hub=incoming(area,path)
 const known=W.some(w=>w[0]===area)
 work=hub?.work||(known?area:'Alle')
 guide=null
 step=0
 side=''
 if(!location.hash)return recoverRoute()
 const invalid=()=>recoverRoute('Dieses Ziel ist nicht verfügbar. Wähle einen Einstieg auf der Seite „Start“.')
 if(prefix!=='#'||(!known&&!hub)||parts.length>6)return invalid()
 let target
 try{target=hub?.page||decodeURIComponent(path)}catch{return invalid()}
 if(target==='Guide'){
  guide=guides.find(g=>g.id===id)
  if(!guide)return invalid()
  step=resume(guide)
  if(stepId===undefined)side=begun(guide)?'':'start'
  else if(stepId==='start')side='start'
  else if(stepId==='schluss'){side='schluss';step=guide.steps.length-1}
  else{
   step=guide.steps.findIndex(s=>s.id===stepId)
   if(step<0)return invalid()
  }
  if(layer!==undefined&&(id!=='key'||!holeLayers.some(l=>l.id===layer)))return invalid()
  // Ältere Links konnten das richtige Heft mit einer fremden Werkstatt kombinieren.
  if(work!=='Alle'&&work!==guide.work)work=guide.work
  const route='#/'+work+'/Guide/'+id+(stepId?'/'+stepId:'')+(layer?'/'+layer:'')
  if(route!==location.hash)history.replaceState(null,'',route)
 }else if(target==='Fuehrerschein'){
  if(parts.length>5||!readPassRoute(id,stepId))return invalid()
 }else if(['LEAF','Mein Bereich'].includes(target)&&id&&parts.length===4){
  const i=store.projects.findIndex(p=>p.id===id)
  if(i>=0&&!inWorkshop(store.projects[i])){
   work=store.projects[i].work
   history.replaceState(null,'',projectLink(store.projects[i]))
   target='LEAF'
  }
  navigate(target,true)
  if(i>=0)editProject(i)
  else $('#feedback').textContent='Projekt in diesem Browser nicht verfügbar.'
  return
 }else if(target==='Library'&&parts.length===4&&answers.some(a=>a.id===id)){
  // Fester Link auf eine kurze Antwort. Beim Schließen bleibt „Nachschlagen“ stehen.
  history.replaceState(history.state,'','#/'+work+'/Library')
  navigate(target,true)
  return openAnswer(id)
 }else if(parts.length!==3||!(pages.includes(target)||target==='Maker Studio'&&role==='Lehrkraft'))return invalid()
 navigate(target,true)
}
$('#modal').addEventListener('close',()=>{
 if($('#modal').open||currentSection()!=='LEAF'||!$('#modal').querySelector('#logForm,#projectForm'))return
 if(location.hash.split('/').length===4)history.replaceState(null,'','#/'+work+'/LEAF')
})
window.onhashchange=restoreRoute
$('#menu').onclick=()=>{
 const open=$('#nav').classList.toggle('open')
 $('#menu').setAttribute('aria-expanded',open)
 if(open) $('#nav button').focus()
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('#modal').open&&$('#nav').classList.contains('open')){
  $('#menu').click()
  $('#menu').focus()
 }
})
restoreRoute()
if(history.state?.lookup)drawLookup()
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 // Lädt die Seite genau beim Einrichten neu, ist der Speicher bereit, betreut sie aber nicht. Dann meldet sie sich nach.
 navigator.serviceWorker.ready.then(r=>navigator.serviceWorker.controller||r.active.postMessage('claim'))
 navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Offlinebetrieb nicht verfügbar'))
}
