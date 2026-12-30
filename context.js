// Configuration supplied with the build. Never accept a destination from the URL.
const portal={
 name:'MakerHub',signal:'#FFC000',
 workshops:{all:'Alle',digital:'Digital',electronics:'Elektro',wood:'Holz',textiles:'Textil',media:'Medien',audio:'Audio'},
 routes:{start:'Start',academy:'Academy',explore:'Explore',library:'Library',projects:'Projects',lab:'Lab',leaf:'LEAF'},
 links:{'Learning Hub':null,'Lernlog':null}
}
function linkedApps(){
 return Object.entries(portal.links).map(([label,url])=>{
  try{
   const u=new URL(url)
   if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)return ''
   return `<a class="portal" rel="noopener noreferrer" target="_blank" href="${esc(u.href)}">${esc(label)} ↗</a>`
  }catch{return ''}
 }).join('')
}
function incoming(area,route){
 if(!Object.hasOwn(portal.workshops,area)||!Object.hasOwn(portal.routes,route))return null
 return {work:portal.workshops[area],page:portal.routes[route]}
}
// Feste Liste für den Learning Hub: jede Werkstatt mit jedem Bereich, sonst nichts.
// Als Datei zum Abgleich in konzept/EINSTIEGE.json, geprüft in systemgrenzen_test.py.
function entries(){
 return Object.keys(portal.workshops).flatMap(area=>Object.keys(portal.routes).map(route=>'#/'+area+'/'+route))
}
function inWorkshop(p){
 return work==='Alle'||p.work===work||p.tags?.includes(work)
}
function projectLink(p){
 return '#/'+(inWorkshop(p)?work:'Alle')+'/LEAF/'+encodeURIComponent(p.id)
}
document.documentElement.style.setProperty('--yellow',portal.signal)
document.documentElement.style.setProperty('--signal',portal.signal)
