const W=[['Alle','Alle Werkstätten','▦','#ffc000'],['Digital','Digitale Fertigung','▧','#4489b8'],['Elektro','Elektrowerkstatt','ϟ','#d3a12d'],['Textil','Textilwerkstatt','✂','#be718d'],['Holz','Holzwerkstatt','▤','#a17b50'],['Audio','Tonstudio','♫','#408e85'],['Medien','Medienstudio','▷','#8c73b4']];
const guides=[{id:'key',title:'Dein Schlüsselanhänger',work:'Digital',level:1,steps:['Entwirf eine Form auf Papier.','Platziere einen Quader in Tinkercad.','Stelle die Maße auf 50 × 20 × 4 mm ein.','Ergänze ein durchgehendes Loch mit einem Loch-Zylinder.','Gruppiere die Formen und exportiere dein Modell.','Prüfe den Druck in Bambu Studio und hole die Freigabe ein.']},{id:'bag',title:'Dein eigener Stoffbeutel',work:'Textil',level:1,steps:['Skizziere dein Motiv.','Erstelle eine Vektorgrafik.','Wähle mit der Aufsicht eine geeignete Transferfolie.','Bereite den Schnitt vor und lass ihn prüfen.','Entgittere das Motiv und presse es nach Einweisung mit Aufsicht auf.','Fotografiere dein Ergebnis.']},{id:'bridge',title:'Die leichteste stabile Brücke',work:'Holz',level:3,steps:['Definiere Spannweite und Prüflast mit der Aufsicht.','Skizziere zwei Varianten.','Wähle freigegebene Materialien.','Baue einen Prototyp nach Einweisung.','Teste sicher und dokumentiere das Ergebnis.']},{id:'audio',title:'Dein erster Podcast',work:'Audio',level:1,steps:['Wähle ein Thema.','Schreibe einen kurzen Ablauf.','Nimm nach Einweisung auf.','Schneide und exportiere deine Aufnahme.']},{id:'video',title:'Eine Geschichte in 30 Sekunden',work:'Medien',level:2,steps:['Plane drei Einstellungen.','Kläre Einwilligungen und Bildrechte.','Filme deine Szenen.','Schneide und exportiere den Film.']},{id:'light',title:'Entdecke einen Stromkreis',work:'Elektro',level:1,steps:['Zeichne einen einfachen Stromkreis.','Wähle mit der Aufsicht geeignete Niedervolt-Bauteile.','Baue nach Einweisung auf.','Teste und dokumentiere.']}];
const seed={brand:portal.name,cards:[],projects:[],submissions:[],passes:{},names:['machbar.','machwerk.','freiraum.'],votes:{},academy:{}};let store;let page='Start',work='Alle',role='Maker',query='',filter='Alle',step=0,guide=null;const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function go(p){navigate(p)}
function setwork(w){work=w;go('Start')}
function tile(t,d,i,p){return `<button class="tile" data-click="go('${p}')"><span class="num">${i}</span><strong>${t}</strong><p>${d}</p></button>`}
function heading(k,t,d=''){return `<div class="eyebrow">${k}</div><h1>${esc(t)}</h1><p class="muted">${d}</p>`}
function render(){ $('#brand').textContent=store.brand; $('#nav').innerHTML=navigation();$('#main').dataset.view=page;let html='';const w=W.find(x=>x[0]===work);const button=$('#workplace')
 button.innerHTML=icon(work)+'<span>'+w[1]+'</span>'
 button.setAttribute('aria-label',w[1]+' · Werkstatt wechseln')
 document.title=(names[currentSection()]||page)+' · '+w[1]+' · '+store.brand
 if(page==='Start'){html=home(w)}
 else if(page==='Explore'){html=discover()}
else if(page==='Library'){html=libraryPage()}
else if(page==='Academy'){html=work==='Alle'||work==='Digital'?academy():studyWorkshop()}
else if(page==='Fuehrerschein'){html=passPage()}
else if(page==='Projects'){html=projectsPage()}
else if(page==='Guide'){html=guideHTML()}
else if(page==='Lab'){html=heading(names.Lab,'Was verändert sich?','Verändere eine Sache und schau genau hin.')+layerInvitation()+openNotes()+'<h2>Versuche</h2><p>Such dir eine Frage aus. Besprich deinen Plan zuerst mit der Aufsicht.</p>'+workshopTrials()+lab()+`<p>Lieber knobeln? <button data-click="showTask('challenges')">Challenges unter „${names.Projects}“ →</button></p>`}
else if(page==='LEAF'||page==='Mein Bereich'){html=heading(names.LEAF,'Meine Projekte','Halte eine Idee fest oder arbeite an einem Projekt weiter.')+`${projectList()}`}
else if(page==='Namenswerkstatt'){html=naming()}
else if(page==='Maker Studio'&&role==='Lehrkraft'){html=heading('Lehrkraft / '+names['Maker Studio'],'Inhalte und Freigaben','Entwürfe, Revisionen und Freigaben bleiben in diesem Browser.')+`<div class="row"><button class="primary" data-click="editCard()">+ Quick Card</button><button data-click="exportData()">JSON exportieren</button><button data-click="brandEdit()">Branding ändern</button></div>${requestForms()}<h2>Beiträge prüfen</h2>${inbox()}${desk()}${stepLibrary()}${printMenu()}<details class="panel" id="allNotes"><summary>Alle Beiträge · ${store.submissions.length}</summary>${mySubmissions()}</details><h2>Wissenskarten</h2><p>${editorialStatus()}</p>${store.cards.map((c,i)=>!canReadCard(c)?'':`<div class="listitem"><div class="spacer"><strong>${esc(c.title)}</strong><span class="muted">${esc(c.id)} · R${c.revision||1} · ${esc(c.status)} ${canonical.has(c.id)?"· "+cardVersion(c):""}</span></div><button data-click="openCard(${i})">Lesen</button><button data-click="editCard(${i})">Bearbeiten</button></div>`).join('')}<h2>Maker Pass (Demo)</h2>${passOverview()}<div class="panel">${['Makerspace Basics','Laser','Nähmaschine','Löten','Holzwerkstatt','Audio','Medien'].map(t=>`<label class="row"><span class="spacer">${t}</span><select style="width:auto" data-change="savePass('${t}',this.value)"><option ${!store.passes[t]?'selected':''}>Noch nicht bestätigt</option><option ${store.passes[t]==='In Ausbildung'?'selected':''}>In Ausbildung</option><option ${store.passes[t]==='Kompetenz bestätigt'?'selected':''}>Kompetenz bestätigt</option></select></label>`).join('')}</div>`}
 $('#main').innerHTML=html+'<div class="foot">'+linkedApps()+'MakerHub · ESZ Bad Düben &nbsp; / &nbsp; LOKALE DEMODATEN &nbsp; / &nbsp; Maker und Lehrkraft lassen sich frei umschalten, das ist kein Passwortschutz.'+(role==='Lehrkraft'?' <button data-click="resetDemo()">Demo zurücksetzen</button>':'')+'</div>';storageStatus();steadyPage();if(page==='Library')$('#search').oninput=e=>{query=e.target.value;rememberSearch();showResults()};}
