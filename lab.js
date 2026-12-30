// Eine Frage pro Versuch. Dieselben Daten speisen Katalog, Vergleich und Druck.
const missions={
 D01:['Wie ändert das Füllmuster die geschätzte Masse?','Füllmuster','Dichte, Wände, Modell und Material','Vergleiche zwei Vorschauen. Notiere die Schätzung in g.'],
 D02:['Wie ändert die Fülldichte die geschätzte Masse?','Fülldichte','Muster, Wände, Modell und Material','Vergleiche zwei Vorschauen. Notiere die Dichte in % und die Schätzung in g.','fill'],
 D03:['Wo erscheinen unter dem Überhang Stützen?','Winkel des Überhangs','Ausrichtung, Profil und Stützregel','Markiere in zwei Vorschauen die Stellen mit Stützen.','support'],
 D04:['Wie viele Lagen ergeben dieselbe Höhe?','Schichthöhe','Modell und Material','Zähle die Lagen in zwei Vorschauen. Vergleiche die Gesamthöhe in mm.','steps'],
 D05:['Wie glänzen die beiden Kunststoffe?','Kunststoffsorte','Form, Farbe, Licht und Blickwinkel','Lies die Materialkürzel. Vergleiche den Glanz an derselben Stelle. Tausche die Plätze.','samples'],
 D06:['Wie viel Platz bleibt neben der Karte?','Schlitzbreite','Karte, Material und Schlitztiefe','Ziehe die Kartendicke von jeder Breite ab. Notiere das Spiel in mm oder „unklar“.','pass'],
 D07:['Wo fehlt ein Stück der Bahn?','Stelle der Lücke','Bahnverlauf und Bildgröße','Markiere in zwei Skizzen die Lücke. Trenne Beobachtung und mögliche Ursache.','gap'],
 H02:['Welche Einzelheiten erkennst du noch?','Motivgröße','Motiv, Holzart, Abstand und Licht','Vergleiche nur fertige, freigegebene Holzproben. Zeige das kleinste erkennbare Detail.'],
 T02:['Wie viele Stiche siehst du auf 2 cm?','Stichabstand','Stoff, Garn und Messstrecke','Lege ein Lineal an zwei fertige Nähte. Zähle ganze Stiche auf jeweils 2 cm.'],
 T01:['Wie breit wird der nasse Fleck?','Stoffart','Stoffgröße, Tropfengröße und Wartezeit','Gib je einen Tropfen auf zwei Stoffreste. Miss die breiteste Stelle nach 60 Sekunden in mm.'],
 A01:['Wo hörst du den Ton länger nach?','Raum','Geräusch, Abstand und Lautstärke','Raschle in zwei ruhigen Räumen kurz mit Papier. Höre auf den Nachhall. Keine Aufnahme.'],
 M01:['Wohin fällt der Schatten?','Lichtrichtung','Würfel, Lichtabstand und Blickpunkt','Zeichne den Schatten desselben Papierwürfels bei Licht von vorn und von der Seite.'],
 H01:['Wie verläuft die Maserung zur langen Kante?','Richtung der Holzfasern','Holzart, Größe und Licht','Zeichne die Linien auf zwei vorbereiteten glatten Holzstücken ab. Markiere die lange Kante.','grain'],
 E01:['Was zeigt die Lampe im Prüfkreis?','Material im virtuellen Spalt','Prüfkreis und Lampentyp','Vergleiche Papier und Kupfer nur im betreuten Schulsimulator. Zeichne beide Anzeigen. Kein echter Anschluss.']
}
function missionPicture(id){
 const blue='#145bc4'
 // Markiere die Vergleichsstelle, ohne Messwerte vorzugeben.
 const drawings={
  D01:['Gitter und Dreiecke im gleichen Rahmen.',`
   <path fill="#f3f6f7" d="M5 10H85V90H5ZM105 10H185V90H105Z"/>
   <path stroke="${blue}" d="M25 10V90M45 10V90M65 10V90M5 30H85M5 50H85M5 70H85M105 50H185M105 10L145 90L185 10M105 90L145 10L185 90"/>`],
  T01:['Miss quer über die breiteste Stelle des Flecks.',`
   <rect x="32" y="6" width="126" height="85" fill="#efdee6" stroke-dasharray="4 3"/>
   <ellipse cx="95" cy="48" rx="43" ry="29" fill="#9dd4fa"/>
   <path d="M52 48H138m-8 -7 8 7-8 7M60 41l-8 7 8 7"/>`],
  A01:['Zwischen Papier und Ohr bleibt der Abstand gleich.',`
   <path d="M10 26l31 -13 8 37-30 9Z" fill="#ffcf61"/>
   <path d="M16 31l12 6 13-15M64 24q12 11 0 23M75 15q21 21 0 42" stroke="${blue}" stroke-width="4"/>
   <path d="M133 27c3-35 60-19 39 15s-8 33-27 33q-11 0-11-12M144 32c0-20 23-15 17 2l-15 17M33 76v18m0-9H138m0-9v18"/>
   <path d="M39 80l-6 5 6 5M132 80l6 5-6 5"/>`],
  M01:['Derselbe Würfel mit Licht von links oder von vorn in der Draufsicht.',`
   <path d="M51 18h38v38H51ZM127 18h38v38h-38Z" fill="#ece3fb"/>
   <path d="M6 37H43m-9 -9 9 9-9 9M146 94V64m-9 9 9-9 9 9" stroke="${blue}" stroke-width="4"/>`],
  E01:['Vergleiche an der markierten Lücke im virtuellen Kreis.',`
   <path d="M72 26H24V50M24 64V82H159V71M159 39V26H118M7 50H41M14 64H34"/>
   <circle cx="159" cy="55" r="16"/><path d="M148 44l22 22m0 -22-22 22"/>
   <path d="M72 26H118" stroke-dasharray="5 4" stroke="${blue}"/>
   <rect x="66" y="9" width="58" height="34" rx="6" stroke="${blue}"/>`],
  H02:['Dasselbe Bergmotiv in zwei Größen auf vorbereiteten Proben.',`
   <path fill="#ffdb9c" d="M4 10H90V90H4ZM100 10H186V90H100Z"/>
   <path d="M12 72l23-31 13 12 13-26 20 45ZM126 61l11-15 7 6 7-13 10 22Z" fill="#ad6e44"/>`],
  T02:['Die Markierungen begrenzen eine Strecke von zwei Zentimetern auf der Naht.',`
   <rect x="5" y="14" width="180" height="45" fill="#f3dbe4"/>
   <path d="M11 35H180" stroke-dasharray="13 6" stroke-width="4"/>
   <path d="M30 7V78M144 7V78M30 68H144" stroke="${blue}"/>
   <text x="87" y="93" text-anchor="middle" fill="#192e43" stroke="none" font-size="21">2 cm</text>`]
 }
 if(!Object.hasOwn(drawings,id))return figureImage(setup(id).image)
 const [alt,body]=drawings[id]
 return `<svg role="img" aria-label="${alt}" viewBox="0 0 190 100"><g stroke="#192e43" stroke-width="2.5" stroke-linejoin="round" fill="none">${body}</g></svg>`
}
function setup(id){
 const [question,variable,fixed,task,image]=missions[id]
 return {question,variable,fixed,task,image}
}
function researchStart(id,title,area,slot=''){
 const {question,variable,fixed,task}=setup(id)
 const sample=store.grids?.[id]?.filled?.[slot]
 submission((sample?slot:id)+' · '+title,area,-1,{question,variable,settings:fixed,task,
  sample:sample?slot+' · '+sample:''})
}
const specimens=[
 ['D01','Füllmuster'],['D02','Fülldichte'],['D03','Stützen'],['D04','Schichten'],
 ['D05','Filamente'],['D06','Passung'],['D07','Fehlermuseum'],
 ['H02','Laser · fertige Muster'],['T02','Textil · Naht']
]
function specimenArea(id){
 return {D:'Digital',H:'Holz',T:'Textil'}[id[0]]
}
function wallState(id){
 const grid=store.grids?.[id]
 return grid?Object.keys(grid.filled).length+' lokal eingetragen':role==='Lehrkraft'?'Raster offen':''
}
// Versuche, die schon oben stehen, haben dort ihren Knopf zur Musterwand.
function lab(){
 const matches=([id])=>(work==='Alle'||specimenArea(id)===work)&&!boards.some(b=>b[1]===id)
 if(!specimens.some(matches))return '<p>Für diese Werkstatt gibt es noch keine Mustergruppe. Der Versuch funktioniert auch ohne Musterwand.</p>'
 return `<h2>Mehr Versuche an der Musterwand</h2><p>${role==='Lehrkraft'?'Gruppen für mögliche Proben und Vorschauen. Nur die Lehrkraft trägt vor Ort geprüfte Kennungen ein. Alle Angaben bleiben in der lokalen Demo.':'Such dir ein Muster aus. Was fällt dir auf?'}</p>
 <div class="grid">${specimens.map(([id,name],i)=>!matches([id])?'':`<button class="tile" data-click="board(${i})"><span class="num">${id}</span><strong>${name}</strong><p>${setup(id).question}</p>${wallState(id)}</button>`).join('')}</div>`
}
function updateGrid(id,size,filled,i){
 if(role!=='Lehrkraft')return
 if(saveLearningState({grids:{...store.grids,[id]:{size,filled}}})){
  render()
  board(i)
 }
}
function board(i){
 const [id,name]=specimens[i]
 const {variable,fixed,question,task}=setup(id)
 const grid=store.grids?.[id]
 show(`<h2>${id} · ${name}</h2><div class="missionTask">${missionPicture(id)}<p><b>${question}</b></p></div><p>Vermute zuerst, was sich ändert. Nutze nur freigegebene Beispiele mit Aufsicht. ${task}</p>
 <div class="trial"><p><b>Eine Änderung</b>${variable}</p><p><b>Gleich halten</b>${fixed}</p></div>
 <div class="row"><button data-click="missionPaper(${i})">Missionskarte</button><button class="primary" data-click="compareSample(${i},'')">Mission starten</button></div>
 <h3>Raster · lokale Demo</h3>
 <p id="gridMessage" role="status">${!grid?'Vor Ort ausmessen. Keine Belegung angenommen.':'Nur lokal eingetragene Kennungen. Wähle eine belegte Probe für den Vergleich.'}</p>
 ${role==='Lehrkraft'?`<form id="geometry"><div class="row">${['Zeilen','Spalten'].map((l,j)=>`<label>${l}<input required type="number" min="1" max="25" value="${grid?.size[j]||''}"></label>`).join('')}</div><button>Raster speichern</button></form>`:''}
 ${grid&&Object.keys(grid.filled).length?`<button data-click="labels(${i})">Etiketten drucken</button>`:''}
 ${grid?`<div class="wall" tabindex="0" role="region" aria-label="Musterplätze"><div style="display:grid;grid-template-columns:repeat(${grid.size[1]},minmax(116px,1fr))">${Array.from({length:grid.size[0]*grid.size[1]},(_,n)=>{
  const slot=id+'-'+(Math.floor(n/grid.size[1])+1)+'-'+(1+n%grid.size[1])
  return `<button data-click="slotMenu(${i},'${slot}')">${slot}<br>${grid.filled[slot]?'Belegt · '+esc(grid.filled[slot]):'Frei'}</button>`
 }).join('')}</div></div>`:''}`)
 if($('#geometry'))$('#geometry').onsubmit=e=>{
  e.preventDefault()
  const size=Array.from(e.target.querySelectorAll('input'),x=>Number(x.value))
  const filled=grid?.filled||{}
  if(Object.keys(filled).some(key=>key.split('-').slice(1).some((n,j)=>+n>size[j]))){$('#gridMessage').textContent='Belegte Plätze liegen außerhalb des Rasters. Das alte Raster bleibt erhalten.';return}
  updateGrid(id,size,filled,i)
 }
}
function slotMenu(i,key){
 const id=specimens[i][0],grid=store.grids[id],filled=grid.filled
 show(`<h2>${key}</h2><p>${esc(filled[key]||'Frei · Hier ist keine Probe eingetragen.')}</p>
 ${role==='Lehrkraft'?`<form id="slot"><label>Probenkennung · leer lassen zum Freigeben<input maxlength="60" value="${esc(filled[key])}"></label><button>Platz speichern</button></form>`:''}
 ${filled[key]?`<button data-click="compareSample(${i},'${key}')">Vergleich dokumentieren</button>`:''}
 <button data-click="board(${i})">Zur Mustergruppe</button>`)
 if($('#slot'))$('#slot').onsubmit=e=>{
  e.preventDefault()
  const sample=e.target.querySelector('input').value.trim(),next={...filled}
  if(sample)next[key]=sample
  else delete next[key]
  updateGrid(id,grid.size,next,i)
 }
}
function compareSample(i,key){
 const [id,name]=specimens[i]
 researchStart(id,name,specimenArea(id),key)
}
function photoField(photo='',label='Foto der Probe'){
 return `<label>${label} · JPG oder PNG, max. 5 MB<input type="file" accept="image/jpeg,image/png" data-change="attachPhoto(this)"></label>
 <div role="status" class="photoStatus"></div><img class="evidence" alt="${label}" ${photo&&safeImage(photo)?'src="'+esc(photo)+'"':'hidden'}><button type="button" data-click="clearPhoto(this)">Foto entfernen</button>`
}
function clearPhoto(el){
 const img=el.form.querySelector('.evidence')
 img.removeAttribute('src');img.hidden=true
 el.form.querySelector('[type=file]').value=''
 el.form.querySelector('.photoStatus').textContent=''
}
async function attachPhoto(el){
 const f=el.files[0],form=el.form,img=form.querySelector('.evidence'),msg=form.querySelector('.photoStatus')
 if(!f)return
 msg.textContent='Verarbeite Foto …'
 const controls=[...form.querySelectorAll('button')]
 controls.forEach(b=>b.disabled=true)
 el.disabled=true
 let bitmap
 const active=()=>form.isConnected&&form.closest('dialog[open]')
 try{
  if(!['image/png','image/jpeg'].includes(f.type)||f.size>5e6)throw Error()
  bitmap=await createImageBitmap(f)
  if(!active())return
  const ratio=Math.min(1,640/Math.max(bitmap.width,bitmap.height))
  const canvas=document.createElement('canvas')
  canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio))
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
  const photo=canvas.toDataURL('image/jpeg',.78)
  if(!safeImage(photo))throw Error()
  img.src=photo;img.hidden=false
  msg.textContent='Foto verkleinert · erst mit dem Eintrag gespeichert'
 }catch{if(!active())return;el.value='';msg.textContent='Foto nicht übernommen. JPG oder PNG bis 5 MB wählen.'}
 finally{bitmap?.close();controls.forEach(b=>b.disabled=false);el.disabled=false}
}
function report(s){
 return (s.sample?'<p>Probe · '+esc(s.sample)+'</p>':'')+
 reportFields(s).map(([k,label])=>s[k]?`<p><b>${label}</b><br>${esc(s[k])}</p>`:'').join('')+
 (s.photo&&safeImage(s.photo)?`<img class="evidence" src="${esc(s.photo)}" alt="Probenfoto">`:'')
}
