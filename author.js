// The text of a step travels with the plan. Links, safety and illustrations
// always come from the corresponding local source, never from an import.
const sourceBooks=guides.slice()
const library=sourceBooks.flatMap(g=>g.steps)
const lookup=id=>library.find(s=>s.id===id)
const stepFields={title:160,text:1500,check:700,hint:800,help:1000}
const validRevision=r=>Number.isSafeInteger(r)&&r>0
const shortText=(s,max)=>typeof s==='string'&&s.length<=max&&!!s.trim()
function edition(s){
 return {id:s.id,revision:s.revision??1,title:s.title,text:s.text,check:s.check,hint:stepHint(s),help:stepHelp(s)}
}
const originalSteps=library.map(edition)
function validPart(p,id){
 return !!lookup(id)&&p?.id===id&&validRevision(p.revision)&&
  Object.entries(stepFields).every(([k,n])=>shortText(p[k],n))&&
  Object.keys(p).every(k=>k==='id'||k==='revision'||Object.hasOwn(stepFields,k))
}
function pinned(d){
 if(!Array.isArray(d.refs)||new Set(d.refs).size!==d.refs.length||!d.refs.every(id=>lookup(id)))throw Error('Schritt fehlt oder ist doppelt.')
 const parts=d.parts===undefined?d.refs.map(id=>edition(lookup(id))):d.parts
 if(!Array.isArray(parts)||parts.length!==d.refs.length||!parts.every((p,i)=>validPart(p,d.refs[i])))throw Error('Ungültige Schrittversion.')
 return parts.map(edition)
}
function historyEntry(kind,data){
 const copy=structuredClone(data)
 delete copy.photo
 return {kind,data:copy,date:today()}
}
function materialize(d){
 const steps=pinned(d).map(p=>({...structuredClone(lookup(p.id)),...p}))
 if(!steps.length||!shortText(d.goal,400)||!shortText(d.title,160)||typeof d.kit!=='string'||d.kit.length>400||
  !validRevision(d.revision)||!Model.id(d.id)||!d.id.startsWith('guide-'))throw Error('Bauplan unvollständig')
 return Model.migrate({id:d.id,title:d.title,work:d.work,goal:d.goal,steps,level:1,topic:'Lokaler Bauplan',kit:d.kit||'Material mit Lehrkraft klären',prerequisites:['Einweisung vor Ort'],result:d.goal,help:'Prüfe die einzelnen Zwischenziele.',reflect:'Was würdest du anders machen?',remix:'Verändere ein Merkmal.',revision:d.revision})
}
function syncGuides(){
 for(const d of store.desk)if(d.live){
  const n=guides.findIndex(g=>g.id===d.id)
  if(n<0)guides.push(d.live)
  else guides[n]=d.live
 }
}
function initStudio(){
 store.desk??=[]
 store.history??=[]
 for(const s of library){
  const edit=store.stepEdits?.[s.id]
  if(edit)Object.assign(s,edition({...s,...edit,id:s.id}))
 }
 // WP51 saved the released steps, but only IDs for working copies.
 for(const d of [...store.desk,...store.history.filter(v=>v.kind==='Bauplan').map(v=>v.data)]){
  if(d.parts===undefined){
   d.parts=d.refs.map(id=>{
    const released=d.live?.steps.find(s=>s.id===id)
    return edition(released||lookup(id))
   })
   d.legacy=true
  }
 }
 syncGuides()
}