// Nur Kacheln, die hier wirklich etwas öffnen. Programme am PC stehen als Hinweis darunter.
const workTools={Digital:['Tinkercad','MakerWorld'],Elektro:['Virtueller Schalter','Projektdateien'],Textil:['Projektdateien'],Holz:['Projektdateien'],Audio:['Projektdateien'],Medien:['Projektdateien'],Alle:['Tinkercad','MakerWorld','Projektdateien']}
const deskPrograms={Digital:['Bambu Studio','xTool Studio','FreeCAD','Inkscape'],Textil:['Inkscape'],Holz:['Inkscape','FreeCAD'],Audio:['Audacity'],Medien:['GIMP','Videoschnitt']}
function tools(){
 return `<div class="grid">${[...workTools[work],...programsHere()].map(programTile).join('')}</div>${deskHelp()}`
}
// Links die Anleitung, rechts das Programm. So liegt beides auf einem Bildschirm.
const besidePicture=`<svg class="besideView" viewBox="0 0 320 150" role="img" aria-label="Ein Bildschirm. Links steht der MakerHub, rechts das Programm.">
 <rect x="4" y="4" width="312" height="142" rx="8" fill="#17212d"/><rect x="12" y="12" width="146" height="126" rx="3" fill="#fff"/><rect x="162" y="12" width="146" height="126" rx="3" fill="#eaf2fc"/>
 <rect x="22" y="38" width="126" height="54" rx="3" fill="#ffcf61"/><path d="M22 104h126M22 114h90" stroke="#718397" stroke-width="4"/><rect x="112" y="122" width="36" height="11" rx="3" fill="#ffc000"/>
 <path d="M196 98l39-19 39 19-39 19Z" fill="#fff" stroke="#718397" stroke-width="2"/><path d="M212 86l23-12 23 12v12l-23 12-23-12Z" fill="#4489b8"/><path d="M212 86l23 12 23-12-23-12Z" fill="#8fc0e2"/>
 <text x="22" y="29" font-size="13" font-weight="700" fill="#17212d">MakerHub</text><text x="172" y="29" font-size="13" font-weight="700" fill="#17212d">Programm</text></svg>`
