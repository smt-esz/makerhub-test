const stages=['Ideenspeicher','Planung','Aktiv','Rückblick']
function safeImage(v){
 return v===undefined||v===''||typeof v==='string'&&v.length<1000000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(v)
}
// Drei Zustände, abgeleitet aus den vorhandenen Feldern. Ältere Projekte und Dateien passen ohne Umbau hinein.
function stateOf(p){return p.archived?'done':p.stage===stages[0]?'planned':'running'}
// Ein Heft gehört zum offenen Projekt, sonst zum zuletzt fertigen. Früher Archiviertes zählt nicht als fertiges Heft.
function findBook(list,id){
 return list.findLast(p=>p.guideId===id&&!p.archived)||list.findLast(p=>p.guideId===id&&p.archived&&p.stage===stages[3])
}
function bookState(id){
 const p=findBook(store.projects,id)
 return p?stateOf(p):Number.isInteger(store.positions?.[id])?'running':''
}
function openBook(list,id,stage=stages[2]){
 const g=guides.find(g=>g.id===id)
 const p=readProject({title:g.title.slice(0,120),idea:g.goal||g.title,work:g.work,guideId:id,start:today(),end:'',team:'',
  stage,progress:0,archived:false,logs:[]})
 list.push(p)
 return p
}
function without(id){
 const {[id]:_,...others}=store.positions||{}
 return others
}
// Eigene Vorhaben für „Start“. Angefangene Hefte stehen dort schon mit ihrem Schritt.
function recent(){
 const active=p=>stateOf(p)==='running'&&inWorkshop(p)&&!(p.guideId&&Number.isInteger(store.positions?.[p.guideId]))
 const i=store.projects.findIndex(p=>active(p)&&p.id===store.last)
 return i<0?store.projects.findLastIndex(active):i
}
function noteCount(p){
 const n=p?p.logs.length:0
 return n?n+(n===1?' Notiz':' Notizen'):''
}
function doneLine(p){return p.stage===stages[3]&&p.end?`Fertig seit ${leafDate(p.end)}`:'Früher abgelegt'}
function projectRow({g,p,i}){
 const state=p?stateOf(p):'running'
 const n=g?resume(g):0,step=g?.steps[n],begunHere=g&&Number.isInteger(store.positions?.[g.id])
 const picture=g?state==='running'?illustration(step):coverPicture(g):icon(p.work==='Alle'?'LEAF':p.work)
 const facts=[state==='done'?doneLine(p):'',g?state==='planned'?`Heft · ${g.steps.length} Schritte${begunHere&&n?' · du warst bei Schritt '+(n+1):''}`:'':state==='planned'?'Eigene Idee':'',
  (work==='Alle'||p?.tags?.length)&&(p?.work!=='Alle'||p.tags?.length)?(p?projectAreas(p):esc(workshopName(g.work))):'',noteCount(p)].filter(Boolean)
 const next=state==='running'&&g?`Schritt ${n+1} von ${g.steps.length} · Als Nächstes: ${esc(step.title)}`:state!=='done'&&p?.next&&!g?`Als Nächstes: ${esc(p.next)}`:''
 const quote=state==='done'?p.reflection||p.logs.at(-1)?.text:state==='running'&&p?.logs.at(-1)?.text
 const look=p?`editProject(${i})`:`openNotes('${g.id}')`
 return `<section class="panel journal is-${state}"><div class="journalPicture" aria-hidden="true">${picture}</div>
 <div class="journalText"><h3>${state==='done'&&p.stage===stages[3]?'<span class="doneMark">✓</span> ':''}${esc(p?.title||g.title)}</h3>
 ${state==='running'&&g?`<div class="journalBar"><i style="width:${100*n/g.steps.length}%"></i></div>`:''}
 ${next?`<p>${next}</p>`:''}${facts.length?`<small>${facts.join(' · ')}</small>`:''}
 ${quote?`<blockquote>${esc(quote)}</blockquote>`:''}</div>
 <div class="row">${state==='running'?g?`<button data-click="${look}">Notizen</button><button class="primary" data-click="openGuide('${g.id}')">Weiter →</button>`:
  `<button class="primary" data-click="${look}">Weiterarbeiten →</button>`:
  `<button data-click="${look}">Ansehen</button>${state==='planned'?`<button data-click="startProject(${i})">Anfangen</button>`:g?`<button data-click="again('${g.id}')">Nochmal machen</button>`:''}`}</div></section>`
}
function projectList(){
 const rows=store.projects.map((p,i)=>({p,i,g:guides.find(g=>g.id===p.guideId)})).filter(({p})=>inWorkshop(p))
 const loose=Object.keys(store.positions||{}).map(id=>guides.find(g=>g.id===id))
  .filter(g=>g&&!findBook(store.projects,g.id)&&(work==='Alle'||g.work===work)).map(g=>({g}))
 const of=state=>rows.filter(({p})=>stateOf(p)===state).reverse()
 // Das zuletzt benutzte Heft steht oben, danach eigene Vorhaben.
 const order=Object.keys(store.positions||{}),running=[...loose,...of('running')]
  .sort((a,b)=>order.indexOf(b.g?.id)-order.indexOf(a.g?.id))
 const part=(title,list,empty,after='')=>`<section class="projectPart"><h2>${title}${list.length?` <span>${list.length}</span>`:''}</h2>${list.map(projectRow).join('')||empty}${after}</section>`
 return part('Läuft gerade',running,`<div class="emptyJournal"><p>Fang ein Heft an. Dann steht es hier mit deinem Schritt.</p><button data-click="go('Projects')">Hefte ansehen</button></div>`)+
 part('Nehme ich mir vor',of('planned'),'<p class="muted">Tippe auf der Titelseite von einem Heft auf „Nehme ich mir vor“ oder schreib eine eigene Idee auf.</p>','<button data-click="newProject()">+ Eigene Idee</button>')+
 part('Fertig',of('done'),'<p class="muted">Was du abhakst, bleibt hier stehen.</p>')+`
 <div class="row projectMore"><button data-click="openLookup('','${work}')">Nachschlagen</button>
 ${work==='Alle'?'':'<a class="toHub" href="#/Alle/LEAF">Projekte aus allen Werkstätten →</a>'}</div>
 <h2>Sichern und übertragen</h2><p class="muted">Alles liegt nur in diesem Browser. Verwende erfundene Daten.</p>
 <div class="row"><button data-click="exportProjects()">Alle Projekte exportieren</button>
 <button data-click="pickFile()">Projekte importieren</button>
 <input hidden id="upload" type="file" accept=".json" data-change="importProjects(this)"></div>
 <p role="status" id="feedback">Import fügt Kopien hinzu.</p>`
}
function persist(projects,last=store.last){
 return saveLearningState({projects,last})
}
function changeProject(i,change,positions=store.positions){
 const list=structuredClone(store.projects)
 change(list[i])
 return saveLearningState({projects:list,last:list[i].id,...positions&&{positions}})
}
function startProject(i){
 const {guideId}=store.projects[i]
 const positions=guideId?{...without(guideId),[guideId]:store.positions?.[guideId]??0}:store.positions
 if(!changeProject(i,p=>{p.stage=stages[2]},positions))return
 if(guideId)openGuide(guideId)
 else{render();editProject(i)}
}
function laterProject(i){
 if(changeProject(i,p=>{p.stage=stages[0]}))showProjects('Steht jetzt bei „Nehme ich mir vor“.')
}
function closeProject(p,text){
 p.archived=true
 p.stage=stages[3]
 p.end=today()
 if(p.start>p.end)p.start=p.end
 p.reflection=text
}
function finishProject(form,i){
 if(changeProject(i,p=>closeProject(p,form.elements.note.value.trim())))showProjects(`„${store.projects[i].title}“ ist fertig.`,'done')
}
function reopenProject(i){
 if(changeProject(i,p=>{p.archived=false;p.stage=stages[2];p.end=''}))showProjects('Steht wieder bei „Läuft gerade“.')
}
function removeProject(i){
 const p=store.projects[i]
 if(!confirm(`„${p.title}“ entfernen?${p.logs.length||p.reflection?' Deine Notizen dazu werden gelöscht.':''}`))return
 const projects=store.projects.filter((_,j)=>j!==i)
 const keep=!p.guideId||projects.some(x=>x.guideId===p.guideId&&!x.archived)
 if(saveLearningState({projects,...!keep&&{positions:without(p.guideId)}}))showProjects('Entfernt.')
}
// Nach jedem Wechsel sieht man die Übersicht und worin sich etwas geändert hat.
function showProjects(message,state){
 go('LEAF')
 $('#main h1').insertAdjacentHTML('afterend',`<p class="projectChanged" role="status" tabindex="-1">${esc(message)}</p>`)
 $('.projectChanged').focus({preventScroll:true})
 if(state)$('.journal.is-'+state)?.scrollIntoView({block:'center'})
}
// Hefte vormerken, abhaken und noch einmal beginnen.
function planBook(){
 const list=structuredClone(store.projects),p=findBook(list,guide.id)
 if(p&&stateOf(p)==='planned'&&!p.logs.length)list.splice(list.indexOf(p),1)
 else if(!p)openBook(list,guide.id,stages[0])
 if(persist(list)){render();$('#planBook')?.focus()}
}
function finishBook(){
 if(!allTicked(guide)||bookState(guide.id)==='done')return
 const list=structuredClone(store.projects)
 const p=findBook(list,guide.id)||openBook(list,guide.id)
 closeProject(p,(drafts[guide.id+'/schluss']??p.reflection).trim())
 if(!persist(list,p.id))return
 delete drafts[guide.id+'/schluss']
 showProjects(`„${p.title}“ ist fertig.`,'done')
}
function again(id){
 const list=structuredClone(store.projects),p=openBook(list,id)
 if(!saveLearningState({projects:list,last:p.id,positions:{...without(id),[id]:0}}))return
 delete ticks[id]
 openGuide(id)
}
function openNotes(id){
 const list=structuredClone(store.projects)
 const p=findBook(list,id)||openBook(list,id)
 if(persist(list,p.id)){render();editProject(store.projects.findIndex(x=>x.id===p.id))}
}
// Angefangener Text übersteht das Blättern, gespeichert wird er erst mit dem Knopf.
const drafts={}
function keepDraft(key,text){drafts[key]=text}
function stepLabel(p,id){
 const g=guides.find(g=>g.id===p.guideId),n=g?g.steps.findIndex(s=>s.id===id):-1
 return n<0?'':`Schritt ${n+1} · ${esc(g.steps[n].title)}`
}
function noteList(p){
 return `<ol>${[...p.logs].reverse().map(l=>`<li><small>${leafDate(l.date)}${stepLabel(p,l.step)?' · '+stepLabel(p,l.step):''}</small><p>${esc(l.text)}</p></li>`).join('')}</ol>`
}
function stepNotes(saved=false){
 const p=findBook(store.projects,guide.id),text=drafts[guide.id]||'',count=noteCount(p)
 return `<details class="myNotes" ${saved||text?'open':''}><summary>Meine Notizen${count?' · '+p.logs.length:''}</summary>
 ${saved?'<p class="leafSaved" role="status" tabindex="-1">Notiz gespeichert.</p>':''}
 <form id="stepNote" data-submit="saveStepNote(this)"><label>Was möchtest du dir merken?<textarea name="text" required maxlength="5000" data-input="keepDraft('${guide.id}',this.value);clearError(this)">${esc(text)}</textarea></label>
 <button>Notiz speichern</button><small>Bleibt in diesem Browser. Keine Namen eintragen.</small></form>
 ${count?noteList(p):''}</details>`
}
function saveStepNote(form){
 const field=form.elements.text,text=field.value.trim()
 if(!text){field.setCustomValidity('Schreibe zuerst deine Notiz.');field.reportValidity();return}
 const list=structuredClone(store.projects)
 const p=findBook(list,guide.id)||openBook(list,guide.id)
 p.logs.push({date:today(),text,photo:'',step:guide.steps[step].id})
 if(!persist(list,p.id))return
 delete drafts[guide.id]
 $('.myNotes').outerHTML=stepNotes(true)
 $('.myNotes .leafSaved').focus({preventScroll:true})
}
function today(){
 const d=new Date()
 return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
function newProject(title='',guideId='',i=-1){
 const p=store.projects[i]||{title,start:today(),work:guides.find(g=>g.id===guideId)?.work||work,progress:0,end:'',team:'',question:'',next:'',reflection:''}
 show(`<h2>${i<0?'Eigene Idee':'Ändern'}</h2><form id="projectForm">
 <label>Was möchtest du machen?<input name="title" maxlength="120" required pattern=".*\\S.*" value="${esc(p.title)}"></label>
 <label>Das mache ich als Nächstes · freiwillig<input maxlength="240" name="next" value="${esc(p.next)}"></label>
 <details class="planning"><summary>Werkstatt und mehr dazu</summary>
 <label>Werkstatt<select name="work">${W.map(w=>`<option value="${w[0]}" ${p.work===w[0]?'selected':''}>${w[1]}</option>`).join('')}</select></label>
 <label>Worum geht es?<textarea name="idea" maxlength="5000">${esc(p.idea===p.title?'':p.idea)}</textarea></label>
 <fieldset class="workTags"><legend>Weitere Werkstätten</legend>${Model.workshops.map(x=>`<label class="row"><input type="checkbox" name="tags" value="${x}" ${p.tags?.includes(x)?'checked':''}>${esc(workshopName(x))}</label>`).join('')}</fieldset>
 </details>
 <div class="row">${i<0?`<button class="primary" value="${stages[2]}">Gleich anfangen</button><button value="${stages[0]}">Nehme ich mir vor</button>`:'<button class="primary">Speichern</button>'}</div></form>`)
 const f=$('#projectForm'),more=f.querySelector('details')
 if(i>=0)f.elements.title.focus({preventScroll:true})
 // Karten und Versuche tragen ihren Text erst nach dem Öffnen ein. Dann soll er sichtbar sein.
 queueMicrotask(()=>{if(f.elements.idea.value)more.open=true})
 f.onsubmit=e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(f))
  data.tags=new FormData(f).getAll('tags').filter(x=>x!==data.work)
  data.title=data.title.trim()
  // Auch ältere LEAF-Versionen erwarten ein nicht leeres Ideenfeld.
  data.idea=data.idea.trim()||data.title
  const item={id:crypto.randomUUID(),guideId,logs:[],archived:false,stage:e.submitter?.value||stages[2],...p,...data}
  const list=[...store.projects]
  list[i<0?list.length:i]=item
  if(persist(list,item.id)){
   if(!inWorkshop(item))work=item.work
   go('LEAF')
  }
 }
}
function workshopName(id){
 return W.find(w=>w[0]===id)?.[1]||id
}
function projectAreas(p){
 return [p.work,...(p.tags||[])].map(id=>esc(workshopName(id))).join(' + ')
}
function leafDate(date){
 return `<time datetime="${esc(date)}">${esc(date.split('-').reverse().join('.'))}</time>`
}
function leafHistory(p){
 const logs=p.logs
 const planned=logs.findLast(l=>l.next)
 return `<section class="leafHistory" aria-label="Meine Notizen">
 <h3 id="historyTitle" tabindex="-1">Meine Notizen <span>${logs.length?logs.length+(logs.length===1?' Eintrag':' Einträge'):''}</span></h3>
 ${p.reflection?`<p class="leafReview"><b>Schlussnotiz</b>${esc(p.reflection)}</p>`:''}
 ${!logs.length&&!p.reflection?'<p class="muted">Deine erste Notiz erscheint hier mit dem heutigen Datum.</p>':''}
 <ol reversed>${[...logs].reverse().map((entry,j)=>`<li>
 <div class="leafStamp">${leafDate(entry.date)}<span>${stepLabel(p,entry.step)||'Nr. '+(logs.length-j)}</span></div>
 <p>${esc(entry.text)}</p>
 ${entry.photo&&safeImage(entry.photo)?`<img loading="lazy" src="${esc(entry.photo)}" alt="Bild zu Notiz ${logs.length-j}">`:''}
 ${entry.next&&(entry!==planned||entry.next!==p.next)?`<p><b>Als Nächstes</b>${esc(entry.next)}</p>`:''}
 ${entry.reflection&&entry.reflection!==p.reflection?`<p><b>Rückblick</b>${esc(entry.reflection)}</p>`:''}
 </li>`).join('')}</ol>
 <small>Angefangen · ${leafDate(p.start)}</small>
 ${logs.length>3?`<button data-click="focusOn('#logForm textarea')">Zur neuen Notiz ↑</button>`:''}</section>`
}
function editProject(i,saved=false){
 const p=store.projects[i],state=stateOf(p),g=guides.find(g=>g.id===p.guideId)
 const idea=!g&&p.idea&&p.idea!==p.title&&p.idea!==p.question?p.idea:''
 show(`<div class="leafDesk">
 <div class="kicker">${{running:'Läuft gerade',planned:'Nehme ich mir vor',done:doneLine(p)}[state]} · ${projectAreas(p)}</div>
 <div class="row"><h2 class="spacer">${state==='done'&&p.stage===stages[3]?'<span class="doneMark">✓</span> ':''}${esc(p.title)}</h2>
 <button data-click="openLookup('','${p.work}')">Nachschlagen</button>
 ${g?'':`<button data-click="newProject('','',${i})">Ändern</button>`}
 ${p.logs.length?`<button class="jumpHistory" data-click="showHistory()">Meine Notizen ↓</button>`:''}
 ${state==='planned'?`<button class="primary" data-click="startProject(${i})">Anfangen</button>`:g?`<button data-click="openProjectGuide(${i})">${state==='done'?'Heft ansehen':'Weiter mit Schritt '+(resume(g)+1)+' →'}</button>`:''}</div>
 ${idea.length>240?`<details><summary>Worum geht es?</summary><p>${esc(idea)}</p></details>`:idea?`<p>${esc(idea)}</p>`:''}
 ${p.question&&p.question!==p.title?`<p><b>Meine Frage</b> · ${esc(p.question)}</p>`:''}
 ${p.next&&!g&&state!=='done'?`<p class="leafNext"><b>Als Nächstes</b> · ${esc(p.next)}</p>`:''}
 <div class="leafColumns">
 <section>
 <h3>Neue Notiz <span>${leafDate(today())}</span></h3>
 ${saved?'<p class="leafSaved" role="status" tabindex="-1">Notiz gespeichert.</p>':''}
 <form id="logForm">
 <label>Was möchtest du dir merken?<textarea name="text" required maxlength="5000" data-input="clearError(this)"></textarea></label>
 <details class="leafPhoto"><summary>Skizze oder Foto hinzufügen</summary>${photoField('','Skizze oder Foto')}</details>
 ${g||state==='done'?'':'<details class="leafMore"><summary>Das mache ich als Nächstes</summary><label>Nächster Schritt<input name="next" maxlength="240"></label></details>'}
 <button class="primary">Notiz speichern</button>
 <small>Bleibt in diesem Browser. Keine Namen eintragen, keine Bilder mit Personen.</small>
 </form>
 <details class="leafTools"><summary>Projektlink für diesen Browser</summary><input aria-label="Lokaler Projektlink" readonly data-click="selectText(this)" value="${esc(location.href.split('#')[0]+projectLink(p))}"></details>
 <button data-click="downloadProject(${i})">Projektdatei exportieren</button>
 </section>
 ${leafHistory(p)}
 </div>
 <div class="leafEnd">${state==='running'?g?`<p>Abhaken kannst du das Heft auf seiner letzten Seite.</p>`:
  `<form id="finishForm" data-submit="finishProject(this,${i})"><label>Schlussnotiz · freiwillig<textarea name="note" maxlength="1800">${esc(p.reflection)}</textarea></label><button>✓ Fertig, abhaken</button></form>`:''}
 <div class="row">${state==='running'?`<button data-click="laterProject(${i})">Später machen</button>`:state==='done'?`<button data-click="reopenProject(${i})">Doch noch nicht fertig</button>`:''}
 <button data-click="removeProject(${i})">Entfernen</button></div></div></div>`)
 if(saved)document.querySelector('.leafSaved').focus({preventScroll:true})
 $('#logForm').onsubmit=e=>{
  e.preventDefault()
  const form=e.target,field=form.elements.text,text=field.value.trim()
  if(!text){field.setCustomValidity('Schreibe zuerst deine Notiz.');field.reportValidity();return}
  if(form.querySelector('[type=file]').disabled)return
  const list=structuredClone(store.projects)
  const entry={date:today(),text,photo:form.querySelector('img').getAttribute('src')||''}
  const next=form.elements.next?.value.trim()
  if(next)entry.next=list[i].next=next
  list[i].logs.push(entry)
  if(persist(list,p.id)){render();editProject(i,true)}
 }
}
function validDate(v){
 return typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&v>'0000-12-31'&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v
}
function readProject({id,title,idea,question='',work,start,end,team,guideId,progress,logs,archived,stage='Planung',next='',reflection='',tags=[]},books,local=false){
 if(id!==undefined&&!Model.id(id))throw Error()
 if(!local&&Array.isArray(logs)&&logs.some((l,i)=>i>0&&l.date<logs[i-1].date))throw Error()
 if(typeof question!=='string'||question.length>240||!stages.includes(stage)||typeof next!=='string'||next.length>240||typeof reflection!=='string'||reflection.length>1800||
 !Array.isArray(tags)||tags.length>6||!tags.every(t=>Model.workshops.includes(t)))throw Error()
 if(![title,idea,team].every(v=>typeof v==='string')||!title.trim()||title.length>120||!idea.trim()||idea.length>5000||team.length>200||
 !W.some(w=>w[0]===work)||!validDate(start)||end!==''&&(!validDate(end)||end<start)||
 guideId!==''&&!(books?books.has(guideId):guides.some(g=>g.id===guideId))||!Number.isInteger(progress)||progress<0||progress>100||
 typeof archived!=='boolean'||!Array.isArray(logs)||!logs.every(l=>(l.next===undefined||typeof l.next==='string'&&l.next.length<=240)&&
 (l.reflection===undefined||typeof l.reflection==='string'&&l.reflection.length<=1800)&&(l.step===undefined||Model.id(l.step))&&safeImage(l.photo)&&validDate(l.date)&&typeof l.text==='string'&&l.text.length<=5000))throw Error()
 if(local)return
 return {id:crypto.randomUUID(),title,idea,question,work,start,end,team,guideId,progress,archived,stage,next,reflection,tags,logs:logs.map(({date,text,photo,next,reflection,step})=>({date,text,photo,next,reflection,step}))}
}
async function importProjects(input){
 const file=input.files[0]
 if(!file)return
 const msg=$('#feedback'),token=Symbol()
 input.readToken=token
 input.value=''
 const active=()=>input.isConnected&&input.readToken===token&&!$('#modal').open
 msg.textContent='Prüfe Projektdatei …'
 try{
  if(file.size>5000000)throw Error()
  const value=JSON.parse(await file.text())
  if(!active())return
  const rows=Array.isArray(value)?value:[value]
  if(!rows.length||!Model.unique(rows.filter(p=>p.id!==undefined)))throw Error()
  const items=rows.map(p=>readProject(p))
  for(const p of items)for(const l of p.logs)if(l.photo){
   if(!active())return
   const blob=new Blob([Uint8Array.from(atob(l.photo.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})
   const bitmap=await createImageBitmap(blob)
   try{if(Math.max(bitmap.width,bitmap.height)>640)throw Error()}finally{bitmap.close()}
  }
  if(!active())return
  if(persist([...store.projects,...items],items.at(-1).id)){
   render()
   if($('#feedback'))$('#feedback').textContent=items.length+' importiert'
  }else msg.textContent='Import nicht gespeichert. Keine Änderungen.'
 }catch{if(active())msg.textContent='Ungültige Projektdatei (JSON, maximal 5 MB). Keine Änderungen.'}
}

function observationForm(){
 return `<form id="observation" data-submit="saveObservation(this)">
 <div class="kicker">Meine Notizen</div>
 <h2><label for="holeNote">Was hast du entdeckt?</label></h2>
 <p id="noteHelp">Beschreibe in eigenen Worten, was sich von unten nach oben verändert und was gleich bleibt.</p>
 <textarea id="holeNote" name="note" aria-describedby="noteHelp" maxlength="5000" required data-input="clearError(this)"></textarea>
 <button class="primary">Notiz speichern</button>
 <small>Steht danach bei „${esc(guide.title)}“ in „${names.LEAF}“. Nur in diesem Browser. Keine Namen oder persönlichen Daten eintragen.</small></form>`
}
function saveObservation(form){
 const field=form.elements.note, text=field.value.trim()
 if(!text){
  field.setCustomValidity('Schreibe zuerst deine Beobachtung auf.')
  field.reportValidity()
  return
 }
 const projects=structuredClone(store.projects)
 const project=findBook(projects,guide.id)||openBook(projects,guide.id)
 project.logs.push({date:today(),text,photo:''})
 if(!persist(projects,project.id))return
 form.outerHTML=`<div class="savedNote"><div class="kicker">Meine Notizen · ${esc(project.title)}</div>
 <h2 tabindex="-1">Beobachtung gespeichert</h2><blockquote>${esc(text)}</blockquote>
 <div class="row"><a class="holeLink" href="${projectLink(project)}">Zu meinen Notizen →</a>
 <button data-click="downloadProject(${projects.indexOf(project)})">Projektdatei exportieren</button></div></div>`
 $('.savedNote h2').focus()
}
function exportProjects(){download(store.projects,'projekte.json')}
function openProjectGuide(i){openGuide(store.projects[i].guideId)}
