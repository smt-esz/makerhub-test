const keySteps=[
 ['Skizze anlegen','Zeichne ein Rechteck von 50 × 20 mm. Markiere die Mitte des Lochs 7 mm von links und 10 mm von unten. Nimm die Lochschablone, eine flache Platte mit runden Löchern. Leg das Loch mit 6 mm genau auf die Mitte und fahr innen herum.','Miss links vom Kreis. Bleiben dort 4 mm bis zum Rand?','Der Radius ist der halbe Durchmesser. Ziehe 3 mm von den 7 mm ab.',16],
 ['Quader auf die Fläche ziehen','Öffne mit der Aufsicht Tinkercad. Das ist ein 3D-Programm im Browser. Zieh einen festen Quader auf die Arbeitsfläche. Leg die Null vom Lineal an die linke vordere Ecke.','Steht der Quader ohne Lücke auf der Fläche?','Schau von der Seite. Die Unterkante soll bei 0 mm liegen.',4],
 ['Maße einstellen','Stelle den Quader auf 50 mm Länge, 20 mm Breite und 4 mm Höhe ein. Er bleibt dabei auf der Fläche liegen.','Stehen dort 50, 20 und 4 mm? 50 mm sind 5 cm.','50 cm wären 500 mm. Prüfe bei einem zehnmal zu großen Entwurf zuerst die Einheit.',5],
 ['Bohrung setzen','Zieh einen Zylinder dazu und stell ihn als Bohrung ein. Eine Bohrung schneidet später das Loch. Größe 6 × 6 × 8 mm. Links bleiben 4 mm frei, vorn 7 mm. Unten steht 0 mm.','Liegt die Mitte vom Loch 7 mm von links und 10 mm von vorn? Ragt der Zylinder oben 4 mm heraus?','Wo sich Rot und Gelb überdecken, fällt Material weg. Addiere zu beiden Abständen den Radius von 3 mm.',16],
 ['Formen gruppieren','Wähle Quader und Bohrung aus. Gruppiere sie. Jetzt sind beide eine Form und die Bohrung hat ein Loch hineingeschnitten. Schau von unten durch das Loch.','Kannst du ganz hindurchsehen? Bleiben links vom Loch 4 mm stehen?','Bleibt unten 1 mm stehen? Löse die Gruppe. Setze die Bohrung ab 0 mm auf 8 mm Höhe. Gruppiere erneut.',7],
 ['Beispiel im Slicer ansehen','Öffne mit der Aufsicht das vorbereitete Beispiel in Bambu Studio. Das ist ein Slicer. Er teilt ein Modell in dünne Schichten. Zieh den Griff rechts nach unten und wieder nach oben. Sende nichts.','Siehst du die Schichten einzeln? Bleibt das Loch in jeder Schicht frei?','Findest du den Griff nicht? Er sitzt am Balken ganz rechts und ist im Bild rot umrandet. Die Linien zeigen, wo der Drucker später Kunststoff ablegt.',7,5]
].map(([title,text,check,help,...links],i)=>({id:'tag-'+(i+1),title,text,check,help,cards:links.map(n=>'3DP-'+String(n).padStart(2,'0'))}))
// Vom geprüften Modell zum Werkstück. Diese Schritte hat die Fachprüfung (WP57)
// noch nicht gesehen. Die Grenze steht am einzelnen Schritt.
keySteps.push(...[
 ['Modell als Datei speichern','Speichere dein Modell in Tinkercad als Datei. Die Aufsicht sagt dir, welcher Dateityp und welcher Ordner richtig sind. Nenne die Datei „Anhänger“ und schreib das Datum dazu.','Liegt die Datei im vereinbarten Ordner? Steht das Datum von heute im Namen?','Findest du die Datei nicht wieder? Speichere sie noch einmal und lies dabei den Namen vom Ordner laut vor.',
  'Kein Druckstart. Du speicherst nur eine Datei. Gedruckt wird später, zusammen mit der Aufsicht.',5],
 ['Deine Datei im Slicer prüfen','Öffne deine Datei zusammen mit der Aufsicht in Bambu Studio. Lies unten rechts die drei Maße ab. Schau dir dann die unterste, eine mittlere und die oberste Schicht an.','Stehen dort 50, 20 und 4 mm? Bleibt das Loch in allen drei Schichten offen?','Ist das Modell zehnmal zu groß oder zu klein? Manche Dateien merken sich nicht, ob du mm oder cm meinst. Prüfe Schritt 3 und speichere neu.',
  'Kein Druckstart. Ihr schaut euch die Datei nur an. Gedruckt wird danach, zusammen mit der Aufsicht.',5,7],
 ['Der Aufsicht deine Datei zeigen','Hol die Aufsicht an den PC. Zeig ihr deine Datei und sag, welche Farbe du möchtest.','Hat die Aufsicht genau deine Datei geöffnet?','Ist es die falsche Datei? Sucht zusammen nach „Anhänger“ und dem Datum.',
  'Stopp vor dem Drucken. Ihr startet erst, wenn die Aufsicht die Datei gesehen hat.',7],
 ['Zusammen drucken','Bereite den Drucker zusammen mit der Aufsicht vor. Startet den Druck gemeinsam. Schau zu, wie die erste Schicht entsteht.','Liegt die erste Schicht flach auf? Siehst du das Loch als Ring?','Löst sich eine Ecke oder hängen lose Fäden herum? Sag sofort Bescheid. Stoppt den Druck zusammen.',
  'Stopp vor dem Drucken. Starte nur gemeinsam mit der Aufsicht. Greif nicht hinein, solange er läuft. Düse und Platte sind heiß.',8,10],
 ['Anhänger von der Platte lösen','Warte, bis die Platte kalt ist. Nehmt sie zusammen heraus und biegt sie leicht. Dann löst sich der Anhänger.','Ist der Anhänger ganz und kühl? Fühlen sich die Kanten glatt an?','Löst er sich nicht? Warte noch, bis die Platte ganz kalt ist. Ist eine Kante scharf, zeig sie der Aufsicht.',
  'Stopp vor dem Herausnehmen. Fragt zuerst: Ist der Druck fertig und die Platte kalt? Löst den Anhänger gemeinsam mit der Aufsicht.',11],
 ['Anhänger nachmessen','Miss mit dem Lineal Länge, Breite und Höhe. Miss dann, wie breit das Loch ist. Schreibe deine vier Werte neben die geplanten Maße.','Stehen vier eigene Messwerte neben den geplanten Maßen?','Weicht ein Wert ab? Miss noch einmal an derselben Stelle. Frag die Aufsicht, ob der Unterschied beim Drucken normal ist.',
  'Miss nur am abgekühlten Anhänger. Ist eine Kante scharf, gib ihn der Aufsicht zurück.',20],
 ['Ring einsetzen','Lass dir zeigen, wie der Ring aufgeht. Steck ein Ende vom Ring durch das Loch. Dreh den Ring weiter, bis er ganz im Loch hängt.','Dreht sich der Ring frei im Loch? Hält der Anhänger, wenn du leicht ziehst?','Passt der Ring nicht durch? Nimm einen dünneren Ring. Bohre das Loch nicht größer.',
  'Der Ring federt und kann klemmen. Lass dir beim Öffnen helfen. Nimm kein Messer und keine Schere dazu.']
].map(([title,text,check,help,limit,...links],i)=>({id:'tag-'+(i+7),title,text,check,help,limit,unchecked:true,
 cards:links.map(n=>'3DP-'+String(n).padStart(2,'0'))})))
