// Werkstatt, Kennung, Versuch. Wo es eine Bauidee gibt, folgen Aufgabe, Titel, Ergebnisart und was man dafür braucht.
const boards=[
 ['Digital','D01','Füllmuster','Baue aus Papier einen leichten Stifthalter, der mit drei Stiften stehen bleibt.','Stifthalter aus Papier bauen','object','paper'],
 ['Textil','T01','Stoffproben'],
 ['Audio','A01','Raumklang'],
 ['Medien','M01','Lichtwinkel','Plane einen Stop-Motion-Clip mit eigenen Papierfiguren ohne Personen im Bild.','Film mit Papierfiguren planen','paper','paper'],
 ['Holz','H01','Maserung','Plane eine Brücke aus vorbereiteten Holzklötzen ohne Kleber. Prüfe mit der Aufsicht die Auflagen am Tisch.','Brücke aus Holzklötzen planen','paper','shop'],
 ['Elektro','E01','Leitfähigkeit','Plane im Simulator eine Anzeige mit zwei unterscheidbaren Lichtsignalen.','Zwei Lichtsignale im Simulator planen','screen','screen']
]
// Versuche stehen unter „Forschen“, die Bauideen derselben Werkstatt unter „Anwenden“.
function workshopTrials(){
 return '<div class="grid">'+boards.map(([area,id,name],i)=>{
  if(work!=='Alle'&&work!==area)return ''
  const {question,task,variable,fixed}=setup(id)
  const wall=specimens.findIndex(s=>s[0]===id)
  return `<article class="panel work" id="versuch-${id}" tabindex="-1" style="--accent:${W.find(w=>w[0]===area)[3]}">
  <div class="label">${W.find(w=>w[0]===area)[1]} · Versuch ${id}</div><h3>${name}</h3>
  <div class="missionTask">${missionPicture(id)}<p><b>${question}</b></p></div><p>${task}</p>
  <div class="trial"><p><b>Ändere nur</b>${variable}</p><p><b>Gleich bleibt</b>${fixed}</p></div>
  <div class="row"><button data-click="planBoard(${i},true)">Als Projekt planen</button>
  <button class="primary" data-click="researchStart('${id}','${name}','${area}')">Beobachtung notieren</button>
  <button data-click="missionSheet('${id}','${name}')">Missionskarte</button>
  ${wall<0?'':`<button data-click="board(${wall})">Musterwand${wallState(id)&&' · '+wallState(id)}</button>`}</div></article>`
 }).join('')+'</div>'
}
function planBoard(i,lab){
 const [area,id,name,idea,title]=boards[i],m=setup(id)
 newProject(lab?id+' · '+name:title)
 const f=$('#projectForm').elements
 f.work.value=area
 f.idea.value=lab?`${m.question} ${m.task} Ändere nur · ${m.variable}. Gleich bleibt · ${m.fixed}.`:idea
 f.next.value=lab?'Vermute zuerst, was sich ändert. Vergleiche A und B und erkläre deinen Schluss.':boardIdeas[id][1]
}
const candidates=[
 ['Kreisel','Versetze die Masse nach außen. Welcher dreht länger?','Symmetrie und Spitze'],
 ['Taschentangram','Lege ein Tier aus sieben Teilen.','Kanten und Vollständigkeit'],
 ['Schiebelabyrinth','Finde einen Weg ohne Sackgassen.','Bewegungsfreiheit des Schiebers'],
 ['Lesedrache','Gestalte ein Lesezeichen mit Flügeln.','Dicke und Kanten am Papier'],
 ['Kabeltier','Entwirf eine Halterung für ein loses Musterkabel.','Passung ohne Quetschen'],
 ['Würfelturm','Staple gleiche Bausteine zu einer Treppe.','Planheit und Standfestigkeit'],
 ['Geheimdose','Verpacke eine kleine Nachricht.','Deckelspiel'],
 ['Drehscheibe','Kombiniere zwei Symbole zu einer Geschichte.','Abstand am Drehpunkt'],
 ['Schattentier','Projiziere mit einer Taschenlampe einen Schatten.','Erkennbarkeit der Silhouette'],
 ['Zahnradpaar','Markiere einen Zahn. Wie oft dreht sich das zweite Rad?','Spiel und Fingerschutz'],
 ['Steckfigur','Tausche bei zwei Tieren die Ohren.','Steckbreite'],
 ['Namensschild','Verschenke einen Aufsteller mit Fantasienamen.','Lesbarkeit und Standfläche']
]
function queueIdea(i){
 const [title,goal,test]=candidates[i]
 newProject(title)
 $('#projectForm').elements.work.value='Digital'
 $('#projectForm').elements.idea.value=goal+' Modell-URL, Urheber und Lizenz noch offen.'
 $('#projectForm').elements.next.value='Vorprüfung mit der Lehrkraft · '+test+'. Erst die Quelle und Nutzungsrechte klären.'
}
function ideas(){
 return `<p>Wähle eine Idee für dein Projekt. Vor einer Nutzung prüft die Lehrkraft die Originalseite und die Rechte, danach Maße, Geräteprofil, Material und eine Probe. Keine Druckdatei und kein Platz in einer Warteschlange.</p>
 <div class="grid">${candidates.map(([title,goal,test],i)=>`<button class="tile" id="modell-${i}" data-click="queueIdea(${i})"><span class="num">Digitale Fertigung · ungeprüft</span><strong>${title}</strong><p>${goal}</p>Prüfen · ${test}<p>Modell-URL, Urheber und Lizenz offen.</p></button>`).join('')}</div>
 <p>Keine lokal geprüften Modelle. Die externe Sammlung ist ungeprüft. <button data-click="launch('MakerWorld')">MakerWorld öffnen ↗</button></p>`
}
// Titel, Werkstatt, Aufgabe, Prüfung, Tipp, Ergebnisart, was man braucht, früherer Titel. Die Nummer bleibt fest.
const puzzles=[
 ['Kartenständer unter 5 Gramm planen','Digital','Entwirf einen Kartenständer mit höchstens 5 g laut Vorschau.','Nutze dasselbe Profil für zwei Entwürfe. Vergleiche die Gesamtmasse inklusive Hilfsstrukturen, ohne zu drucken.','Wo lässt sich Material entfernen, ohne den Fuß zu verkürzen?','screen','screen','5-Gram'],
 ['Lasche passend machen','Digital','Passe eine Lasche von 20 mm Breite in einen Kartonschlitz ein.','Teste drei Schlitzbreiten an vorbereiteten Mustern ohne Kraft. Notiere die kleinste passende Breite oder „keiner passt“.','Beginne mit einem deutlich breiteren Schlitz.','paper','paper','Make It Fit'],
 ['Papierbrücke belasten','Holz','Überbrücke 15 cm mit zwei Papierblättern zwischen flachen Holzklötzen auf dem Tisch.','Nur mit Aufsicht. Lege einzeln höchstens zehn Papierchips auf. Stoppe bei der ersten sichtbaren Durchbiegung und notiere die Anzahl. Keine schweren Lasten.','Falte ein Blatt wie eine Ziehharmonika.','paper','shop','Strongest Bridge'],
 ['Drucken ohne Stützen planen','Digital','Richte einen Entwurf so aus, dass er ohne Stützen auskommt.','Vergleiche in zwei Vorschauen die Stützmenge und prüfe jede neue Insel. Kein Druck.','Welche bisher senkrechte Fläche eignet sich als Boden?','screen','screen','Zero Supports'],
 ['Druckfehler aufklären','Digital','Finde zwei mögliche Erklärungen für einen Fehler an einer kalten Probe.','Belege jede Erklärung mit einem sichtbaren Merkmal. Formuliere einen Vergleich, der sie unterscheiden würde.','Zeichne den Fehler vergrößert.','paper','shop','Failure Detective'],
 ['Turm aus einem Blatt bauen','Alle','Baue aus einem Blatt ohne Kleber einen frei stehenden Turm.','Miss die Höhe nach zehn Sekunden auf dem Tisch. Wiederhole mit anderer Faltung.','Probiere eine breite Basis.','paper','paper','One Sheet'],
 ['Geräuschkino','Audio','Erzähle eine Geschichte mit drei selbst erzeugten Geräuschen. Zeichne zu jedem Geräusch ein Bild.','Misch die Bilder. Spiele die drei Geräusche leise und ohne Stimmen vor. Legt eine zweite Person die Bilder in die richtige Reihenfolge?','Klingen zwei Geräusche ähnlich? Ändere bei einem den Rhythmus und probiere es noch einmal.','show','paper','']
]
const challengesById=[
 ['Wie verändert eine Aussparung die Masse?','Aussparung','Profil, Standfläche und Material'],
 ['Ab welcher Breite passt die Lasche?','Schlitzbreite','Lasche und Karton'],
 ['Welche Faltung trägt mehr Papierchips?','Faltung','Spannweite, Papier und Chips'],
 ['In welcher Lage sind weniger Stützen nötig?','Ausrichtung','Modell und Profil'],
 ['Welche Erklärung passt zum sichtbaren Fehler?','vermutete Ursache im Vergleichsplan','Modell und Fehlerstelle'],
 ['Wie hoch steht der Turm nach zehn Sekunden?','Faltung','Blattformat, Aufstellfläche und Zeit'],
 ['Welcher Rhythmus hilft beim Zuordnen?','Rhythmus','Bilder, Geräusche und Reihenfolge']
]
function challenges(){
 return '<div class="grid">'+puzzles.map(([t,w,goal,test,hint,kind,need],i)=>(work==='Alle'||w==='Alle'||w===work||i===6&&work==='Medien')&&fits(need)?`<section class="panel puzzle" id="challenge-${i}" tabindex="-1">${i===6?figureImage('soundscape'):''}
 <div class="label">${i===6?'Tonstudio + Medienstudio':w==='Alle'?'Alle Werkstätten':W.find(a=>a[0]===w)[1]} · ${kinds[kind]}</div><h3>${t}</h3><p>${goal}</p><p><b>Prüfe selbst</b> · ${test}</p>
 <details><summary>Tipp anzeigen</summary><p>${hint}</p></details>
 <div class="row"><button data-click="puzzle(${i})">Versuch planen</button><button data-click="puzzle(${i},true)">Vergleich einreichen</button></div></section>`:'').join('')+'</div>'
}
function puzzle(i,send=false){
 const [title,area,goal,test]=puzzles[i]
 const [question,variable,settings]=challengesById[i]
 const primary=area==='Alle'?(work==='Alle'?'Holz':work):area
 if(send){
  submission(title,primary,-1,{question,variable,settings,task:goal+' '+test,challenge:i})
  return
 }
 newProject(title)
 const f=$('#projectForm')
 jointProject(f,primary,i===6?'Medien':'')
 f.elements.idea.value=goal+' '+test
 f.elements.next.value=question+' Ändere nur · '+variable+'. Gleich bleibt · '+settings+'.'
}

