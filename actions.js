// Knöpfe und Felder nennen ihre Handlung in data-click, data-change, data-input oder data-submit.
// Schreibweise: name(werte);name(werte). Erlaubt sind nur Namen aus dieser Liste und als Werte
// 'Text', ganze Zahlen, true, false, this, event sowie this.value, this.checked und this.selectedIndex.
// Nichts davon läuft als Programmcode. Ist eine Angabe unbekannt, passiert gar nichts.
const actions=new Set(`addName adjust again assemble assessment attachPhoto authorAction board brandEdit changePhase
 clearError clearPhoto clearSearch closeDialog closeLookup compareCut compareSample compareView copyDraft copyVersion countPaper createDraft
 downloadProject editCard editProject enlargeCard exercise exportData exportProjects filterHave finishBook finishProject focusOn go
 importProjects keepDraft labels laterProject launch lookupBack markLesson missionPaper missionSheet newProject openCard openComparison openGuide openIdeas
 openAnswer openLookup openNotes openPass openProjectGuide openStarter overview passAnswer passLook passMove passPaper passPart passStep pickFile planBoard planBook planCard previewPlan print printSteps printTemplate projectFromSearch
 puzzle queueIdea readDraft reloadPage removeProject reopenProject researchStart resetDemo restoreLocal resumeProject review saveObservation saveStepNote
 savePass saveRaw searchFor selectLayer selectText setFilter setProbe setwork sheet showHistory showPaper showTask
 showTrial showValue slotMenu startProject starter stay stepEditor submission tickCheck toggleVirtualSwitch turn versionInfo vote votePoster
 workshopPicker zoomHole`.split(/\s+/))
const actionParts=/([A-Za-z]\w*)\(((?:'[^']*'|[^'()])*)\)(?:;|$)/y
const actionValues=/(?:'([^']*)'|(-?\d+)|(true|false)|(this|event|this\.(?:value|checked|selectedIndex)))(?:,(?!$)|$)/y
function readActions(text){
 const steps=[]
 actionParts.lastIndex=0
 while(actionParts.lastIndex<text.length){
  const call=actionParts.exec(text)
  if(!call||!actions.has(call[1]))return null
  const values=[]
  actionValues.lastIndex=0
  while(actionValues.lastIndex<call[2].length){
   const v=actionValues.exec(call[2])
   if(!v)return null
   values.push(v[1]!==undefined?()=>v[1]:v[2]?()=>+v[2]:v[3]?()=>v[3]==='true':
    (el,e)=>v[4]==='event'?e:v[4]==='this'?el:el[v[4].slice(5)])
  }
  steps.push([call[1],values])
 }
 return steps
}
for(const type of ['click','change','input','submit'])document.addEventListener(type,e=>{
 // Erst den Weg nach oben festhalten. Eine Handlung kann die Seite neu zeichnen.
 for(const el of e.composedPath()){
  if(!(el instanceof Element)||!el.hasAttribute('data-'+type)||el.matches(':disabled'))continue
  if(type==='submit'||el.matches('a'))e.preventDefault()
  const steps=readActions(el.getAttribute('data-'+type))
  if(!steps){console.warn('Unbekannte Handlung');continue}
  for(const [name,values] of steps)globalThis[name](...values.map(v=>v(el,e)))
 }
})

function closeDialog(){document.querySelector('dialog').close()}
function focusOn(selector){document.querySelector(selector).focus()}
function clearError(el,field){(field?el.elements[field]:el).setCustomValidity('')}
function selectText(el){el.select()}
function showValue(el){el.nextElementSibling.textContent=el.value}
function pickFile(){document.getElementById('upload').click()}
function reloadPage(){location.reload()}
function stay(){}
function showHistory(){
 const target=document.getElementById('historyTitle')
 target.focus({preventScroll:true})
 target.scrollIntoView()
}
