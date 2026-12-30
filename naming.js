const phases=['Ideen sammeln','Abstimmen','Abgeschlossen']
function naming(){
 const phase=store.phase||0
 return heading('Gemeinsam / Namenswerkstatt','Wie soll dieser Ort heißen?',phases[phase])+`
 <p>Wir bauen, nähen, tüfteln, filmen und machen Musik. Welcher Name verbindet diese Ideen?</p>
 <div class="notice">Lokales Planspiel ohne Identitätsprüfung. Mehrfachstimmen möglich. Vor einer echten Wahl Regeln gemeinsam festlegen.</div>
 ${role==='Lehrkraft'?`<label>Phase<select id="phase" data-change="changePhase(this.selectedIndex)">${phases.map((s,i)=>`<option ${phase===i?'selected':''}>${s}</option>`).join('')}</select></label>${election()}`:''}
 ${!phase?'<button class="primary" data-click="addName()">Namensidee einreichen</button>':''}
 <p>${esc(store.rule||'Regeln noch nicht bestätigt')}</p><div class="row"><b>Zum Ausdrucken</b><button data-click="printTemplate(6)">Vision</button><button data-click="printTemplate(8)">Werkstattposter</button><button data-click="votePoster()">Wahltafel</button><button data-click="sheet(false)">Ideenblatt</button><button data-click="sheet(true)">Stimmzettel</button></div>
 <div class="grid" style="margin-top:20px">${store.names.map((n,i)=>`<div class="panel">
 <h2>${esc(n)}</h2><p>${esc(store.reasons?.[i]||['Hier werden Ideen machbar.','Wir machen unser eigenes Werk.','Platz für eigene Fragen.'][i])}</p>
 ${phase?`<p>${store.votes[i]||0} ${store.votes[i]===1?"Stimme":"Stimmen"} digital · ${store.paper?.[i]||0} Papier · Gesamt ${(store.paper?.[i]||0)+(store.votes[i]||0)}</p>`:''}
 ${phase===1&&store.rulesConfirmed?`<button data-click="vote(${i})">Stimme geben</button>`:''}</div>`).join('')}</div>`
}
function changePhase(i){
 if(role!=='Lehrkraft'||!phases[i])return
 if(i===1&&!store.rulesConfirmed){render();$('#election').closest('details').open=true;$('#election [name=rule]').focus();return}
 saveLearningState({phase:i})
 render()
}
function vote(i){
 if(!store.rulesConfirmed||store.phase!==1||!store.names[i])return
 saveLearningState({votes:{...store.votes,[i]:(store.votes[i]||0)+1}})
 render()
}
function addName(){
 if(store.phase)return
 show(`<h2>Dein Vorschlag</h2><form id="nameForm" data-input="clearError(this,'name')">
 <label>Name<input name="name" required maxlength="60" data-input="clearError(this)"></label>
 <label>Warum passt er zu uns?<textarea name="reason" maxlength="400" required></textarea></label>
 <button>Vorschlag hinzufügen</button></form>`)
 $('#nameForm').onsubmit=e=>{
  e.preventDefault()
  const f=e.target.elements,n=f.name.value.trim(),r=f.reason.value.trim()
  if(!n||!r||store.names.some(x=>x.toLowerCase()===n.toLowerCase())){
   f.name.setCustomValidity('Bitte Namen, Begründung und mögliche Dopplungen prüfen.')
   f.name.reportValidity()
   return
  }
  const reasons={...store.reasons,[store.names.length]:r}
  if(!saveLearningState({reasons,names:[...store.names,n]}))return
  $('#modal').close()
  render()
 }
}
function sheet(vote){
 printTemplate(vote?10:9)
}
function election(){
 return `<details><summary>Wahlregeln und Papierstimmen</summary>
 <p>Die Lehrkraft bestätigt die Regeln vor dem Start. Papierstimmen nur einmal übertragen. Digitale Stimmen bleiben ein Planspiel.</p>
 <form id="election" data-submit="countPaper(event)">
 <label>Vereinbarte Regel<input required maxlength="180" name="rule" value="${esc(store.rule||'Eine Stimme je Person, bei Gleichstand zweite Runde.')}"></label>
 ${store.names.map((n,i)=>`<label>${esc(n)} · Papier<input type="number" required min="0" max="9999" name="n${i}" value="${store.paper?.[i]||0}"></label>`).join('')}
 <button>Regeln bestätigen und Stand speichern</button></form></details>`
}
function countPaper(e){
 e.preventDefault()
 if(role!=='Lehrkraft')return
 const f=e.target.elements
 if(!f.rule.value.trim())return
 const paper=store.names.map((_,i)=>Number(f['n'+i].value))
 if(saveLearningState({rule:f.rule.value.trim(),paper,rulesConfirmed:true}))render()
}
function votePoster(){
 let html=''
 for(let i=0;i<store.names.length;i+=6)html+=`<section class="spread poster"><b>Namenswerkstatt · Wahltafel · R1 · Demo-Entwurf</b><h2>Welcher Name passt zu uns?</h2><p>${esc(store.rule||'Regeln vor der Wahl gemeinsam festlegen.')}</p>
 <div class="fields" style="--cols:3">${store.names.slice(i,i+6).map(n=>`<section>${esc(n)}</section>`).join('')}</div></section>`
 booklet(html,true)
}