// Jedes Programm hat einen eigenen festen Link. Die Schul-IT trägt ihn einmal am PC ein,
// siehe konzept/PROGRAMMSTART.md. Der Link übergibt weder Pfad noch Datei noch Befehl.
const programLinks={'Bambu Studio':'makerhub-bambu-studio:','xTool Studio':'makerhub-xtool-studio:',FreeCAD:'makerhub-freecad:',Inkscape:'makerhub-inkscape:',Audacity:'makerhub-audacity:',GIMP:'makerhub-gimp:'}
const programsHere=()=>(deskPrograms[work]||[]).filter(t=>programLinks[t])
// Nur in diesen Schritten arbeitet das Kind im Programm. Sonst gibt es im Heft keinen Programmknopf.
// Die Zuordnung hängt an der Schrittkennung und gilt so auch in eigenen Bauplänen.
const stepPrograms={
 'tag-2':'Tinkercad','tag-3':'Tinkercad','tag-4':'Tinkercad','tag-5':'Tinkercad','tag-6':'Bambu Studio','tag-7':'Tinkercad','tag-8':'Bambu Studio',
 'holder-3':'Tinkercad','holder-4':'Tinkercad','holder-5':'Tinkercad','holder-6':'Tinkercad',
 'vinyl-5':'Inkscape','woodsign-5':'Inkscape','audio-3':'Audacity','audio-4':'Audacity',
 'greenscreen-5':'Fotobox','greenscreen-6':'Fotobox'
}
// Nur Edge und Chrome unter Windows. Andere Browser zeigen bei unbekannten Links eine Fehlerseite.
function onWorkshopPC(){return navigator.userAgentData?.platform==='Windows'}
function besideSteps(name){
 const start=name?`Geht kein Fenster auf? Drück die Windows-Taste, tipp „${name}“ und klick auf das Programm.`:'Klick oben auf dein Programm. Geht kein Fenster auf, drück die Windows-Taste und tipp den Namen ein.'
 return `<div class="beside">${besidePicture}<ol><li>${start}</li><li>Halt die Windows-Taste und drück den Pfeil nach rechts. Das Programm rückt auf die rechte Hälfte.</li><li>Klick links auf den MakerHub. Jetzt siehst du beides.</li></ol></div>`
}
function deskHelp(){
 const list=deskPrograms[work]
 return list?`<section class="panel deskHelp"><h3>Anleitung links, Programm rechts</h3>${besideSteps()}
 <p>Findest du es nicht, hol die Aufsicht dazu. Am iPad laufen diese Programme nicht.</p>${role==='Lehrkraft'?'<p class="notice">Damit der Klick ein Programm öffnet, trägt die Schul-IT den Programmstart einmal am PC ein.</p>':''}</section>`:''
}
function startProgram(t){
 const here=onWorkshopPC()
 show(`<h2>${esc(t)}</h2>${here?`<p role="status">Der MakerHub ruft ${esc(t)} auf. Das kann ein paar Sekunden dauern.</p>${besideSteps(esc(t))}<p><b>Drucken, Lasern und Schneiden startet nur die Aufsicht.</b></p>`:`<p>Dieses Programm läuft nur am Werkstatt-PC. Mach hier mit dem Heft weiter oder frag die Aufsicht nach einem freien Platz.</p>`}`)
 if(here)callProgram(programLinks[t])
}
function callProgram(link){location.href=link}
function programTile(t){
 const web=webTools[t],own=programLinks[t]
 return `<button class="tile tool" data-click="launch('${t}')"><span class="big" aria-hidden="true">${icon(t==='Projektdateien'?'Files':web?'Web':'Desktop')}</span><strong>${t}</strong><small>${web?'Eigenes Fenster · Internet':own?'Am Werkstatt-PC':t==='Projektdateien'?'Mein Projekt · lokal':'Modell im Heft'}</small></button>`
}
const webTools={Tinkercad:'https://www.tinkercad.com/',MakerWorld:'https://makerworld.com/'}
// Am PC in ein eigenes Fenster auf der rechten Hälfte, damit die Anleitung sichtbar bleibt.
function openWeb(url){
 const half=Math.floor(screen.availWidth/2),beside=half>=600&&matchMedia('(pointer:fine)').matches
 window.open(url,'_blank','noopener'+(beside?`,popup,left=${half},top=0,width=${half},height=${screen.availHeight}`:''))
}
function launch(t){if(t==='Virtueller Schalter'){location.hash='#/Elektro/Guide/light/'+guides.find(g=>g.id==='light').steps.at(-1).id;return}if(t==='Fotobox')location.href='fotobox/index.html';else if(webTools[t])openWeb(webTools[t]);else if(t==='Projektdateien')go('Mein Bereich');else if(programLinks[t])startProgram(t)}
function editorialStatus(){
 return canonical.size?canonical.size+' Fachentwürfe gesperrt · Quellen und offene Fragen stehen auf jeder Karte.':'Fachentwürfe nicht geladen. Verbinde dich mit der lokalen Demo und lade die Seite neu.'
}
function readableCards(){
 const rows=store.cards.map((c,i)=>({c,i})).filter(({c})=>canReadCard(c)&&inWorkshop(c)&&(filter==='Alle'||c.type===filter))
 const hits=rows.filter(({c})=>matchesReading(c)),terms=searchTerms()
 return (hits.length||!terms.length?hits:rows.filter(({c})=>terms.every(t=>words(c.title+' '+(lesson(c)?.[1]||'')+' '+(cardWords[c.id]||'')).some(w=>wordHit(t,w)>=.7||near(t,w)))))
  .sort((a,b)=>readingRank(b.c)-readingRank(a.c))
}
function cardResults(rows){
 if(!rows.length)return ''
 return `<h2>${rows.length===1?'Eine Karte':rows.length+' Karten'}</h2><div class="grid lookup">${rows.map(({c,i})=>{
  const [kind,term]=canonical.has(c.id)?readingRoutes[c.id]:[c.type,c.work]
  return `<button class="tile work" data-kind="${esc(kind)}" data-click="openCard(${i})">
   <span class="num">${esc(kind)} · ${esc(term)}</span>
   ${preview(c)||'<strong>'+esc(c.title)+'</strong>'}
   <small>${esc(c.id)} · ${esc(c.type)} · ${esc(cardVersion(c))} · ${Model.restricted(c)?'Gesperrt':c.status==='published'?'Freigegeben':'Entwurf'}</small></button>`
 }).join('')}</div>`
}
function show(html){clearPageSize();let d=$('#modal'),alreadyOpen=d.open;d.innerHTML=`<div class="dialogBar noprint"><button data-click="closeDialog()" aria-label="Schließen">✕</button></div>${html}`
 if(d.querySelector('h1,h2'))d.setAttribute('aria-label',d.querySelector('h1,h2').textContent)
 else d.removeAttribute('aria-label')
 if(!alreadyOpen)d.showModal()
 else d.querySelector('.dialogBar button').focus({preventScroll:true})
 d.scrollTop=0}
