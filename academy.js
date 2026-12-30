const lessons=[
 ['Schicht für Schicht','Stapele gelochte Blätter. Ein Slicer zerlegt ein Modell in solche Schichten und plant die Bahnen.'],
 ['Gerät und Sicherheit','Finde in der Zeichnung die heißen und die beweglichen Teile. Besprich mit der Aufsicht, wie du bei einer Störung Hilfe holst.'],
 ['Erste Schicht vergleichen','Zeichne den Anhänger und vergleiche ihn mit der untersten Schicht in der Vorschau.'],
 ['Modelle untersuchen','Wähle eine Modellidee. Was musst du prüfen, bevor du eine Vorlage ändern darfst?'],
 ['Druck vorbereiten','Vergleiche in der Vorschau die Größe mit deiner Skizze. Zeige der Lehrkraft die erste und letzte Schicht.'],
 ['Remix','Remix heißt, du änderst etwas, das es schon gibt. Mach den Anhänger länger, ohne das Loch zu verschieben.'],
 ['Fehlersuche','Finde im Bild die Stelle, an der etwas fehlt. Sag, was du siehst. Rate noch nicht, woran es liegt.'],
 ['Eigene Erfindung','Skizziere einen kleinen Alltagshelfer und teste seine Form zuerst aus Papier.']
]
const devices=['A1 mini','H2D']
const practical=['Modell und Maße erklärt','Loch in Boden und Deckfläche gezeigt','Stopp und Hilfe durch die Aufsicht erklärt']
// Im Führerschein zählt das Gerät, das gerade offen ist.
function track(){
 if(page==='Fuehrerschein'&&devices.includes(license?.name))return license.name
 return store.track==='H2D'?'H2D':'A1 mini'
}
function checks(device=track()){return (device==='H2D'?store.h2checks:store.academy)||{}}
function ready(device){return lessons.every((_,i)=>checks(device)[i]===true)}
function exam(device){
 const record=store.exams?.[device]
 if(record?.date&&practical.every((_,i)=>record.observed?.[i]===true))return record
 if(record?.pending===true||(!record&&store.request===device))return {pending:true}
 return {}
}
function passOverview(){
 const legacy=['3D-Druck',...devices].filter(k=>store.passes[k]).map(k=>
  `<p>Alteintrag · ${k} · ${esc(store.passes[k])} ${k==='3D-Druck'?esc([store.examDevice,store.examDate].filter(x=>typeof x==='string').join(' · ')):''} · Nachweis erneut prüfen.</p>`).join('')
 return `<p>Nur lokale Demo · Keine Gerätefreigabe</p>${devices.map(device=>{
  const r=exam(device)
  return `<div class="listitem"><strong>${device}</strong><div>3D-Druck · ${r.date?'Kompetenz bestätigt · '+esc(r.date):r.pending?'Prüfung angefragt':'Noch nicht bestätigt'}
   ${r.date?`<p>${practical.join(' · ')}</p>`:''}</div></div>`
 }).join('')}${legacy}${store.request===true?'<p>Alte Anfrage ohne Gerät. Öffne im Geräteführerschein „Üben“ und frage dort erneut an.</p>':''}`
}
function requestForms(){
 return devices.map((device,i)=>!exam(device).pending?'':`<section class="notice">
 <h2>3D-Druck · ${device} · Prüfung angefragt</h2>
 ${!ready(device)?'<p>Selbstchecks unvollständig. Bitte im Geräteführerschein unter „Üben“ ergänzen.</p>':`<form class="practical" data-submit="assessment(true,${i},this)">
 <p>Nur nach eigener Beobachtung vor Ort bestätigen. Keine Gerätefreigabe.</p>
 ${practical.map((label,j)=>`<label class="row"><input type="checkbox" name="criterion${j}" required>${label}</label>`).join('')}
 <button>Praktische Kompetenz bestätigen</button></form>`}</section>`).join('')
}
function assessment(confirm,index=devices.indexOf(track()),form){
 const device=devices[index]
 if(!device||!ready(device)||exam(device).date)return
 let result
 if(confirm){
  if(role!=='Lehrkraft'||!exam(device).pending||!form?.isConnected)return
  const observed=practical.map((_,j)=>form.elements['criterion'+j]?.checked===true)
  if(!observed.every(Boolean))return
  result={date:today(),observed}
 }else{
  if(role!=='Lehrkraft'||device!==track()||exam(device).pending)return
  result={pending:true}
 }
 if(!saveLearningState({exams:{...store.exams,[device]:result},request:store.request===device||store.request===true?false:store.request}))return
 render()
 $('#main').focus()
}
function academy(){
 return heading(names.Academy,'Geräte kennenlernen','Such dir ein Gerät aus. Du lernst es Station für Station kennen, bevor du daneben stehst.')+passInvite()+
  '<div class="notice">Bleib von den Geräten fern. Nur geschulte Erwachsene bedienen sie nach örtlicher Freigabe.</div>'
}
// Die acht Übungen zum 3D-Druck sind eine Station im Führerschein der beiden Drucker.
// Die Häkchen liegen weiter dort, wo sie immer lagen, getrennt für A1 mini und H2D.
function passExercises(){
 const device=track(),count=lessons.filter((_,i)=>checks()[i]===true).length
 return `<div class="row"><h2>Übe ohne Drucker</h2><span class="spacer"></span><strong role="status">${count} von 8 geschafft</strong></div>
 <p>Dafür reichen Papier und die Vorschau. Fang an, womit du willst.</p>
 <div class="stations">${lessons.map(([title,text],i)=>`<section><h3>${i+1} · ${title}</h3><p>${text}</p>
 <div class="row"><button data-click="exercise(${i})" aria-label="Aufgabe öffnen · ${title}">Aufgabe öffnen</button>
 <label class="row"><input aria-label="Übung ${i+1} geschafft" type="checkbox" ${checks()[i]===true?'checked':''} data-change="markLesson(${i},this.checked)">Geschafft</label></div></section>`).join('')}</div>
 ${role==='Lehrkraft'?examPanel(device,exam(device),count):''}`
}
// Der praktische Nachweis gehört zum zurückgestellten Maker Pass und steht nur bei der Lehrkraft.
function examPanel(device,r,count){
 return `<section class="panel" id="exam" tabindex="-1"><h2>Praktischer Nachweis · ${device}</h2>
 <p>Das Kind erklärt Modell und Maße, zeigt das Loch in der ersten und letzten Schicht und sagt, wann es stoppt und Hilfe holt.</p>
 ${r.date?'Kompetenz bestätigt · '+esc(r.date):r.pending?'Prüfung angefragt'+(count<8?' · Ergänze die fehlenden Selbstchecks.':''):`<p>Dafür müssen alle acht Selbstchecks abgehakt sein. Bestätigt wird danach im Maker Studio.</p><button class="primary" ${count===8?'':'disabled'} data-click="assessment(false)">Prüfung vormerken</button>`}</section>`
}
function markLesson(i,checked){
 saveLearningState({[track()==='H2D'?'h2checks':'academy']:{...checks(),[i]:checked}})
 render()
 document.querySelectorAll('.stations input')[i].focus()
}
function openIdeas(){
 showTask('modelIdeas')
}
function exercise(i){
 const path=track()
 const tasks=[
 ['Lege drei gelochte Blätter aufeinander. Verschiebe nur das mittlere Blatt.','Wann kannst du durch alle drei Löcher sehen?','key5'],
 [path==='H2D'?'Zeig in der Zeichnung auf die beiden Düsen, die Druckplatte und die Tür. Frag die Aufsicht nach der Türregel: Wann bleibt die Tür zu?':'Zeig in der Zeichnung auf die heiße Düse und auf die Platte, die nach vorn und hinten fährt. Die Baufläche ist offen. Darum hältst du Abstand.','Kannst du sagen, was heiß wird, was sich bewegt und wen du bei einer Störung rufst?'],
 ['Zeichne den Anhänger auf Papier. Vergleiche das Loch mit dem Boden in der Vorschau.','Bleibt das Loch in der Vorschau und in deiner Skizze an derselben Stelle frei?','key0'],
 ['Wähle eine Geschenkidee. Suche mit der Lehrkraft nach der Originalseite.','Findest du Urheber, Lizenz und die Erlaubnis zum Ändern? Fehlt etwas, bleibt es eine Idee.'],
 ['Vergleiche deine Skizze mit „Modell“, „Boden“ und „Deckfläche“ in der Vorschau.','Stimmen die Maße von 50 × 20 × 4 mm? Bleibt das Loch oben und unten frei?'],
 ['Verlängere deine Skizze nur rechts um 10 mm. Lass das Loch an seinem Platz.','Miss nach. Die Länge ist jetzt 60 mm. Links bleiben 4 mm bis zum Loch.','size'],
 ['Suche in den Bahnen eine Lücke. Zeichne die Stelle ab.','Kannst du die Stelle zeigen, ohne schon eine Ursache zu nennen?','gap'],
 ['Zeichne einen kleinen Helfer von oben und von der Seite. Falte ein Papiermodell.','Zeige an deinem Modell, was hineinpasst. Was müsstest du ändern?']
 ]
 const [task,check,image]=tasks[i]
 const links={3:['openIdeas()','Modellideen ansehen'],5:["openGuide('key')",'Anhänger gestalten'],6:["go('Lab')",'Forschen'],7:['newProject()','Projekt planen']}
 show(`<div class="label">${path} · Übung ${i+1}</div><h2>${lessons[i][0]}</h2>
 <p class="notice">Nur Bilder und freigegebene Proben. Bleib vom Gerät fern. Keine Datei senden.</p>
 ${image||i===1?`<div class="stationArt">${image?figureImage(image):machine(licenses.find(l=>l.name===path),false)}</div>`:''}<p>${task}</p>
 ${[2,4].includes(i)?slicerView(i===2?2:0):''}
 <p><b>Prüfe selbst</b> · ${check}</p>
 <div class="row stationNav">${links[i]?`<button data-click="${links[i][0]}">${links[i][1]}</button>`:''}
 <button data-click="closeDialog()">Alle Übungen</button>
 ${i<7?`<button class="primary" data-click="exercise(${i+1})">Nächste Übung →</button>`:role==='Lehrkraft'?`<button data-click="closeDialog();focusOn('#exam')">Zum Nachweis</button>`:''}</div>`)
 if($('#modal .compare'))$('#modal .compare').open=true
 $('#modal .dialogBar button').focus()
}
