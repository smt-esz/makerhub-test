const stages=['Ideenspeicher','Planung','Aktiv','Rückblick']
function safeImage(v){
 return v===undefined||v===''||typeof v==='string'&&v.length<1000000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(v)
}
function ideaInbox(){
 show(`<h2>Idee festhalten</h2><form id="ideaBox"><label>Was möchtest du ausprobieren?<input name="idea" maxlength="120" required></label><button>Idee ablegen</button></form>`)
 $('#ideaBox').onsubmit=e=>{
  e.preventDefault()
  const title=e.target.elements.idea.value.trim()
  if(!title)return
  const p=readProject({title,idea:title,stage:stages[0],start:today(),end:'',work,team:'',guideId:'',progress:0,archived:false,logs:[]})
  if(persist([...store.projects,p],p.id))go('LEAF')
 }
}
function recent(){
 const active=p=>!p.archived&&inWorkshop(p)
 const i=store.projects.findIndex(p=>active(p)&&p.id===store.last)
 return i<0?store.projects.findLastIndex(active):i
}
function projectList(){
 return `<div class="row"><button class="primary" data-click="newProject()">+ Neues Projekt</button><button data-click="ideaInbox()">Idee festhalten</button><button data-click="openLookup('','${work}')">Nachschlagen</button>
 ${work==='Alle'?'':'<a class="toHub" href="#/Alle/LEAF">Projekte aus allen Werkstätten →</a>'}
 </div><p class="muted">Nur lokal · ausschließlich erfundene Daten verwenden.</p>`+
 [false,true].map(a=>`<h2>${a?'Archiv':'Laufende Projekte'}</h2>`+(store.projects.map((p,i)=>!!p.archived!==a||!inWorkshop(p)?'':`
 <section class="panel journal"><div class="row"><div class="spacer"><h3>${esc(p.title)}</h3>
 <small>${p.end?`${leafDate(p.start)} bis ${leafDate(p.end)}`:`Seit ${leafDate(p.start)}`} · ${projectAreas(p)}</small></div>
 <button data-click="editProject(${i})">Weiterarbeiten →</button></div>
 ${p.logs.length?`<blockquote><b>${leafDate(p.logs.at(-1).date)}</b> · ${esc(p.logs.at(-1).text)}</blockquote>`:p.question||p.idea!==p.title?`<p>${esc(p.question||p.idea)}</p>`:''}
 ${p.next?`<p><b>Nächster Schritt</b> · ${esc(p.next)}</p>`:''}<div class="journalFooter row"><span class="tag">${esc(p.stage||'Planung')} · ${role==='Lehrkraft'?p.progress+'% · ':''}${p.logs.length} ${p.logs.length===1?'Logbucheintrag':'Logbucheinträge'}</span>
 <button data-click="archive(${i})">${a?'Wiederherstellen':'Archivieren'}</button></div></section>`).join('')||(a?'<p class="muted">Hier findest du später deine archivierten Arbeiten.</p>':`<section class="journal emptyJournal"><div class="label">Erste Notiz</div><h3>Was möchtest du ausprobieren?</h3><button data-click="ideaInbox()">Idee notieren</button><button data-click="go('Projects')">Bauidee auswählen</button></section>`))).join('')+`
 <h2>Sichern und übertragen</h2><div class="row"><button data-click="exportProjects()">Alle Projekte exportieren</button>
 <button data-click="pickFile()">Projekte importieren</button>
 <input hidden id="upload" type="file" accept=".json" data-change="importProjects(this)"></div>
 <p role="status" id="feedback">Import fügt Kopien hinzu.</p>`
}
function persist(projects,last=store.last){
 return saveLearningState({projects,last})
}
function archive(i){
 const list=structuredClone(store.projects)
 list[i].archived=!list[i].archived
 if(persist(list))render()
}
function today(){
 const d=new Date()
 return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
function newProject(title='',guideId='',i=-1){
 const p=store.projects[i]||{title,start:today(),work:guides.find(g=>g.id===guideId)?.work||work,progress:0}
 show(`<h2>${i<0?'Neues Projekt':'Plan bearbeiten'}</h2><form id="projectForm">
 <label>Projektname<input name="title" maxlength="120" required pattern=".*\\S.*" value="${esc(p.title)}"></label>
 <label>Werkstatt<select name="work">${W.map(w=>`<option value="${w[0]}" ${p.work===w[0]?'selected':''}>${w[1]}</option>`).join('')}</select></label>
 <details class="workTags"><summary>Weitere Werkstätten</summary>${Model.workshops.map(x=>`<label class="row"><input type="checkbox" name="tags" value="${x}" ${p.tags?.includes(x)?'checked':''}>${esc(workshopName(x))}</label>`).join('')}</details>
 <label>Idee und Ziel · freiwillig<textarea name="idea" maxlength="5000">${esc(p.idea===p.title?'':p.idea)}</textarea></label>
 <label>Meine Frage · freiwillig<input name="question" maxlength="240" value="${esc(p.question)}"></label>
 <label>Nächster Schritt · freiwillig<input maxlength="240" name="next" value="${esc(p.next)}"></label>
 <details class="planning" ${i>=0?'open':''}><summary>Zeitraum, Team, Phase und Rückblick</summary>
 <div class="formgrid"><label>Beginn<input name="start" type="date" required value="${esc(p.start)}"></label>
 <label>Geplantes Ende<input name="end" type="date" value="${esc(p.end)}"></label></div>
 <label>Team · nur Fantasienamen<input name="team" maxlength="200" value="${esc(p.team)}"></label>
 <div class="formgrid"><label>Phase<select name="stage">${stages.map(x=>`<option ${(p.stage||'Planung')===x?'selected':''}>${x}</option>`).join('')}</select></label>
 ${role==='Lehrkraft'?`<label>Fortschritt in %<input type="number" min="0" max="100" required name="progress" value="${p.progress}"></label>`:''}</div>
 <label>Rückblick · Was hast du gelernt?<textarea name="reflection" maxlength="1800">${esc(p.reflection)}</textarea></label>
 </details>
 <button class="primary">${i<0?'Projekt anlegen':'Plan speichern'}</button></form>`)
 const f=$('#projectForm')
 if(i>=0)f.elements.title.focus({preventScroll:true})
 f.addEventListener('invalid',e=>{const panel=e.target.closest('details');if(panel)panel.open=true},true)
 f.oninput=()=>{f.elements.end.min=f.elements.start.value}
 f.oninput()
 f.onsubmit=e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(f))
  data.tags=new FormData(f).getAll('tags').filter(x=>x!==data.work)
  data.title=data.title.trim()
  // Auch ältere LEAF-Versionen erwarten ein nicht leeres Ideenfeld.
  data.idea=data.idea.trim()||data.title
  const item={id:crypto.randomUUID(),guideId,logs:[],archived:false,...p,...data,progress:Number(data.progress??p.progress)}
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
 const reflected=logs.findLast(l=>l.reflection)
 const planned=logs.findLast(l=>l.next)
 return `<section class="leafHistory" aria-label="Chronik">
 <h3 id="historyTitle" tabindex="-1">Chronik <span>${logs.length} ${logs.length===1?'Eintrag':'Einträge'}</span></h3>
 ${p.reflection&&p.reflection!==reflected?.reflection?`<p class="leafReview"><b>Rückblick</b>${esc(p.reflection)}</p>`:''}
 ${!logs.length?'<p class="muted">Deine erste Notiz erscheint hier mit dem heutigen Datum.</p>':''}
 <ol reversed>${[...logs].reverse().map((entry,j)=>`<li>
 <div class="leafStamp">${leafDate(entry.date)}<span>Nr. ${logs.length-j}</span></div>
 <p>${esc(entry.text)}</p>
 ${entry.photo&&safeImage(entry.photo)?`<img loading="lazy" src="${esc(entry.photo)}" alt="Beleg zu Eintrag ${logs.length-j}">`:''}
 ${entry.next&&(entry!==planned||entry.next!==p.next)?`<p><b>Nächster Schritt</b>${esc(entry.next)}</p>`:''}
 ${entry.reflection?`<p><b>Rückblick</b>${esc(entry.reflection)}</p>`:''}
 </li>`).join('')}</ol>
 <small>Projektbeginn · ${leafDate(p.start)}</small>
 ${logs.length>3?`<button data-click="focusOn('#logForm textarea')">Zur neuen Notiz ↑</button>`:''}</section>`
}
function editProject(i,saved=false){
 const p=store.projects[i]
 const idea=p.idea&&p.idea!==p.title&&p.idea!==p.question?p.idea:''
 show(`<div class="leafDesk">
 <div class="kicker">Mein Projekt · ${projectAreas(p)}</div>
 <div class="row"><h2 class="spacer">${esc(p.title)}</h2>
 <button data-click="openLookup('','${p.work}')">Nachschlagen</button>
 <button data-click="newProject('','',${i})">Plan bearbeiten</button>
 ${p.logs.length?`<button class="jumpHistory" data-click="showHistory()">Chronik ↓</button>`:''}
 ${p.guideId?`<button data-click="openProjectGuide(${i})">Anleitung öffnen · ${esc(guides.find(g=>g.id===p.guideId)?.work)}</button>`:''}</div>
 ${idea.length>240?`<details><summary>Meine Idee</summary><p>${esc(idea)}</p></details>`:idea?`<p>${esc(idea)}</p>`:''}
 ${p.question&&p.question!==p.title?`<p><b>Meine Frage</b> · ${esc(p.question)}</p>`:''}
 ${p.next?`<p class="leafNext"><b>Nächster Schritt</b> · ${esc(p.next)}</p>`:''}
 <div class="leafColumns">
 <section>
 <h3>Neue Notiz <span>${leafDate(today())}</span></h3>
 ${saved?'<p class="leafSaved" role="status" tabindex="-1">Eintrag gespeichert.</p>':''}
 <form id="logForm">
 <label>Was hast du heute ausprobiert?<textarea name="text" required maxlength="5000" data-input="clearError(this)"></textarea></label>
 <details class="leafPrompts"><summary>Schreibimpulse</summary><div class="prompts">${['Was verstehe ich jetzt?','Was ist mir aufgefallen?','Was habe ich gebaut?','Wie prüfe ich meine Vermutung?'].map((q,j)=>`<button type="button" data-click="promptLog(this)"><b>${modes[j]}</b><span>${q}</span></button>`).join('')}</div></details>
 <details class="leafPhoto"><summary>Skizze oder Foto hinzufügen</summary>${photoField('','Skizze oder Foto')}</details>
 <details class="leafMore"><summary>Nächster Schritt und Rückblick</summary>
 <label>Was probierst du als Nächstes?<input name="next" maxlength="240"></label>
 <label>Was hast du gelernt?<input name="reflection" maxlength="1800"></label>
 <small>Nur ausgefüllte Felder ändern deinen Plan.</small></details>
 <button class="primary">Eintrag speichern</button>
 <small>Nur in diesem Browser. Verwende erfundene Daten und Bilder ohne Personen.</small>
 </form>
 <details class="leafTools"><summary>Projektlink für diesen Browser</summary><input aria-label="Lokaler Projektlink" readonly data-click="selectText(this)" value="${esc(location.href.split('#')[0]+projectLink(p))}"></details>
 <button data-click="downloadProject(${i})">Projektdatei exportieren</button>
 </section>
 ${leafHistory(p)}
 </div></div>`)
 if(saved)document.querySelector('.leafSaved').focus({preventScroll:true})
 $('#logForm').onsubmit=e=>{
  e.preventDefault()
  const form=e.target,field=form.elements.text,text=field.value.trim()
  if(!text){field.setCustomValidity('Schreibe zuerst deine Notiz.');field.reportValidity();return}
  if(form.querySelector('[type=file]').disabled)return
  const list=structuredClone(store.projects)
  const entry={date:today(),text,photo:form.querySelector('img').getAttribute('src')||''}
  for(const key of ['next','reflection']){
   const value=form.elements[key].value.trim()
   if(value)entry[key]=list[i][key]=value
  }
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
 (l.reflection===undefined||typeof l.reflection==='string'&&l.reflection.length<=1800)&&safeImage(l.photo)&&validDate(l.date)&&typeof l.text==='string'&&l.text.length<=5000))throw Error()
 if(local)return
 return {id:crypto.randomUUID(),title,idea,question,work,start,end,team,guideId,progress,archived,stage,next,reflection,tags,logs:logs.map(({date,text,photo,next,reflection})=>({date,text,photo,next,reflection}))}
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