// „Anwenden“: zuerst Hefte, dann kurze Ideen, dann Challenges. Jede Aufgabe hat genau diesen einen Platz.
const needs={alles:'Alles',paper:'Papier und Kleinteile',screen:'Computer oder iPad',shop:'Werkstatt mit Aufsicht'}
const bookNeeds={key:'shop',bag:'shop',holder:'screen',light:'screen',audio:'screen',video:'screen',greenscreen:'screen',vinyl:'paper',woodsign:'paper',bridge:'paper'}
let have='alles'
let openParts=[]
function fits(need){return have==='alles'||need===have}
function filterHave(value){
 have=value
 render()
 $('.haveFilter [aria-pressed=true]').focus()
}
function projectsPage(){
 const here=area=>work==='Alle'||area===work
 const books=guides.filter(g=>here(g.work)&&(have==='alles'||bookNeeds[g.id]===have))
 const small=shortIdeas()
 const parts=[
  ['ideen','Kurze Ideen','Kleine Aufgaben ohne langes Heft.',small.length,small.map(ideaTile).join('')],
  ['challenges','Challenges','Knobeln, vergleichen und die Lösung einreichen.',puzzles.filter((p,i)=>(here(p[1])||p[1]==='Alle'||i===6&&work==='Medien')&&fits(p[6])).length,`<p>Teste mit der Aufsicht. Was du anfängst, findest du unter „Forschen“ wieder.</p>${challenges()}`],
  ['modelIdeas','Modelle für den 3D-Druck','Zwölf Ideen, noch ungeprüft. Die Lehrkraft schaut zuerst.',here('Digital')&&fits('shop')?candidates.length:0,ideas()]
 ]
 return heading(names.Projects,'Was möchtest du bauen?')+`
 <div class="pillrow haveFilter" role="group" aria-label="Was habe ich gerade da?"><b>Was habe ich gerade da?</b>${Object.entries(needs).map(([id,label])=>`<button class="${have===id?'active':''}" aria-pressed="${have===id}" data-click="filterHave('${id}')">${label}</button>`).join('')}</div>
 <h2 id="hefte">Hefte · ${books.length}</h2>${books.length?`<div class="grid bookShelf">${books.map(bookTile).join('')}</div>`:`<p class="empty">Dafür gibt es hier noch kein Heft. Schau bei den Ideen darunter oder <button data-click="filterHave('alles')">zeig alles</button></p>`}
 ${parts.map(([id,title,text,count,body])=>count?`<details class="shelfPart" id="${id}" ${openParts.includes(id)||have!=='alles'?'open':''}><summary><h2>${title} · ${count}</h2><span>${text}</span></summary><div class="${id==='ideen'?'quickWork':''}">${body}</div></details>`:'').join('')}`
}
// Von anderen Seiten zu einer Aufgabe springen. Der passende Teil geht dabei auf.
function showTask(part,id=''){
 have='alles'
 openParts=[part]
 // Aus der Suche kann das Ziel in einer anderen Werkstatt liegen.
 if(id&&work!=='Alle'&&!(part==='ideen'?shortIdeas(true).some(x=>x.id===id&&x.area===work):part==='challenges'?['Alle',work].includes(puzzles[id.split('-')[1]][1])||id==='challenge-6'&&work==='Medien':work==='Digital'))work='Alle'
 go('Projects')
 const target=(id&&document.getElementById(id))||document.getElementById(part)?.querySelector('summary')
 if(!target)return
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'center'})
}
