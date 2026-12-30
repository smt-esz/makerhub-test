Object.assign(paths,{
 Start:'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
 Academy:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 Library:'M3 4v16M7 4v16M11 4v16M15 5l5 14',
 Lab:'M9 3h6m-5 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
 Projects:'M14 4a5 5 0 0 0-5 7l-6 6a2.8 2.8 0 0 0 4 4l6-6a6 6 0 0 0 7-8l-4 4-4-4 4-4z',
 LEAF:'M20 3C19 7 22 21 9 20A7 7 0 0 1 6 7Q9 5 20 3ZM3 22l12-12',
 Namenswerkstatt:'M3 4h18v13H9l-6 4zM8 10h8',
 Explore:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2 6-6 2 2-6z'
})
// Untertitel der Werkstatt und die Frage unter „Lernen“. Sie gehört zum Begriff in concepts.
const brief={
 Digital:['3D-Druck & Konstruktion','Wie wird aus einer Linie ein Körper?'],
 Elektro:['Schaltungen & Bauteile','Wo fließt der Strom?'],
 Textil:['Nähen & Textildruck','Wann fällt ein Motiv auf?'],
 Holz:['Konstruktion & Modellbau','Was hält eine Brücke?'],
 Audio:['Aufnahme & Schnitt','Wie klingt dein Raum?'],
 Medien:['Foto & Film','Was passt ins Bild?']
}
// Frage und Aufgabe unter „Entdecken“. Beides muss sich am gezeigten Modell beantworten lassen.
const looks={
 Alle:['Was dreht sich mit?','Suche die blauen Kugeln im Lager. Zwischen welchen Ringen können sie rollen? Wo passt die Schraube hindurch?'],
 Digital:['Wie viele Lagen hat der Körper?','Zähle die Lagen am Rand. Wo beginnt die blaue Deckfläche?'],
 Elektro:['Wo sitzen die Kontakte?','Suche die zwei Reihen goldener Stifte. Zähle nach. Haben beide gleich viele?'],
 Textil:['Welches Garn fällt auf?','Such dir eine Garnrolle aus. Auf welcher Stofffarbe siehst du den Faden gut? Auf welcher verschwindet er fast?'],
 Holz:['Wie liegen die Klötze?','Schau auf die Holzlagen. Welche Klötze liegen quer zur Lage darunter?'],
 Audio:['Warum hat der Lautsprecher zwei Kreise?','Die gelben Kreise heißen Membranen. Sie schwingen und machen so den Ton. Die große ist für tiefe Töne da. Wofür ist wohl die kleine?'],
 Medien:['Was passt ins Bild?','Forme mit den Händen einen Rahmen wie im Sucher einer Kamera. Was verschwindet, wenn du ihn näher zum Motiv bewegst?']
}
// Der Einstieg folgt der Werkstattfrage, unabhängig von der Reihenfolge im Regal.
function workshopGuide(){
 const entry={Digital:'key',Elektro:'light',Textil:'vinyl',Holz:'bridge',Audio:'audio',Medien:'video'}
 return guides.find(g=>g.id===entry[work]&&g.work===work)
}
// Jeder Bereich hat genau einen Namen. Menü, Startseite, Überschriften und Verweise nehmen ihn von hier.
const names={Start:'Start',Academy:'Lernen',Explore:'Entdecken',Projects:'Anwenden',Lab:'Forschen',Library:'Nachschlagen',LEAF:'Meine Projekte',Namenswerkstatt:'Namenswerkstatt','Maker Studio':'Maker Studio'}
// Ein Satzteil unter dem Namen, damit klar ist, was dahinter liegt.
const navHints={Academy:'Geräte und Wissen',Explore:'Genau hinschauen',Projects:'Etwas bauen',Lab:'Versuche machen',Library:'Ein Wort suchen',LEAF:'Läuft, geplant, fertig'}
const modes=['Academy','Explore','Projects','Lab']
function currentSection(){
 return page==='Guide'?'Projects':page==='Mein Bereich'?'LEAF':page==='Fuehrerschein'?'Academy':page
}
function workshopPicker(){
 show(`<h2>Werkstatt wechseln</h2><p>Danach siehst du „Start“ der gewählten Werkstatt.</p>
 <div class="places">${W.map(([id,n])=>`<button aria-pressed="${work===id}" data-click="setwork('${id}')">${icon(id)}${n}${work===id?' · hier':''}</button>`).join('')}</div>`)
}
function navigation(){
 const links=list=>list.map(p=>`<button aria-current="${currentSection()===p?'page':'false'}"${navHints[p]?` data-hint="${navHints[p]}"`:''} data-click="go('${p}')">${icon(paths[p]?p:'Files')}${names[p]}</button>`).join('')
 return '<h5>Menü</h5>'+links(['Start',...modes,'Library','LEAF'])+'<h5>Gemeinsam</h5>'+links(role==='Lehrkraft'?['Namenswerkstatt','Maker Studio']:['Namenswerkstatt'])
}
const gearLabels='<svg viewBox="0 0 320 320" aria-hidden="true"><path d="M170 44L201 30H296M199 145L228 116H296M84 232L46 180H10"/><circle cx="170" cy="44" r="4"/><circle cx="199" cy="145" r="4"/><circle cx="84" cy="232" r="4"/><text x="202" y="24">Schraube</text><text x="230" y="110">Lager</text><text x="10" y="174">Zahnrad</text></svg>'
function discover(){
 const all=work==='Alle'
 const title=all?'Mechanik':brief[work][0],[question,task]=looks[work]
 const model={Alle:'Zahnrad, Lager und Schraube',Digital:'Körper aus gelben und blauen Lagen',Elektro:'Platine mit zwei Kontaktreihen',Textil:'Garnrollen',Holz:'Gestapelte Holzklötze',Audio:'Lautsprecher mit zwei Membranen',Medien:'Kamera mit Objektiv'}
 return `<section class="studyView"><div><div class="eyebrow">${names.Explore} / ${title}</div>
 <h1>${question}</h1><p>${task}</p>
 <button class="primary" data-click="${all?'queueIdea(9)':"go('Lab')"}">${all?'Zahnradpaar als Projekt planen':'Zum Versuch · '+boards.find(b=>b[0]===work)[2]} →</button></div>
 <figure>${all?`<div class="model">${figureImage('gear')}${gearLabels}</div>`:figureImage(work==='Digital'?'layers':work)}<figcaption>Modell · ${model[work]}</figcaption></figure></section>${moreToSee()}`
}
// Die Fragen der übrigen Werkstätten, damit man nach einer Frage weiterstöbern kann.
function moreToSee(){
 return `<h2>Noch mehr zum Hinschauen</h2><div class="grid seeMore">${W.filter(w=>w[0]!==work).map(([id,n,,accent])=>
  `<a class="tile work" style="--accent:${accent}" href="#/${id}/Explore">${figureImage({Alle:'gear',Digital:'layers'}[id]||id)}<strong>${looks[id][0]}</strong><small>${id==='Alle'?'Mechanik':n}</small></a>`).join('')}</div>`
}
// Einstieg in den Schichtvergleich am Schlüsselanhänger.
function layerInvitation(){
 if(!['Alle','Digital'].includes(work))return ''
 return `<a class="keyInvite" href="${keyLink(0,'mitte')}">
 <img width="150" height="80" src="art/key0.webp" alt="${modelAlt.key0}">
 <span><span class="label">Versuch · Schlüsselanhänger</span>
 <strong>${holeQuestion}</strong></span>
 <span class="keyAction">Schichten vergleichen →</span></a>`
}
// Angefangene Hefte, das zuletzt benutzte zuerst. Hefte am letzten Schritt rücken nach hinten.
function begunBooks(){
 const rows=Object.keys(store.positions||{}).reverse().map(id=>guides.find(g=>g.id===id))
  .filter(g=>g&&bookState(g.id)==='running'&&(work==='Alle'||g.work===work))
 const last=g=>resume(g)===g.steps.length-1
 return [...rows.filter(g=>!last(g)),...rows.filter(last)]
}
function bookLink(g){return `#/${work==='Alle'?'Alle':g.work}/Guide/${g.id}`}
function goOn(level){
 const [g,...more]=begunBooks()
 if(!g)return ''
 const n=resume(g),s=g.steps[n]
 return `<div class="goOn"><a class="goOnPicture" href="${bookLink(g)}" tabindex="-1" aria-hidden="true">${illustration(s)}</a>
 <div><div class="kicker">Hier warst du · Schritt ${n+1} von ${g.steps.length}</div>
 <${level}>${esc(g.title)}</${level}><p>Als Nächstes · <b>${esc(s.title)}</b></p>
 <div class="row"><a class="action primary" href="${bookLink(g)}">Weiter mit Schritt ${n+1} <span aria-hidden="true">→</span></a></div>
 ${more.length?`<p class="alsoBegun">Auch angefangen · ${more.slice(0,2).map(g=>`<a href="${bookLink(g)}">${esc(g.title)}</a>`).join(' ')}</p>`:''}</div></div>`
}
function goOnProject(){
 const i=recent()
 return i<0?'':`<p class="resumeTitle">Dein Projekt · <b>${esc(store.projects[i].title)}</b> <button data-click="resumeProject()">Weiterarbeiten →</button></p>`
}
// Zwei Werkstücke und ein Heft, für das Papier reicht.
const firstBooks=['key','bag','bridge']
function areaTiles(){
 const all=work==='Alle'
 const hints=[all||work==='Digital'?'Geräte kennenlernen':concepts[work][0],all?'Genau hinsehen':looks[work][0],'Hefte und Ideen',all?'Versuche starten':boards.find(b=>b[0]===work)[2]]
 return `<div class="modes">${modes.map((key,i)=>`<button class="tile" data-click="go('${key}')"><i>${icon(key)}</i><strong>${names[key]}</strong><small>${hints[i]}</small></button>`).join('')}</div>`
}
function roomTiles(){
 return `<div class="rooms">${W.slice(1).map(([id,n],i)=>`<button class="tile work" data-click="setwork('${id}')">${figureImage(id)}<span>0${i+1} /</span><strong>${n}</strong><small>${brief[id][0]}</small></button>`).join('')}</div>`
}
function home(w){
 if(work!=='Alle')return workshopHome(w)
 const started=goOn('h1')
 return `<section class="bench hero begin">${started||`<div><div class="kicker">MakerHub · Bad Düben</div>
 <h1>Was möchtest du heute machen?</h1><p>Such dir ein Heft aus. Es zeigt dir jeden Schritt.</p></div>`}${goOnProject()}</section>
 ${started?'':`<div class="grid firstBooks">${firstBooks.map(id=>bookTile(guides.find(g=>g.id===id))).join('')}</div>`}
 <h2>Werkstätten</h2>${roomTiles()}
 <h2>Oder fang anders an</h2>${areaTiles()}
 <h2>Werkzeuge</h2>${tools()}`
}
function workshopHome(w){
 const started=goOn('h2'),first=begunBooks()[0]
 const books=guides.filter(g=>g.work===work&&g!==first)
 return `${started?`<section class="bench begin">${started}</section>`:''}
 <section class="bench hero workBench" style="--accent:${w[3]}"><div><div class="kicker">Werkstatt / ${brief[work][0]}</div>
 <h1>${w[1]}</h1><p>${probes[work][0]}</p>${goOnProject()}</div>${probe()}</section>
 ${photoBoxInvitation()}
 ${areaTiles()}
 ${books.length?`<h2>${started?'Weitere Hefte':'Hefte'}</h2><div class="grid firstBooks">${books.map(bookTile).join('')}</div>`:''}
 ${ideaLinks()}
 <h2>Werkzeuge</h2>${tools()}`
}
const concepts={
 Elektro:['Stromkreis','In einem einfachen Stromkreis braucht der Strom einen durchgehenden Weg durch die Lampe und zurück zur Quelle. Ein offener Schalter unterbricht diesen Weg.','Zeichne den Weg mit dem Finger nach. An welcher Stelle müsstest du absetzen?'],
 Textil:['Kontrast','Ein helles Motiv auf dunklem Stoff hebt sich deutlich ab. Diesen Unterschied zwischen Motiv und Hintergrund nennt man Kontrast.','Lege ein weißes Papierdreieck auf hellen und dunklen Stoff. Auf welchem erkennst du die Spitze aus zwei Schritten Entfernung?'],
 Holz:['Auflage','Die Enden einer Brücke ruhen auf zwei Auflagen. Die freie Strecke dazwischen heißt Spannweite. Ein gefaltetes Blatt biegt sich oft weniger durch als ein flaches.','Lege ein Blatt über zwei flache Klötze auf dem Tisch. Falte das Blatt wie einen Fächer. Wie verändert sich der Durchhang bei gleicher Spannweite?'],
 Audio:['Nachhall','Schall wird an Wänden zurückgeworfen. Deshalb kannst du ein Geräusch noch kurz hören, wenn es schon aufgehört hat. Das heißt Nachhall.','Raschle kurz mit Papier und halte es dann still. Wie lange hörst du noch etwas? Vergleiche zwei Plätze, ohne etwas aufzunehmen.'],
 Medien:['Bildausschnitt','Der Bildausschnitt legt fest, was von einer Szene zu sehen ist. Eine Nahaufnahme zeigt Details, eine Totale auch die Umgebung.','Zeichne einen Becher auf einem Tisch zweimal. Zeige einmal den ganzen Tisch und einmal nur den Henkel. Woran erkennst du den Ort?']
}
function studyWorkshop(){
 const [term,idea,task]=concepts[work]
 const g=workshopGuide()
 const example=g.steps[work==='Holz'?3:0]
 // Kontrast und Bildausschnitt erkennt man nur im direkten Vergleich.
 const pair=['Textil','Medien'].includes(work)
 return heading(names.Academy+' / '+term,brief[work][1])+`<section class="studyView"><div>
 <p>${idea}</p><h2>Probiere es aus</h2><p>${task}</p>
 <button class="primary" data-click="openGuide('${g.id}')">Zum Heft · ${esc(g.title)} →</button></div>
 ${pair?`<div class="twoViews">${[false,true].map(b=>`<figure>${probeImage(b)}<figcaption>${probes[work][b?2:1]}</figcaption></figure>`).join('')}</div>`:`<figure>${illustration(example)}<figcaption>${esc(g.title)} · ${esc(example.title)}</figcaption></figure>`}</section>
 <p class="notice">${esc(g.safety)}</p>`
}