function stepLibrary(){
 return `<h2>Bausteine bearbeiten</h2><p>Wähle ein Heft. Erst eine Freigabe ändert den Schritt in diesem Heft. Eigene Baupläne behalten ihren Stand.</p>
 ${sourceBooks.map((g,n)=>`<details class="stepGroup" ${n?'':'open'}><summary>${esc(g.title)} · ${g.steps.length} Schritte</summary>
 <div class="grid">${g.steps.map((s,j)=>{
  const i=library.indexOf(s),draft=store.stepDrafts?.[s.id],v=draft||s
  return `<button id="part${i}" data-click="stepEditor(${i})"><small>${j+1} · ${draft?'Entwurf':s.revision?'Demo':'Original'}</small><br>${esc(v.title)} · R${v.revision||1}</button>`
 }).join('')}</div></details>`).join('')}`
}
function stepText(p){
 return `<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><strong>${esc(p.check)}</strong>
 <p>Bild · ${esc(p.hint)}</p><p>Hilfe · ${esc(p.help)}</p>`
}
function proofStep(p,n){
 const s=lookup(p.id)
 return `<section class="step"><figure>${illustration(s)}<figcaption>${n? n+' · ':''}${s.id} · R${p.revision}</figcaption></figure>
 <div><p class="notice">${esc(stepLimit(s))}</p>${stepText(p)}</div></section>`
}
function uses(s){
 const plans=store.desk.filter(d=>d.refs.includes(s.id)||d.live?.steps.some(p=>p.id===s.id))
 return `<p>${plans.length?`Unveränderte Baupläne · ${plans.map(d=>esc(d.title)).join(', ')}`:'Bisher in keinem eigenen Bauplan.'}</p>`
}
function stepEditor(i){
 if(role!=='Lehrkraft'||!library[i])return
 const s=library[i],live=edition(s),draft=store.stepDrafts?.[s.id],v=draft||live
 const labels={title:'Schrittname',text:'Auftrag',check:'Selbstkontrolle',hint:'Bild erklärt',help:'Hilfe'}
 show(`<div class="revisionDesk">
 <div class="eyebrow">${esc(stepSource(s).title)} / ${s.id}</div>
 <h2>${draft?'Entwurf R'+v.revision:'Schritt bearbeiten'} · im Heft R${live.revision}</h2>
 <div class="revisionGrid"><section>
 <div class="partArt">${illustration(s)}</div>
 <p class="notice">${esc(stepLimit(s))}</p>
 <details ${live.revision===1?'open':''}><summary>Original · R1</summary>${stepText(originalSteps[i])}</details>
 ${live.revision>1?`<details open><summary>Im Heft · R${live.revision}</summary>${stepText(live)}</details>`:''}
 ${uses(s)}</section>
 <form id="stepForm"><b>Bearbeitung · nur für die Lehrkraft</b>
 ${Object.entries(labels).map(([k,label])=>`<label>${label}${k==='title'?`<input required maxlength="${stepFields[k]}" name="title" value="${esc(v.title)}">`:`<textarea required rows="4" maxlength="${stepFields[k]}" name="${k}">${esc(v[k])}</textarea>`}</label>`).join('')}
 <button class="primary">Entwurf speichern</button></form></div>
 ${draft?`<section id="stepReview"><h3>Prüfung · R${v.revision}</h3>
 <label>Rückmeldung zum Entwurf<textarea id="partNote" maxlength="800">${esc(draft.feedback)}</textarea></label>
 <div class="row"><button id="noteSave">Rückmeldung speichern</button><button id="previewPart">Vorschau öffnen</button></div></section>`:''}
 <p id="stepState" role="status"></p></div>`)
 const f=$('#stepForm')
 f.oninput=e=>{
  e.target.setCustomValidity('')
  if(draft)$('#previewPart').disabled=$('#noteSave').disabled=true
  if(draft)$('#partNote').readOnly=true
  $('#stepState').textContent='Änderungen zuerst als Entwurf speichern.'
 }
 f.onsubmit=e=>{
  e.preventDefault()
  if(role!=='Lehrkraft')return
  const next={id:s.id,revision:v.revision+1,...Object.fromEntries(new FormData(f))}
  if(!validPart(next,s.id)){$('#stepState').textContent='Bitte alle Felder ausfüllen.';return}
  const history=draft?[...store.history,historyEntry('Schrittentwurf',draft)]:store.history
  if(!saveLearningState({history,stepDrafts:{...store.stepDrafts,[s.id]:next}}))return
  render()
  stepEditor(i)
  $('#previewPart').focus()
  $('#stepState').textContent='Entwurf gespeichert. Das Heft ist unverändert.'
 }
 if(draft){
  $('#partNote').oninput=()=>{
   const dirty=$('#partNote').value!==(draft.feedback||'')
   for(const control of f.elements)control.disabled=dirty
   $('#previewPart').disabled=dirty
   $('#stepState').textContent=dirty?'Rückmeldung zuerst speichern.':''
  }
  $('#noteSave').onclick=()=>{
   if(role!=='Lehrkraft')return
   const feedback=$('#partNote').value.trim()
   if(!feedback){$('#stepState').textContent='Bitte eine Rückmeldung eintragen.';return}
   const updated={...draft,feedback}
   const history=[...store.history,historyEntry('Rückmeldung',updated)]
   if(saveLearningState({history,stepDrafts:{...store.stepDrafts,[s.id]:updated}})){
    render();stepEditor(i);$('#previewPart').focus();$('#stepState').textContent='Rückmeldung gespeichert.'
   }
  }
  $('#previewPart').onclick=()=>previewPart(i)
 }
 f.elements.title.focus({preventScroll:true})
}
function previewPart(i){
 const s=library[i],v=store.stepDrafts?.[s.id]
 if(role!=='Lehrkraft'||!v)return
 show(`<h2>Vorschau · Entwurf R${v.revision}</h2>${proofStep(v)}
 <p>Rückmeldung · ${esc(v.feedback||'Noch keine')}</p>
 <p>Die Freigabe ersetzt R${s.revision||1} in „${esc(stepSource(s).title)}“. Bild, Sicherheitshinweise und Karten bleiben unverändert.</p>
 ${uses(s)}<div class="row"><button data-click="stepEditor(${i})">Zur Bearbeitung</button>
 <button class="primary" id="releasePart">Im Demo-Heft freigeben</button></div>`)
 $('#releasePart').onclick=()=>{
  if(role!=='Lehrkraft'||store.stepDrafts[s.id]!==v||!confirm('Auftrag, Bild, Selbstkontrolle und Grenzen geprüft? Schritt lokal freigeben?'))return
  const stepDrafts={...store.stepDrafts},edit=edition(v)
  delete stepDrafts[s.id]
  const history=[...store.history,historyEntry('Schritt',edition(s)),historyEntry('Freigabe',v)]
  if(!saveLearningState({stepDrafts,history,stepEdits:{...store.stepEdits,[s.id]:edit}}))return
  Object.assign(s,edit)
  $('#modal').close()
  render()
  const b=$('#part'+i)
  b.closest('details').open=true
  b.focus()
 }
 $('#releasePart').previousElementSibling.focus({preventScroll:true})
}
function desk(){
 return `<h2>Anleitungen zusammenstellen</h2><div class="row"><button data-click="createDraft()">+ Bauplan</button>
 <label>Bauplan importieren<input type="file" accept=".json" data-change="readDraft(this)"></label></div><p id="draftMsg" role="status"></p>
 ${store.desk.map((d,i)=>`<div class="listitem"><div class="spacer">${esc(d.title)} · Entwurf R${d.revision} ${d.live?'· im Heft R'+d.live.revision:''}</div><button data-click="assemble(${i})">Öffnen</button><button data-click="copyDraft(${i})">Duplizieren</button></div>`).join('')}
 <details><summary>Verlauf · ${store.history.length} ${store.history.length===1?'Fassung':'Fassungen'}</summary>${store.history.map(({kind,data,date},i)=>`<p>${esc(date)} · ${esc(kind)} · ${esc(data.title)} · R${esc(data.revision||1)} ${kind==='Bauplan'?`<button data-click="copyVersion(${i})">Als Kopie öffnen</button>`:`<button data-click="versionInfo(${i})">Fassung lesen</button>`}</p>`).reverse().join('')}</details>`
}
function versionInfo(i){
 if(role!=='Lehrkraft')return
 const {kind,data}=store.history[i]
 show(lookup(data.id)?`<h2>${esc(kind)} · R${esc(data.revision||1)}</h2>${proofStep(edition(data))}<p>${esc(data.feedback)}</p>`:'<pre style="white-space:pre-wrap">'+esc(JSON.stringify(data,null,2))+'</pre>')
}
function createDraft(from){
 if(role!=='Lehrkraft')return
 const d={id:'guide-'+crypto.randomUUID(),title:from?from.title+(from.title.length<=152?' · Kopie':''):'Neuer Bauplan',goal:from?.goal||'',kit:from?.kit||'',work:from?.work||'Digital',refs:[...from?.refs||[]],parts:from?pinned(from):[],legacy:!!from?.legacy,revision:1}
 if(!saveLearningState({desk:[...store.desk,d]}))return
 render();assemble(store.desk.length-1)
}
function updatePlan(i,d,history=store.history){
 const desk=store.desk.slice()
 desk[i]=d
 if(role!=='Lehrkraft'||!saveLearningState({desk,history}))return false
 render()
 return true
}
function assemble(i,focus){
 if(role!=='Lehrkraft')return
 const d=store.desk[i]
 show(`<h2>Bauplan · Entwurf R${d.revision}</h2>
 ${d.live?`<button data-click="previewPlan(${i},true)">Freigabe R${d.live.revision} ansehen</button>`:''}
 ${d.legacy?'<p class="notice">Älterer Bauplan mit Verweisen. Fehlende Texte stammen aus dem damaligen lokalen Heft oder der Bibliothek beim Übernehmen. Bitte einzeln prüfen.</p>':''}
 <form id="plan" data-submit="stay()"><div class="formgrid">
 <label>Titel<input name="title" maxlength="160" value="${esc(d.title)}"></label>
 <label>Werkstatt<select name="work">${Model.workshops.map(w=>`<option ${d.work===w?'selected':''}>${w}</option>`).join('')}</select></label></div>
 <label>Ziel<input name="goal" maxlength="400" value="${esc(d.goal)}"></label>
 <label>Material<input name="kit" maxlength="400" value="${esc(d.kit)}"></label></form>
 <p id="planState" role="status">Entwurf · Änderungen werden lokal gespeichert.</p>
 <label>Schrittbibliothek<select id="pick">${sourceBooks.map(g=>`<optgroup label="${esc(g.title)}">${g.steps.map(s=>`<option value="${s.id}" ${d.refs.includes(s.id)?'disabled':''}>${esc(s.title)} · ${s.id} · R${s.revision||1}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <button id="addPart" ${d.refs.length===library.length?'disabled':''} data-click="adjust(${i},-1,0)">Schritt hinzufügen</button>
 ${d.parts.map((p,j)=>{
  const s=lookup(p.id),current=edition(s)
  return `<div class="planLine"><div>${illustration(s)}</div><div><b>${j+1}. ${esc(p.title)}</b><br>${s.id} · R${p.revision}
  ${JSON.stringify(edition(p))!==JSON.stringify(current)?`<details><summary>Bibliothek weicht ab · R${current.revision}</summary>${stepText(current)}
  <button data-click="adjust(${i},${j},2)">Im Entwurf ersetzen</button></details>`:''}</div>
  <div class="row"><button aria-label="Nach oben" ${j?'':'disabled'} data-click="adjust(${i},${j},-1)">↑</button><button aria-label="Nach unten" ${j+1<d.refs.length?'':'disabled'} data-click="adjust(${i},${j},1)">↓</button><button aria-label="Entfernen" data-click="adjust(${i},${j},0)">×</button></div></div>`
 }).join('')}
 <div class="row planActions">${['Vorschau','Version sichern','JSON exportieren','In Demo freigeben'].map((t,j)=>`<button data-click="authorAction(${i},${j})">${t}</button>`).join('')}</div>`)
 $('#plan').oninput=e=>{
  const next={...store.desk[i],...Object.fromEntries(new FormData(e.currentTarget))}
  const ok=updatePlan(i,next)
  $('#planState').textContent=ok?'Lokal gespeichert':'Nicht gespeichert. Eingabe zum erneuten Versuch ändern.'
  $('#planState').dataset.failed=ok?'':'yes'
  for(const b of $('#modal').querySelectorAll('button[onclick^="adjust"],.planActions button,button[onclick^="previewPlan"]')){
   if(!ok&&!b.disabled){b.disabled=true;b.dataset.blocked='yes'}
   if(ok&&b.dataset.blocked)b.disabled=false
  }
 }
 $(focus||'#plan input').focus({preventScroll:!focus})
}
function adjust(i,j,move){
 if(role!=='Lehrkraft'||$('#planState').dataset.failed)return
 const d=store.desk[i],parts=d.parts.slice(),v=$('#pick').value
 if(j<0){
  if(!lookup(v)||d.refs.includes(v))return
  parts.push(edition(lookup(v)))
 }else if(move===2)parts[j]=edition(lookup(d.refs[j]))
 else if(!move)parts.splice(j,1)
 else if(parts[j+move])[parts[j+move],parts[j]]=[parts[j],parts[j+move]]
 else return
 if(updatePlan(i,{...d,parts,refs:parts.map(p=>p.id)}))assemble(i,'#pick')
}
function previewPlan(i,live=false){
 if(role!=='Lehrkraft')return
 const d=store.desk[i],g=live?d.live:materialize(d)
 show(`<div class="eyebrow">${live?'Freigabe':'Vorschau'} · R${g.revision}</div><h2>${esc(g.title)}</h2><p>${esc(g.goal)} · ${esc(g.kit)}</p>
 ${g.steps.map((s,n)=>proofStep(edition(s),n+1)).join('')}<button data-click="assemble(${i})">Zurück zum Bauplan</button>`)
 $('#modal button').focus({preventScroll:true})
}
function authorAction(i,action){
 if(role!=='Lehrkraft'||$('#planState').dataset.failed)return
 const d=store.desk[i]
 let g
 try{g=materialize(d)}
 catch{$('#planState').textContent='Titel, Ziel und mindestens einen gültigen Schritt angeben.';return}
 if(!action)return previewPlan(i)
 const {live,...body}=d
 if(action===2)return download({schema:2,...body,parts:pinned(d)},'bauplan.json')
 if(action===3&&!confirm('Reihenfolge, Verweise und Sicherheit geprüft? Lokal als Übungsentwurf zeigen?'))return
 const next={...d,revision:d.revision+1}
 if(action===3)next.live=g
 const history=[...store.history,historyEntry('Bauplan',{...body,parts:pinned(d)})]
 if(updatePlan(i,next,history)){syncGuides();assemble(i)}
}
async function readDraft(input){
 if(role!=='Lehrkraft')return
 const f=input.files[0]
 if(!f)return
 input.value=''
 const token=Symbol()
 input.readToken=token
 const active=()=>role==='Lehrkraft'&&input.isConnected&&input.readToken===token&&page==='Maker Studio'&&!$('#modal').open
 try{
  if(f.size>1500000)throw Error()
  const x=JSON.parse(await f.text())
  if(!active())return
  if(![1,2].includes(x.schema)||!Array.isArray(x.refs)||x.refs.length>library.length||
    (x.schema===2?!Array.isArray(x.parts):x.parts!==undefined))throw Error()
  materialize(x)
  createDraft({...x,legacy:x.schema===1||x.legacy===true})
 }catch{if(active())$('#draftMsg').textContent='Bauplan ungültig. Prüfe Schritt-IDs, Versionen und Dateigröße. Keine Änderungen.'}
}
function copyDraft(i){createDraft(store.desk[i])}
function copyVersion(i){createDraft(store.history[i].data)}
