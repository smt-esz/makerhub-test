// Titelseite und Schlussseite für jedes Heft. Beide liegen außerhalb der
// Schrittzählung, damit gespeicherte Positionen und alte Links stimmen.
const kinds={
 object:'Werkstück',
 paper:'Papierprobe',
 screen:'Modell am Bildschirm',
 file:'Datei zum Abspielen',photo:'Foto',show:'Zum Vorführen'
}
const covers={
 key:{kind:'object',
  hand:'Deinen eigenen Schlüsselanhänger, 50 mm lang, mit Ring.',
  adult:'Ab Schritt 2 im 3D-Programm. Bei Schritt 10 und 11 bedient nur die Aufsicht den Drucker. Du schaust zu.',
  checks:['Das Loch geht von oben bis unten durch.','Deine vier Messwerte stehen neben den geplanten Maßen.','Der Ring dreht sich frei im Loch.'],
  next:['holder','light']},
 holder:{title:'Kartenhalter am Bildschirm bauen',kind:'screen',
  hand:'Ein Modell am Bildschirm. Du siehst darin, wie tief eine Karte im Schlitz steht. Gedruckt wird in diesem Heft nichts.',
  adult:'Ab Schritt 3, wenn du im 3D-Programm arbeitest.',
  checks:['Der Fuß misst 60 × 24 × 12 mm.','Der Schlitz ist oben offen und 8 mm tief.','Unter dem Schlitz bleiben 4 mm Boden.'],
  next:['key','woodsign']},
 vinyl:{title:'Bergmotiv auf Papier planen',kind:'paper',
  hand:'Zwei beschriftete Blätter mit deinem Bergmotiv, ein Original und eine Spiegelprobe. Folie schneiden und aufpressen gehört nicht zu diesem Heft.',
  adult:'Bei Schritt 5 am PC. Bei Schritt 6 zeigst du beide Blätter vor. Ob später mit Folie gearbeitet wird, entscheidet die Aufsicht.',
  checks:['Der Umriss ist geschlossen.','Im Original liegt die hohe Spitze links.','In der Spiegelprobe liegt die hohe Spitze rechts.'],
  next:['bag','woodsign']},
 woodsign:{title:'Wegweiser auf Papier planen',kind:'paper',
  hand:'Eine Papierprobe in echter Größe, 100 × 60 mm, und eine Datei mit dem Pfeil. Gesägt wird in diesem Heft nichts.',
  adult:'Bei Schritt 4 für das Holzmuster, bei Schritt 5 am PC und bei Schritt 6 zum Vorzeigen.',
  checks:['Die lange Kante misst 100 mm.','Rundum bleiben 8 mm Rand frei.','Die Pfeilspitze zeigt zum vereinbarten Ziel.'],
  next:['bridge','vinyl']},
 bag:{kind:'object',
  hand:'Deinen eigenen Stoffbeutel mit einem Bergmotiv aus Filz, von Hand aufgenäht.',
  adult:'Bei Schritt 5 zum Vorzeigen. Ab Schritt 7 immer, weil du mit Schere und Nadeln arbeitest.',
  checks:['Alle fünf Nadeln stecken wieder im Nadelkissen.','Der Beutel geht ganz auf.','Das Motiv hält rundum fest.'],
  next:['vinyl','audio']},
 bridge:{title:'Papierbrücken vergleichen',kind:'paper',picture:3,
  hand:'Zwei Papierbrücken, eine glatt und eine gefaltet, und einen Zettel mit deinen Ergebnissen.',
  adult:'Vor Schritt 1 besprecht ihr den Versuch. Bei Schritt 5 ist die Aufsicht dabei.',
  checks:['Beide Blätter lagen über derselben Lücke von 15 cm.','Zu jedem Blatt steht die Zahl der Chips auf dem Zettel.','Zu jedem Blatt steht dabei, warum du gestoppt hast.'],
  next:['video','woodsign']},
 audio:{title:'Geräuschrätsel aufnehmen',kind:'file',
  hand:'Eine Tondatei mit drei Papiergeräuschen, die andere erraten können.',
  adult:'Vor Schritt 3. Die Aufsicht zeigt dir das Aufnahmeprogramm und den Ordner für deine Datei.',
  checks:['Du hörst drei Geräusche nacheinander.','Dazwischen liegen zwei kurze Pausen.','Auf der Aufnahme ist keine Stimme.'],
  next:['video','bag']},
 video:{kind:'file',
  hand:'Einen Film von 30 Sekunden als Datei. Er zeigt, wie aus Papier eine Brücke wird.',
  adult:'Vor Schritt 2. Die Aufsicht zeigt dir die Kamera, das Schnittprogramm und den Ordner für deine Datei.',
  checks:['Der Film zeigt drei Bilder nacheinander.','Er endet bei 30 Sekunden.','Es sind keine Personen und keine Stimmen dabei.'],
  next:['audio','bridge']},
 light:{kind:'screen',
  hand:'Kein Werkstück. Du schaltest eine Lampe in einem Modell am Bildschirm und zeichnest beide Zustände auf.',
  adult:'Immer, bevor du echte Bauteile oder Stromquellen anfasst. Dieses Heft kommt ohne sie aus.',
  checks:['Deine Zeichnung zeigt den offenen Schalter mit Lücke.','Deine Zeichnung zeigt den geschlossenen Schalter ohne Lücke.','Du kannst sagen, wann die Lampe leuchtet.'],
  next:['key','audio']},
 greenscreen:{kind:'photo',revision:1,
  hand:'Ein Foto von dir an einem anderen Ort. Wenn du es sicherst, liegt es danach in den Fotos vom iPad.',
  adult:'Bei Schritt 2 und 3 zum Aufhängen und für die Lampen. Beim Fotografieren ist die Aufsicht dabei.',
  checks:['Vom grünen Tuch ist nichts mehr zu sehen.','Gesicht, Haare und Hände sind ganz drauf.','Alle auf dem Foto haben Ja gesagt.'],
  next:['video','audio']}
}
for(const g of guides){
 const c=covers[g.id]
 // Der frühere Name bleibt als Suchwort erhalten.
 if(c.title&&c.title!==g.title)g.formerly=g.title
 Object.assign(g,c,{revision:c.revision||(g.revision||1)+1})
}
// Lokale Baupläne haben keine eigene Titelseite. Sie bekommen vorsichtige Angaben.
function coverOf(g){
 if(covers[g.id])return g
 return {...g,kind:'',hand:g.goal,adult:'Vor jeder Umsetzung. Kläre den Plan zuerst mit der Aufsicht.',
  checks:g.steps.slice(-3).map(s=>s.check),next:[]}
}
function kindLabel(g){return g.kind?kinds[g.kind]:'Eigener Bauplan'}
function coverPicture(g){return g.kind==='object'&&stepArt.result(g.id)||illustration(g.steps[g.picture??g.steps.length-1])}
// Eine Kachel für Startseite, Werkstatt und Heftauswahl.
function bookTile(g){
 const w=W.find(w=>w[0]===g.work)
 return `<button class="tile work book" style="--accent:${w[3]}" data-click="openGuide('${g.id}')">${work==='Alle'?`<span class="num">${w[1]}</span>`:''}${coverPicture(g)}<strong>${esc(g.title)}</strong><p>${esc(g.goal)}</p><small>${g.steps.length} Schritte · ${kindLabel(g)}</small></button>`
}
function begun(g){return Number.isInteger(store.positions?.[g.id])&&bookState(g.id)!=='done'}

