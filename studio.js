function mySubmissions(){
 return store.submissions.map((s,i)=>`<div class="panel"><strong>${esc(s.title)}</strong>
 <span class="tag">${esc(s.status)} · R${s.revision}</span>${report(s)}
 ${s.feedback?`<p>Rückmeldung · ${esc(s.feedback)}</p>`:''}
 ${editable(s)?`<button data-click="submission('','',${i})">Beitrag bearbeiten</button>`:''}</div>`).join('')||'<p>Noch keine Beiträge.</p>'
}
// Angefangenes bleibt für Kinder erreichbar, ohne Statusliste und ohne Bewertung.
// Eine Rückmeldung steht gleich auf der Seite, damit niemand sie erst im Formular findet.
function openNotes(){
 const list=store.submissions.map((s,i)=>({s,i})).filter(({s})=>editable(s)).sort((a,b)=>!!b.s.feedback-!!a.s.feedback)
 return list.length?`<section class="panel openNotes"><h2>Angefangene Beobachtungen</h2>${list.map(({s,i})=>`${s.feedback?`<p class="notice"><b>Rückmeldung zu „${esc(s.title)}“</b> · ${esc(s.feedback)}</p>`:''}<p><button data-click="submission('','',${i})">${esc(s.title)} ${s.feedback?'überarbeiten':'weiterschreiben'} →</button></p>`).join('')}</section>`:''
}
function editable(s){return ['Entwurf','Überarbeitung erbeten'].includes(s.status)}
const researchFields=[
 ['question','Frage'],['hypothesis','Vermutung'],['variable','Eine Änderung'],['settings','Das bleibt gleich'],
 ['a','Vergleich A'],['b','Vergleich B'],['body','Beobachtung'],['insight','Schluss']
]
function reportFields(s){
 return s.challenge===1?[...researchFields.slice(0,6),['c','Vergleich C'],...researchFields.slice(6)]:researchFields
}
function submission(t,area,i=-1,initial={}){
 const s=store.submissions[i]||{title:t,work:area,body:'',id:crypto.randomUUID(),status:'Entwurf',revision:0,...initial}
 if(!editable(s))return
 show(`<h2>Forschungsbeitrag · ${esc(s.work)}</h2>
 ${s.feedback?`<p class="notice">Rückmeldung · ${esc(s.feedback)}</p>`:''}
 ${s.task?`<p>${esc(s.task)}</p>`:''}${s.sample?`<p>Probe · ${esc(s.sample)}</p>`:''}
 <p>Vergleiche die Varianten mit der Aufsicht. Vor dem Versuch vermuten, danach beobachten. Nur Bilder von Proben ohne Namen oder Personen.</p>
 <form id="submitForm" novalidate>
 <label>Titel<input name="title" required maxlength="120" value="${esc(s.title)}"></label>
 ${reportFields(s).map(([key,label])=>`<label>${label}${key==='body'?`<textarea name="body">${esc(s.body)}</textarea>`:`<input name="${key}" value="${esc(s[key])}">`}</label>`).join('')}
 ${photoField(s.photo)}
 <p>Speichere deine Vermutung schon vor dem Versuch als Entwurf. Fülle vor dem Einreichen auch die übrigen Textfelder aus.</p>
 <div class="row"><button>Entwurf speichern</button><button class="primary" value="send">Zur Prüfung einreichen</button></div></form>`)
 const form=$('#submitForm')
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  if(!editable(s)||form.querySelector('[type=file]').disabled)return
  const send=e.submitter?.value==='send'
  for(const field of form.querySelectorAll('input,textarea'))field.setCustomValidity('')
  if(!form.reportValidity())return
  for(const key of ['title',...(send?reportFields(s).map(([k])=>k):[])]){
   const field=form.elements[key]
   if(!field.value.trim()){field.setCustomValidity('Ergänze dieses Feld.');field.reportValidity();return}
  }
  const next={...s,photo:form.querySelector('.evidence').getAttribute('src')||'',...Object.fromEntries(new FormData(form)),revision:s.revision+1,status:send?'Wartet auf Prüfung':'Entwurf'}
  const submissions=[...store.submissions]
  submissions[i<0?submissions.length:i]=next
  const history=store.history.slice()
  if(i>=0)history.push({kind:'Beitrag',data:{...s,photo:''},date:today()})
  if(!saveLearningState({submissions,history}))return
  if(role==='Lehrkraft')return go('Maker Studio')
  go('Lab')
  $('#main').insertAdjacentHTML('afterbegin',`<p role="status" class="notice">${send?'Abgegeben. Die Aufsicht schaut es sich an.':'Gespeichert. Du kannst hier jederzeit weiterschreiben.'}</p>`)
 }
}
function review(i,publish){
 const s=store.submissions[i]
 if(role!=='Lehrkraft'||s?.status!=='Wartet auf Prüfung')return
 const input=$('#feedback'+i)
 if(!input)return
 if(!input.value.trim()){input.setCustomValidity('Bitte Rückmeldung eingeben.');input.reportValidity();return}
 const submissions=[...store.submissions],cards=[...store.cards]
 const history=[...store.history,{kind:'Einreichung',data:{...s,photo:''},date:today()}]
 submissions[i]={...s,feedback:input.value.trim(),status:publish?'Veröffentlicht':'Überarbeitung erbeten'}
 if(publish)cards.push({id:'CON-'+s.id,title:s.title,body:reportFields(s).filter(([k])=>s[k]).map(([k,l])=>l+' · '+s[k]).join('\n'),check:'Was kannst du daraus lernen?',work:s.work,tags:s.challenge===6?['Medien']:[],type:'Wissen',status:'published',source:'Lokaler Forschungsbeitrag (Demo)',revision:s.revision})
 if(!saveLearningState({submissions,cards,history}))return
 render()
 $('#main').insertAdjacentHTML('afterbegin',`<p role="status" class="notice" tabindex="-1">${publish?'Veröffentlicht. Der Beitrag steht jetzt unter Nachschlagen.':'Rückmeldung gespeichert. Sie steht jetzt unter Forschen.'}</p>`)
 $('#main .notice').focus()
}
function inbox(){
 return store.submissions.map((s,i)=>s.status!=='Wartet auf Prüfung'?'':`<section class="panel">
 <h3>${esc(s.title)} · R${s.revision}</h3><p>${esc(s.task)}</p>${report(s)}${s.feedback?`<p>Letzte Rückmeldung · ${esc(s.feedback)}</p>`:""}
 <label>Rückmeldung<textarea id="feedback${i}" data-input="clearError(this)"></textarea></label>
 <button data-click="review(${i},false)">Überarbeitung erbitten</button>
 <button data-click="review(${i},true)">Veröffentlichen</button></section>`).join('')||'<p>Keine offenen Beiträge.</p>'
}
