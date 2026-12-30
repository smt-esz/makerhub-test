// Anzeige und Wege der kurzen Antworten. Der Inhalt steht in answer-data.js.
const answerPicture=a=>answerArt[a.art][a.cover]()
const answerArea=a=>W.find(w=>w[0]===a.area)[1]
function answerCard(a){
 return `<button class="tile answerCard" data-answer="${a.id}" data-click="openAnswer('${a.id}')">${answerPicture(a)}<span class="num">${a.kind} · ${answerArea(a)}</span><strong>${esc(a.question)}</strong></button>`
}
// Nur Arten zeigen, zu denen es schon etwas gibt.
function answerGroups(list,level='h2'){
 return Object.entries(answerKinds).map(([kind,title])=>{
  const rows=list.filter(a=>a.kind===kind)
  return rows.length?`<section class="answerGroup"><${level}>${title}</${level}><div class="grid answerGrid">${rows.map(answerCard).join('')}</div></section>`:''
 }).join('')
}
function answerStart(){
 return `<section class="answerStart" aria-labelledby="answerStart"><h2 id="answerStart">Kurze Antworten</h2>${answerGroups(answers.filter(a=>work==='Alle'||a.area===work||a.area==='Alle'),'h3')||'<p class="muted">Für diese Werkstatt gibt es noch keine.</p>'}</section>`
}
function answerSource(s){
 const text=`${esc(s.publisher)} · ${esc(s.title)}`
 return `<li>${s.url?`<a target="_blank" rel="noopener" href="${esc(s.url)}">${text} ↗</a>`:text}<br>${esc([s.place,s.version,s.accessed&&(s.excerpt?'nur im Suchauszug gelesen am ':'gelesen am ')+s.accessed].filter(Boolean).join(' · '))}</li>`
}
function answerHTML(a){
 return `<article class="answer" data-answer="${a.id}">
 <h2 tabindex="-1">${esc(a.question)}</h2>
 <p class="answerShort">${esc(a.short)}</p>
 <p class="notice">${esc(a.limit)}</p>
 ${a.sign?`<section class="answerSign"><figure>${answerArt[a.art][0]()}</figure><div><h3>Daran erkennst du es</h3><p>${esc(a.sign)}</p></div></section><h3>Das prüfst du der Reihe nach</h3>`:''}
 <ol class="answerSteps">${a.steps.map(([who,text],i)=>`<li${who==='Du'?'':' class="byStaff"'}><figure>${answerArt[a.art][i+(a.sign?1:0)]()}</figure><b class="stepNo">${i+1}${a.steps.some(s=>s[0]!=='Du')?`<span>${who}</span>`:''}</b><p>${esc(text)}</p></li>`).join('')}</ol>
 <div class="answerCheck"><b>Prüfe selbst</b><p>${esc(a.check)}</p></div>
 ${a.help?`<p class="answerHelp"><b>Klappt es nicht?</b> ${esc(a.help)}</p>`:''}
 <footer class="answerProof">${a.checked?'':'<p><b>Prüfstand</b> · fachlich ungeprüft. '+esc(a.open)+'</p>'}
 <p><b>Quelle</b></p><ul>${a.sources.map(answerSource).join('')}</ul></footer></article>`
}

// Die Antworten liegen als eigene Schicht über der Seite. Darunter bleibt alles stehen,
// auch eine angefangene Notiz im Projekt. Jede Ebene ist ein Eintrag im Browserverlauf.
const lookupBox=()=>$('#lookup')
function openAnswer(id){if(answers.some(a=>a.id===id))pushLookup({id})}
// near nennt, wozu nachgeschlagen wird: Schritt im Heft oder Werkstatt vom Projekt.
function openLookup(step='',area=''){pushLookup({step,area,q:''})}
function pushLookup(view){
 const old=history.state?.lookup
 history.pushState({...history.state,lookup:{...view,depth:(old?.depth||0)+1}},'',location.href)
 drawLookup()
}
function lookupBack(){history.back()}
function closeLookup(){
 const depth=history.state?.lookup?.depth
 if(depth)history.go(-depth)
 else dropLookup()
}
function dropLookup(){
 const box=lookupBox()
 if(!box)return
 box.close()
 box.remove()
}
function lookupList(view){
 const stepId=view.step,here=view.area
 const terms=words(view.q||'').filter(w=>!fillers.has(w))
 const rows=terms.length?matchingAnswers(terms):answers
 if(!rows.length)return `<p role="status">Dazu gibt es noch keine kurze Antwort. Frag die Aufsicht oder such im Menü unter „${names.Library}“ in den Heften.</p>`
 const fits=terms.length?[]:rows.filter(a=>stepId&&a.forSteps.includes(stepId))
 const rest=rows.filter(a=>!fits.includes(a))
 if(terms.length)return `<p role="status">${rows.length===1?'Eine Antwort':rows.length+' Antworten'}</p><div class="grid answerGrid">${rows.map(answerCard).join('')}</div>`
 const order=[...rest.filter(a=>a.area===here),...rest.filter(a=>a.area!==here)]
 return (fits.length?`<section class="answerGroup"><h3>Passt zu deinem Schritt</h3><div class="grid answerGrid">${fits.map(answerCard).join('')}</div></section>`:'')+answerGroups(order,'h3')
}
function drawLookup(){
 const view=history.state?.lookup
 if(!view)return dropLookup()
 let box=lookupBox()
 if(!box){
  box=document.createElement('dialog')
  box.id='lookup'
  // Escape schließt über den Verlauf, sonst bliebe dort ein leerer Schritt.
  box.addEventListener('cancel',e=>{e.preventDefault();closeLookup()})
  box.addEventListener('close',()=>{if(box.isConnected)closeLookup()})
  document.body.append(box)
 }
 const a=answers.find(x=>x.id===view.id)
 box.innerHTML=`<div class="dialogBar noprint">${view.depth>1?'<button class="lookupBack" data-click="lookupBack()">← Zurück</button>':''}<span class="eyebrow">${a?a.kind+' · '+answerArea(a):'Kurze Antworten'}</span><button data-click="closeLookup()" aria-label="Schließen">✕</button></div>`+
  (a?answerHTML(a):`<h2 tabindex="-1">Kurz nachschlagen</h2><p>Deine Seite bleibt offen. Schließ dieses Fenster und mach dort weiter, wo du warst.</p>
  <input class="search" type="search" id="lookupSearch" aria-label="Kurze Antworten durchsuchen" placeholder="z. B. einfädeln" value="${esc(view.q)}"><div id="lookupList">${lookupList(view)}</div>`)
 box.setAttribute('aria-label',box.querySelector('h2').textContent)
 if(!a)$('#lookupSearch').oninput=e=>{
  const next={...history.state.lookup,q:e.target.value}
  history.replaceState({...history.state,lookup:next},'',location.href)
  $('#lookupList').innerHTML=lookupList(next)
 }
 if(!box.open)box.showModal()
 box.querySelector('h2').focus({preventScroll:true})
 box.scrollTop=0
}
window.addEventListener('popstate',()=>{if(history.state?.lookup||lookupBox())drawLookup()})