function coverAnswers(g){
 const c=coverOf(g),n=g.steps.length
 return [['Was habe ich am Ende in der Hand?',c.hand],
  ['Was brauche ich?',g.kit+'.'],
  ['Wo brauche ich eine erwachsene Person?',c.adult],
  ['Wie viele Schritte sind es?',n+(n===1?' Schritt':' Schritte')+'. Du kannst zwischendurch aufhören, dein Schritt bleibt in diesem Browser gemerkt.']]
}
function titlePage(){
 const n=resume(guide),again=begun(guide),state=bookState(guide.id)
 return heading('Heft · '+W.find(w=>w[0]===guide.work)[1],guide.title)+`
 <p class="notice stepLimit">${esc(stepLimit(guide.steps[0]))}</p>
 <section class="panel bookPage bookCover">
 <figure>${coverPicture(guide)}<figcaption>Ergebnis <b>${kindLabel(guide)}</b></figcaption></figure>
 <dl>${coverAnswers(guide).map(([q,a],i)=>`<div><dt>${q}</dt><dd>${esc(a)}${i===1&&guide.prerequisites.length?`<span>Vorher · ${esc(guide.prerequisites.join(' · '))}</span>`:''}</dd></div>`).join('')}</dl>
 <div class="row pageTurn">${state==='done'?`<span class="bookDone">✓ ${doneLine(findBook(store.projects,guide.id))}</span><button class="primary" data-click="again('${guide.id}')">Nochmal machen</button><button data-click="turn(0)">Schritte ansehen</button><button data-click="openNotes('${guide.id}')">Meine Notizen</button>`:
 `<button class="primary" data-click="turn(${n})">${again?'Weiter mit Schritt '+(n+1):'Mit Schritt 1 anfangen'} →</button>`}
 ${state===''||state==='planned'?`<button id="planBook" aria-pressed="${state==='planned'}" data-click="planBook()">${state?'✓ Vorgemerkt':'Nehme ich mir vor'}</button>`:''}
 ${again&&n?'<button data-click="turn(0)">Von vorn</button>':''}
 <button data-click="overview()">Übersicht</button><button data-click="printSteps()">A5-Heft</button></div>
 </section>`
}
// Häkchen bleiben beim Blättern stehen, werden aber nicht gespeichert.
const ticks={}
function ticked(g){return ticks[g.id]??=new Set()}
function allTicked(g){return ticked(g).size===coverOf(g).checks.length}
function checkState(){return allTicked(guide)?'Alles geprüft.':''}
function tickCheck(i,on){
 ticked(guide)[on?'add':'delete'](i)
 $('#allChecked').textContent=checkState()
 const button=$('#finishBook')
 if(!button)return
 button.disabled=!allTicked(guide)
 $('#finishHint').hidden=allTicked(guide)
}
function closingPage(){
 const c=coverOf(guide),n=guide.steps.length
 const next=c.next.map(id=>guides.find(g=>g.id===id)).filter(Boolean)
 const extras=bookExtras(guide),p=findBook(store.projects,guide.id),done=bookState(guide.id)==='done'
 return heading('Heft · '+W.find(w=>w[0]===guide.work)[1],guide.title)+`
 <p class="notice stepLimit">${esc(stepLimit(guide.steps.at(-1)))}</p>
 <section class="panel bookPage bookEnd">
 <div class="row"><b>Schluss</b><div class="spacer"></div><button data-click="turn(-1)">Titelseite</button><button data-click="printSteps()">A5-Heft</button><button data-click="overview()">Übersicht</button></div>
 <div class="step"><figure aria-label="Dein Ergebnis">${coverPicture(guide)}</figure>
 <div><h2>Prüfe dein Ergebnis</h2><ul class="finalChecks">${c.checks.map((t,i)=>`<li><label><input type="checkbox" ${ticked(guide).has(i)?'checked':''} data-change="tickCheck(${i},this.checked)">${esc(t)}</label></li>`).join('')}</ul>
 <p id="allChecked" role="status">${checkState()}</p>
 <p>Stimmt etwas nicht? Geh zurück zum passenden Schritt.</p>
 ${done?'':`<label class="lastNote">Schlussnotiz · freiwillig<textarea id="lastNote" maxlength="1800" data-input="keepDraft('${guide.id}/schluss',this.value)">${esc(drafts[guide.id+'/schluss']??p?.reflection??'')}</textarea></label>`}
 ${p?.logs.length?`<details class="myNotes"><summary>Meine Notizen · ${p.logs.length}</summary>${noteList(p)}</details>`:''}</div></div>
 <div class="row pageTurn"><button data-click="turn(${n-1})">← Zu Schritt ${n}</button><div class="spacer"></div>
 ${done?`<span class="bookDone">✓ ${doneLine(p)}</span><button class="primary" data-click="go('LEAF')">${names.LEAF} →</button>`:
 `<small id="finishHint" ${allTicked(guide)?'hidden':''}>Hake zuerst alles ab.</small><button id="finishBook" class="primary" data-click="finishBook()" ${allTicked(guide)?'':'disabled'}>✓ Fertig, abhaken</button>`}</div>
 <h2>So kannst du weitermachen</h2>
 <div class="onward"><p><b>Denk nach</b>${esc(guide.reflect)}</p><p><b>Ändere etwas</b>${esc(guide.remix)}</p>
 ${next.map(g=>`<a href="#/${work==='Alle'?'Alle':g.work}/Guide/${g.id}">${coverPicture(g)}<span><b>Nächstes Heft · ${kindLabel(g)}</b>${esc(g.title)}</span></a>`).join('')}</div>
 ${extras?`<h2>Noch mehr ausprobieren</h2><p>Das gehört nicht zur Aufgabe. Such dir aus, was dich interessiert.</p><div class="bookExtras">${extras}</div>`:''}
 </section>`
}
// Zusatzangebote stehen gesammelt am Ende. Jedes erscheint nur einmal.
function bookExtras(g){
 const studies=[...new Set(g.steps.map(s=>cutKinds[s.id]).filter(Boolean))].map(fabricationStudy)
 const key=g.steps.some(s=>s.id==='tag-6')
 const papers=role==='Maker'?[...new Set(g.steps.map(paperIndex).filter(i=>i>=0))].filter(paperReading):[]
 return studies.join('')+(key?slicerSequence()+slicerView():'')+
  (papers.length?`<div class="paperExtras"><h3>Übungen mit Papier</h3><div class="row">${papers.map(i=>`<button data-click="showPaper(${i})">${esc(paperReading(i)[1])}</button>`).join('')}</div></div>`:'')
}
function printCover(g){
 const answers=coverAnswers(g)
 return `<section class="spread printCover"><b class="folio">${esc(g.title)} · R${g.revision} · Entwurf · Titelseite</b>
 <h2>${esc(g.title)}</h2><p class="printHelp printLimit">${esc(stepLimit(g.steps[0]))}</p>
 <div class="step"><div>${coverPicture(g)}<p class="printKind"><b>Ergebnis · ${kindLabel(g)}</b></p></div>
 <dl>${answers.map(([q,a],i)=>`<div><dt>${q}</dt><dd>${esc(i===3?g.steps.length+(g.steps.length===1?' Schritt':' Schritte'):a)}${i===1&&g.prerequisites.length?' Vorher · '+esc(g.prerequisites.join(' · ')):''}</dd></div>`).join('')}</dl></div></section>`
}
function printEnd(g){
 const c=coverOf(g),next=c.next.map(id=>guides.find(x=>x.id===id)).filter(Boolean)
 return `<section class="spread printEnd"><b class="folio">${esc(g.title)} · R${g.revision} · Entwurf · Schluss</b>
 <h2>Prüfe dein Ergebnis</h2><ul class="finalChecks">${c.checks.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
 <p><b>Denk nach</b> · ${esc(g.reflect)}</p><p><b>Ändere etwas</b> · ${esc(g.remix)}</p>
 ${next.length?`<p><b>Nächstes Heft</b> · ${next.map(x=>esc(x.title)).join(' oder ')}</p>`:''}
 ${g.steps.some(s=>s.id==='tag-6')?slicerSequence():''}
 <div class="noteLine">Das habe ich herausgefunden</div>
 <footer>${esc(stepLimit(g.steps.at(-1)))}</footer></section>`
}