// Zwei Ansichten je Versuch. Das Umschalten ändert nur die Darstellung.
const probes={
 Digital:['Wie viele Lagen tragen die blaue Fläche?','Stapel','Auseinander'],
 Elektro:['Wann leuchtet die Lampe?','Offen','Geschlossen'],
 Textil:['Auf welchem Stoff erkennst du die weiße Spitze besser?','Hell','Dunkel'],
 Holz:['Wo liegt das Papier auf den Klötzen auf?','Flach','Gefaltet'],
 Audio:['Wann hörst du längere Pausen zwischen den Tönen?','Folge A','Folge B'],
 Medien:['Was fehlt, wenn du nur den Henkel zeigst?','Totale','Nahaufnahme']
}
function probeImage(b){
 const svg=(alt,body)=>`<svg viewBox="0 0 320 158" role="img" aria-label="${alt}">${body}</svg>`
 if(work==='Elektro')return stepArt.virtualCircuit(b)
 if(work==='Digital'){
  const gap=b?11:0
  return svg(b?'Drei gelbe Lagen unter einer blauen, mit Abstand gezeigt.':'Drei gelbe Lagen tragen eine blaue Decklage.',
   [0,1,2,3].map(i=>`<g transform="translate(0 ${104-i*(14+gap)})" stroke="#1b3245" stroke-width="1.6" stroke-linejoin="round">
    <path d="M56 0l44 -23h164v14l-44 23H56Z" fill="${i===3?'#4799da':'#ffbd13'}"/>
    <path d="M56 0l44 -23h164L220 0Z" fill="${i===3?'#86c9ff':'#ffdf80'}"/>
    <path d="M220 0v14l44 -23v-14Z" fill="#192e432e"/></g>`).join(''))
 }
 if(work==='Textil')return svg('Weißes Dreieck auf '+(b?'dunklem':'hellem')+' Gewebe.',`
  <pattern id="weave${b?2:1}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M2 0V8" stroke="#fff" opacity=".21" stroke-width="2"/></pattern>
  <rect x="54" y="12" width="212" height="134" rx="4" fill="${b?'#733555':'#efdee6'}"/>
  <rect x="54" y="12" width="212" height="134" fill="url(#weave${b?2:1})"/>
  <path d="M64 22H256V136H64Z" stroke="#aa708a" fill="none" stroke-dasharray="6 4" stroke-width="2"/>
  <path d="M160 35L215 120H105Z" fill="white"/>`)
 if(work==='Holz')return svg('Das '+(b?'gefaltete':'flache')+' Blatt liegt an beiden Enden auf.',`
  <g stroke="#223447" stroke-width="2" fill="#dca46e" stroke-linejoin="round">
  ${[30,230].map(x=>`<g transform="translate(${x} 82)"><path d="M0 0l18 -15H78V33L60 48H0Z"/><path d="M60 48V0L78 -15V33Z" fill="#ab704c"/><path d="M0 0H60L78 -15H18Z" fill="#ffdb9c"/></g>`).join('')}
  <path d="M42 82L78 51H304L268 82Z" fill="#ffcf61"/>
  ${b?[0,1,2].map(n=>`<path transform="translate(${n*12} ${-n*10})" d="M42 82l6 -25H274l-6 25Z" fill="#ffc000"/>`).join(''):''}
  <path d="M90 105v10m0 -5H230m0 -5v10" fill="none" stroke="#145bc4"/></g>`)
 if(work==='Audio')return svg('Vier Töne mit '+(b?'langen':'kurzen')+' Pausen.',`
  <path d="M20 79H300" stroke="#8098a9" stroke-width="2"/>
  ${[0,1,2,3].map(i=>`<path transform="translate(${34+i*(b?82:40)} 79)" d="M-12 0v-12v24M-6 8v-40v64M0 16v-67v102M6 22v-52v60M12 12v-24" stroke="#087469" stroke-width="4" stroke-linecap="round"/>`).join('')}`)
 return svg(b?'Nur der Henkel und ein Teil der Tasse sind im Bild.':'Die ganze Tasse steht auf einem Tisch.',`
  <clipPath id="crop${b?2:1}"><rect x="38" y="8" width="244" height="142" rx="5"/></clipPath>
  <g clip-path="url(#crop${b?2:1})"><rect x="38" y="8" width="244" height="142" fill="#e1def2"/>
  <g transform="${b?'translate(-465 -146) scale(3)':''}" stroke="#26364a" stroke-width="2.5">
  <path d="M38 85H282V160H38Z" fill="#dca46e"/>
  <path d="M186 61C237 48 233 99 180 95" stroke-width="12" fill="none" stroke="#7051a2"/>
  <path d="M103 42L111 110Q148 128 185 110L193 42Z" fill="#9774bd"/>
  <ellipse cx="148" cy="42" rx="45" ry="11" fill="white"/></g></g>
  <rect x="38" y="8" width="244" height="142" rx="5" stroke="#24384b" stroke-width="3" fill="none"/>`)
}
function probe(){
 const [,a,b]=probes[work]
 return `<figure class="probe"><div aria-live="polite">${probeImage(false)}</div>
 ${work==='Audio'&&!window.AudioContext?'<small>Ohne Ton · Klopfe die vier Striche leise nach.</small>':''}<figcaption>${[a,b].map((label,i)=>`<button aria-pressed="${!i}" data-click="setProbe(this,${!!i})">${label}</button>`).join('')}</figcaption></figure>`
}
let rhythmContext,rhythmNotes=[]
function setProbe(button,b){
 const panel=button.closest('figure')
 panel.firstElementChild.innerHTML=probeImage(b)
 panel.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===button))
 if(work!=='Audio'||!window.AudioContext)return
 try{
  const c=rhythmContext??=new AudioContext()
  c.resume().catch(()=>{panel.firstElementChild.textContent='Ton gesperrt. Klopfe den Rhythmus leise nach.'})
  rhythmNotes.forEach(n=>n.stop())
  rhythmNotes=[0,1,2,3].map(i=>{
   const note=c.createOscillator(),gain=c.createGain(),t=c.currentTime+.03+i*(b ? .5 : .245)
   note.frequency.value=520
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(.065,t+.01)
   gain.gain.exponentialRampToValueAtTime(.0001,t+.14)
   note.connect(gain).connect(c.destination)
   note.start(t);note.stop(t+.15)
   return note
  })
 }catch{panel.firstElementChild.insertAdjacentHTML('beforeend','Ohne Ton · Klopfe die vier Striche leise nach.')}
}
function resumeProject(){editProject(recent())}
// Die Fotobox ist eine eigene Seite in fotobox/. Sie speichert nichts und kennt keine Projekte.
function photoBoxInvitation(){
 if(work!=='Medien')return ''
 return `<a class="keyInvite fotobox" href="fotobox/index.html">${stepArt.photoBox()}
 <span><span class="label">Greenscreen</span><strong>Fotobox</strong>
 <small>Mach ein Foto und such dir aus, wo du stehst.</small></span>
 <span class="keyAction">Fotobox öffnen →</span></a>`
}