function openCard(i){
 const saved=store.cards[i]
 if(!canReadCard(saved))return
 const base=canonical.get(saved.id),c=base||saved
 const article=base&&cardsV2[c.id]?readingPage(c,cardsV2[c.id]):`<article class="printcard">
 <div class="label">${esc(c.work)} / ${esc(c.type)} / ${esc(c.id)} · ${esc(cardVersion(c))}</div>
 <h1>${esc(c.title)}</h1>
 ${c.status==='published'?'':`<div class="notice"><b>Entwurf · keine Freigabe · nur mit Aufsicht</b><p>${esc(c.review||'Fachprüfung ausstehend')}</p></div>`}
 ${chapter(c)}<p>${esc(c.body)}</p><strong>Selbstcheck</strong><p>${esc(c.check)}</p>
 <small>${esc(c.source)} · ${esc(c.topic)} ${c.sample?"· Muster "+esc(c.sample):""}${base?' · Kurzfassung ungeprüft':''}</small></article>`
 show(article+`<div class="noprint"><button data-click="print()">${base?'Redaktion · ':''}A5 quer drucken / PDF</button></div>`+
  originalPanel(base)+(base?teacherPanel(saved)+evidencePanel(c):'')+cardView(c)+(base?nextReadings(c):''))
 if(base&&$('#modal .followReading')){
  $('#modal .cardActions')?.insertAdjacentHTML('beforeend',`<button data-click="focusOn('.followReading button')">Passende Karten ↓</button>`)
 }
 $('#modal').scrollTop=0
}
function editCard(i){if(role!=="Lehrkraft"||i!==undefined&&!canReadCard(store.cards[i]))return;let c=store.cards[i]||{id:'CARD-'+Date.now(),title:'',body:'',check:'',work:'Digital',type:'Wissen',status:'draft',source:'Eigener Entwurf'};show(`<h2>Quick Card bearbeiten</h2>${Model.restricted(c)?'<p class="notice">Die lokale Fassung bleibt gesperrt. Sie ändert weder Original noch Redaktionsdruck.</p>':""}<form id="cardForm"><label>Titel<input required name="title" value="${esc(c.title)}"></label><div class="formgrid"><label>Werkstatt<select name="work">${W.slice(1).map(w=>`<option value="${w[0]}" ${c.work===w[0]?'selected':''}>${w[1]}</option>`).join('')}</select></label><label>Typ<select name="type">${['Wissen','Mission','Anleitung','Hilfe'].map(t=>`<option ${c.type===t?'selected':''}>${t}</option>`).join('')}</select></label></div><label>Inhalt<textarea required name="body">${esc(c.body)}</textarea></label><label>Selbstcheck<input name="check" value="${esc(c.check)}"></label><label>Quelle<input name="source" value="${esc(c.source)}"></label><label>Status<select name="status"><option value="draft" ${c.status==='draft'?'selected':''}>Entwurf</option><option ${Model.restricted(c)?"disabled":""} value="published" ${c.status==='published'?'selected':''}>Veröffentlicht (Demo)</option></select></label><button class="primary">Speichern</button></form>`);$('#cardForm').onsubmit=e=>{e.preventDefault();if(role!=='Lehrkraft')return;let v={...c,revision:(c.revision||0)+1,...Object.fromEntries(new FormData(e.target))};if(Model.restricted(c)){v.status="draft";v.editedOn=today()};try{v=Model.migrate(v)}catch{alert('Bitte Titel und Inhalt vollständig ausfüllen.');return}const cards=store.cards.slice(),history=store.history.slice();if(i===undefined)cards.push(v);else {history.push(historyEntry('Karte',c));cards[i]=v}if(!saveLearningState({cards,history}))return;$('#modal').close();render()}}
function brandEdit(){if(role!=="Lehrkraft")return;show(`<h2>Vorläufiger Name</h2><form id="brandForm"><label>Anzeige<input name="brand" required maxlength="60" value="${esc(store.brand)}"></label><button class="primary">Speichern</button></form>`);$('#brandForm').onsubmit=e=>{e.preventDefault();if(!saveLearningState({brand:new FormData(e.target).get('brand')}))return;$('#modal').close();render()}}
function download(o,name,raw=false){let url=URL.createObjectURL(new Blob([raw?o:JSON.stringify(o,null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function exportData(){if(role!=='Lehrkraft')return;download(store,'makerhub-demo-backup.json')}
function downloadProject(i){download(store.projects[i],'leaf-projekt.json')}$('#role').onchange=e=>{role=e.target.value==='Lehrkraft'?'Lehrkraft':'Maker';$('#modal').close();$('#modal').replaceChildren();go('Start')};
function savePass(id,value){if(!saveLearningState({passes:{...store.passes,[id]:value}}))render()}