guides[0].steps=keySteps
function resume(g){
 const index=begun(g)?store.positions[g.id]:0
 return Number.isInteger(index)&&index>=0&&index<g.steps.length?index:0
}
// Vor Schritt 1 steht die Titelseite, nach dem letzten Schritt die Schlussseite.
let side=''
function openGuide(id){
 guide=guides.find(g=>g.id===id)
 if(!guide)return
 if(work!=='Alle')work=guide.work
 step=resume(guide)
 side=begun(guide)?'':'start'
 go('Guide')
}
function openSide(name){
 side=name
 if(name==='schluss')step=guide.steps.length-1
 else step=resume(guide)
 history.replaceState(null,'','#/'+work+'/Guide/'+guide.id+'/'+name)
 render()
 $('#main').focus({preventScroll:true})
 scrollTo(0,0)
}
function turn(i){
 if(i===-1)return openSide('start')
 if(i===guide.steps.length)return openSide('schluss')
 if(!Number.isInteger(i)||i<0||i>guide.steps.length)return
 step=i
 side=''
 // Das zuletzt benutzte Heft steht am Ende. Daraus liest die Startseite die Reihenfolge.
 // Ein vorgemerktes Heft läuft damit. In einem fertigen Heft blättert man nur nach.
 const state=bookState(guide.id)
 if(state!=='done')saveLearningState({positions:{...without(guide.id),[guide.id]:i},
  ...state==='planned'&&{projects:store.projects.map(p=>p===findBook(store.projects,guide.id)?{...p,stage:stages[2]}:p)}})
 if(guide.id==='key')history.replaceState(null,'',keyLink(i))
 else history.replaceState(null,'','#/'+work+'/Guide/'+guide.id+'/'+guide.steps[i].id)
 render()
 $('#main').focus({preventScroll:true})
 scrollTo(0,0)
}
document.addEventListener('keydown',e=>{
 if(page!=='Guide'||$('#modal').open||$('#lookup')||$('.holePreview')||e.altKey||e.ctrlKey||e.metaKey||
   e.target.closest('input,textarea,select,[contenteditable]'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  const forward=e.key==='ArrowRight'
  if(side==='start'){if(forward)turn(step)}
  else if(side==='schluss'){if(!forward)turn(step)}
  else turn(step+(forward?1:-1))
 }
})
function diagram(){
 return `<svg viewBox="0 0 360 224" role="img" aria-label="Draufsicht, 50 mal 20 Millimeter. Loch mit 6 Millimetern Durchmesser, Mitte 7 Millimeter von links und 10 von unten.">
 <path d="${Array.from({length:29},(_,i)=>'M'+(12.5*i)+' 0V224').join('')}${Array.from({length:18},(_,i)=>'M0 '+(12.5*i)+'H360').join('')}" fill="none" stroke="#d7e3ed"/>
 <g stroke="#182939" stroke-width="2" fill="white"><rect x="60" y="58" width="250" height="100"/><circle cx="95" cy="108" r="15" fill="#fff3c9"/></g>
 <path stroke="#33485e" fill="none" d="M60 52V24m0 12h250m0-12v28M317 58h22m-10 0v100m-12 0h22M60 165v22m35 0v-22M60 179h35M51 108H23m11 0v50m-11 0h28"/>
 <path stroke="#145bc4" stroke-dasharray="4 2" d="M95 77v101M34 108h92"/>
 <path d="M106 97l22-20h24" stroke="#182939" fill="none"/>
 <g font-family="monospace" font-size="13" text-anchor="middle" fill="#182939">
 <text x="185" y="27">50</text><text x="343" y="113">20</text><text x="78" y="196">7</text><text x="19" y="138">10</text><text x="169" y="82">Ø 6</text><text x="237" y="196">Maße in mm</text></g></svg>`
}
// Der Vermerk gehört zum Schritt, auch in eigenen Bauplänen.
function isUnchecked(s){return !!stepSource(s).steps.find(x=>x.id===s.id)?.unchecked}
function uncheckedNote(s){
 return isUnchecked(s)?'<p class="uncheckedNote">Neu · die Werkstatt prüft diesen Schritt noch.</p>':''
}
function guideHTML(){
 const current=guide.steps[step], n=guide.steps.length
 const key=guide.id==='key', layer=key&&currentLayer()
 if(layer)return holePreview(layer)
 if(side==='start')return titlePage()
 if(side==='schluss')return closingPage()
 const last=step===n-1
 const number=String(step+1).padStart(2,'0')
 return heading('Heft · '+W.find(w=>w[0]===guide.work)[1],guide.title)+
 (stepSource(current)!==guide?guideInfo(guide,current):'')+`
 <p class="notice stepLimit">${esc(stepLimit(current))}</p>
 <section class="panel keyGuide bookPage">
 <div class="row"><b>Schritt ${step+1} von ${n}${current.revision?' · R'+current.revision:''}</b><div class="spacer"></div><button data-click="turn(-1)">Titelseite</button><button data-click="printSteps()">A5-Heft</button><button data-click="overview()">Übersicht</button></div>
 <div class="step"><figure aria-label="Bild ${number}"${current.id==='light-4'?` class="circuitDrawing">${stepArt.virtualCircuit(false)}`:'>'+illustration(current)}</figure>
 <div class="bookText">${bookText(current,step)}</div></div>
 <div class="bar"><i style="width:${100*(step+1)/n}%"></i></div>
 <div class="row pageTurn"><button data-click="turn(${step-1})">← Zurück</button><button data-click="openLookup('${current.id}','${stepSource(current).work}')">Nachschlagen</button><div class="spacer"></div>${stepPrograms[current.id]?`<button class="besideButton" data-click="launch('${stepPrograms[current.id]}')">${stepPrograms[current.id]} öffnen</button>`:''}
 <button class="primary" data-click="turn(${step+1})">${last?'Zum Schluss':'Weiter'} →</button></div>
 <div class="bookNotes">
 <details><summary>Bild erklärt · Hilfe</summary><p>${esc(stepHint(current))}</p><p><b>${revisedWorkshopBooks.includes(current.art)?'Fehlerhilfe':'Tipp'}</b> · ${esc(stepHelp(current))}</p>${modelDetail(current)}</details>${stepNotes()}</div>
 ${role==='Maker'?'':stepReadings(current)}
 </section>`
}
function bookText(s,i){
 return `<h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>${s.id==='light-4'?virtualSwitch():''}<strong>${esc(s.check)}</strong>
 ${uncheckedNote(s)}
 ${s.id==='tag-6'&&guide.id==='key'?`<a class="holeLink" href="${keyLink(i,'mitte')}">Vorschau mit den Schichten öffnen →</a>`:''}
 ${templateSteps.includes(s.id)?softwareExample(s.art):''}`
}
// „Weiter“ und das Bild sollen beim Blättern an derselben Stelle bleiben.
// Deshalb bekommen Hinweis und Text in jedem Schritt so viel Platz wie der längste im Heft.
function steadyPage(){
 const text=$('#main .bookText'),limit=$('#main .keyGuide')&&$('#main .stepLimit')
 if(!text||!limit)return
 const tallest=(el,fill)=>{
  // Unsichtbare Kopie zum Messen. Das Original bleibt stehen, damit der Tastaturfokus nicht verloren geht.
  const probe=el.cloneNode(false)
  probe.removeAttribute('style')
  Object.assign(probe.style,{position:'absolute',visibility:'hidden',width:el.getBoundingClientRect().width+'px'})
  el.after(probe)
  const heights=guide.steps.map((s,i)=>{fill(probe,s,i);return probe.getBoundingClientRect().height})
  probe.remove()
  el.style.minHeight=Math.ceil(Math.max(...heights))+'px'
 }
 tallest(limit,(el,s)=>{el.textContent=stepLimit(s)})
 // Auf dem Handy stehen Bild und Text untereinander, dort würde der freie Platz nur stören.
 if(matchMedia('(min-width:651px)').matches)tallest(text,(el,s,i)=>{el.innerHTML=bookText(s,i)})
 else text.style.minHeight=''
}
window.addEventListener('resize',steadyPage)
document.fonts.ready.then(steadyPage)
// Nur in diesen beiden Schritten arbeitet das Kind mit der SVG-Vorlage.
const templateSteps=['vinyl-5','woodsign-5']
function virtualSwitch(){
 return `<div class="virtualCircuit"><button type="button" aria-pressed="false" data-click="toggleVirtualSwitch(this)">Schalter umlegen</button>
 <span role="status">Offen · Lampe aus</span></div>`
}
function toggleVirtualSwitch(button){
 const closed=button.getAttribute('aria-pressed')==='false'
 const model=button.closest('.step')
 button.setAttribute('aria-pressed',String(closed))
 model.querySelector('.circuitDrawing').innerHTML=stepArt.virtualCircuit(closed)
 model.querySelector('[role=status]').textContent=closed?'Geschlossen · Lampe an':'Offen · Lampe aus'
}
function paperIndex(s){
 return stepSource(s).id==='holder'?5:({'tag-1':3,'tag-2':4,'tag-3':2,'tag-4':3,'tag-5':3,'tag-6':1})[s.id]??-1
}
function stepReadings(s){
 return s.cards.map(id=>{
  const i=store.cards.findIndex(c=>c.id===id&&canReadCard(c))
  return i<0?'':`<button data-click="openCard(${i})">${esc(id)} · ${esc(lesson(store.cards[i])?.[1]||store.cards[i].title)}</button>`
 }).join(' ')
}
function overview(){
 show(`<h2>Alle Schritte</h2><p>${esc(guide.goal)}</p>
 <p class="notice">${esc(stepLimit(guide.steps[step]))}</p>
 <div class="row"><button data-click="closeDialog();turn(-1)">Titelseite</button><button data-click="closeDialog();turn(${guide.steps.length})">Schlussseite</button></div>
 <div class="stepIndexGrid">${guide.steps.map((s,i)=>`<button ${!side&&i===step?'aria-current="step"':''} data-click="closeDialog();turn(${i})">
 ${illustration(s)}<b>${i+1} · ${esc(s.title)}</b>${!side&&i===step?'<span>Hier bist du</span>':''}</button>`).join('')}</div>`)
}

// Eigene Schnittmodelle. Sie verändern weder Dateien noch Druckprofile.
const cutKinds={'tag-3':'unit','tag-5':'hole','tag-6':'hole','holder-5':'slot','holder-6':'slot'}
const studyCases={
 unit:{title:'Welche Einheit passt?',options:['50 mm','50 cm'],question:'Vergleiche die Länge mit der Skizze.'},
 hole:{title:'Ist das Loch durchgehend?',options:['Ab 0 mm','Ab 1 mm'],question:'Verschiebe die Unterkante der Bohrung. Der Zylinder bleibt 8 mm hoch.'},
 slot:{title:'Wo endet der Schlitz?',options:['8 mm tief','10 mm tief','12 mm tief'],question:'Ändere nur die Tiefe im 12 mm hohen Fuß. Wie viel Boden bleibt?'}
}
function studyResult(kind,index){
 const unit=kind==='unit', hole=kind==='hole'
 const bottom=hole?index:4-2*index
 const length=index?500:50
 const result=unit?(index?'50 cm sind 500 mm. Das ist zehnmal zu lang. Wähle Millimeter.':'50 mm sind 5 cm. Das stimmt mit der Skizze überein.'):
  hole?(index?'Unten bleibt 1 mm Material. Der Ring kommt nicht durch. Setze die Unterkante auf 0 mm.':'Oben und unten offen. Die Bohrung durchquert die ganze Platte.'):
  (bottom===0?'Der Schlitz reicht bis unten. Die Karte hat keinen Boden. Gehe zurück auf 8 mm Tiefe.':bottom===2?'Es bleiben nur 2 mm Boden. Der Schlitz ist 2 mm zu tief.':'12 − 8 = 4 mm. Die Karte steht auf einem durchgehenden Boden.')
 // Millimetermaßstab je Zeichnung. Beim Loch ist nur der linke Teil dargestellt.
 const drawing=unit?`<path fill="#1966b8" d="M22 30h30v18H22Z"/><path fill="#ffc83e" d="M22 78h${length*.6}v18H22Z"/>
 <text x="22" y="22">Skizze · 50 mm</text><text x="22" y="71">Entwurf · ${length} mm</text>`:
 hole?`<path d="${bottom?'M20 24H92V78H200V24H340V96H20Z':'M20 24H92V96H20Z M200 24H340V96H200Z'}" fill="#ffcf61" stroke="#192f45" stroke-width="2"/>
 <text x="146" y="18" text-anchor="middle">Ø 6 mm</text><text x="219" y="65">4 mm hoch</text>
 <text x="22" y="118">Unter dem Loch · ${bottom} mm</text>`:
 `<path d="${bottom?`M20 12h92V${108-bottom*8}h8V12h92v96H20Z`:'M20 12h92v96H20Z M120 12h92v96H120Z'}" fill="#ffcf61" stroke="#192f45" stroke-width="2"/>
 <path d="M120 ${108-bottom*8}H240" stroke="#192f45" stroke-dasharray="4 3"/><text x="230" y="34">Tiefe ${12-bottom} mm</text>
 <text x="230" y="63">Boden ${bottom} mm</text>`
 return `<svg role="img" aria-label="${esc(result)}" viewBox="0 0 360 124" fill="#192f45" font-family="Arial,sans-serif" font-size="16">${drawing}</svg><p>${esc(result)}</p>`
}
function compareCut(button,kind,index){
 const section=button.closest('.cutStudy')
 for(const option of section.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button))
 section.querySelector('.cutResult').innerHTML=studyResult(kind,index)
}
function fabricationStudy(kind){
 const c=studyCases[kind]
 return `<section class="cutStudy" data-case="${kind}">
 <div><h3>${c.title}</h3><p>${c.question}</p><div class="row">${c.options.map((label,i)=>`<button aria-pressed="${i===0}" data-click="compareCut(this,'${kind}',${i})">${label}</button>`).join('')}</div></div>
 <div class="cutResult" aria-live="polite">${studyResult(kind,0)}</div></section>`
}
function slicerSequence(){
 const frames=[
  ['model','936 720 340 72',[950,742,126,18],'Lies unten rechts die Größe in mm.'],
  ['model','900 32 360 44',[914,40,158,28],'Wähle „Druckplatte slicen“. Der PC rechnet nur. „Drucken“ klickst du nicht an.'],
  ['layers','590 276 690 304',[1234,424,38,38],'Ziehe den oberen Griff zur Mitte. Das Loch bleibt offen.']
 ]
 return `<p class="viewCredit">Bambu Studio 2.5.0 · Anhänger mit Beispielprofil für den A1 mini</p><div class="realViews">${frames.map(([file,box,rect,text],i)=>{
  const [x,y,w,h]=rect
  return `<figure><svg role="img" aria-label="Bambu Studio 2.5.0 · ${text}" viewBox="${box}"><image href="art/${file}.jpg" width="1280" height="800"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#e6351d" stroke-width="${[3,3,7][i]}"/></svg>
  <figcaption>${i+1} · ${text}</figcaption></figure>`
 }).join('')}</div>`
}