function promptLog(btn){
 const notes=$('#logForm textarea')
 const prompt=(notes.value?'\n':'')+btn.innerText.replace(/\n/g,' · ')+' '
 if(notes.value.length+prompt.length<=notes.maxLength)notes.value+=prompt
 notes.setCustomValidity('')
 notes.focus()
 notes.setSelectionRange(notes.value.length,notes.value.length)
}

function observationForm(){
 const choices=store.projects.map((p,i)=>({p,i})).filter(({p})=>p.guideId==='key'&&!p.archived)
 return `<form id="observation" data-submit="saveObservation(this)">
 <div class="kicker">Mein Projekt · Logbuch</div>
 <h2><label for="holeNote">Was hast du entdeckt?</label></h2>
 <p id="noteHelp">Beschreibe in eigenen Worten, was sich von unten nach oben verändert und was gleich bleibt.</p>
 <textarea id="holeNote" name="note" aria-describedby="noteHelp" maxlength="5000" required data-input="clearError(this)"></textarea>
 ${choices.length?`<label>Projekt auswählen<select name="project">
 ${choices.map(({p,i})=>`<option value="${i}" ${p.id===store.last?'selected':''}>${esc(p.title)} · ${esc(p.start)} · Nr. ${i+1}</option>`).join('')}
 <option value="new">Neues Projekt · Schlüsselanhänger</option></select></label>`:'<p>Du legst damit das Projekt „Dein Schlüsselanhänger“ an.</p>'}
 <button class="primary">In mein Projekt speichern</button>
 <small>Nur in diesem Browser. Keine Namen oder persönlichen Daten eintragen.</small></form>`
}
function saveObservation(form){
 const field=form.elements.note, text=field.value.trim()
 if(!text){
  field.setCustomValidity('Schreibe zuerst deine Beobachtung auf.')
  field.reportValidity()
  return
 }
 const choice=form.elements.project?.value??'new'
 const projects=structuredClone(store.projects)
 const index=choice==='new'?projects.length:Number(choice)
 if(choice==='new'){
  projects.push(readProject({title:guide.title,idea:holeQuestion,work:guide.work,guideId:guide.id,
   start:today(),end:'',team:'',stage:'Aktiv',progress:0,archived:false,logs:[]}))
 }
 const project=projects[index]
 if(!project||project.archived||project.guideId!=='key')return
 project.logs.push({date:today(),text,photo:''})
 if(!persist(projects,project.id))return
 form.outerHTML=`<div class="savedNote"><div class="kicker">Mein Projekt · ${esc(project.title)}</div>
 <h2 tabindex="-1">Beobachtung gespeichert</h2><blockquote>${esc(text)}</blockquote>
 <div class="row"><a class="holeLink" href="${projectLink(project)}">Zum Logbuch →</a>
 <button data-click="downloadProject(${index})">Projektdatei exportieren</button></div></div>`
 $('.savedNote h2').focus()
}
function exportProjects(){download(store.projects,'projekte.json')}
function openProjectGuide(i){openGuide(store.projects[i].guideId)}
