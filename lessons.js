function lesson(c){return typeof topicsById!=='undefined' && Object.hasOwn(topicsById,c.id)?topicsById[c.id]:null}
function searchText(value){
 return value.toLowerCase().trim().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue')
  .replaceAll('ß','ss').replace(/infill|fuellung/g,'fuellung').replace(/lagenhoehe|layer height/g,'schichthoehe')
  .replace(/bohrung|ringloch/g,'loch').replace(/haftet nicht|abloesung/g,'haftung')
}
function readingRank(c){
 if(!query.trim()||!canonical.has(c.id))return 0
 const [kind,term]=readingRoutes[c.id]
 if(searchText(term).includes(searchText(query)))return kind==='Grundlage'?3:2
 return searchText(lesson(c)[1]).includes(searchText(query))?1:0
}
function matchesReading(c){
 const base=canonical.get(c.id)
 const fields=[c.id,c.title,c.body,c.check,c.topic,c.sample,cardVersion(c)]
 if(base)fields.push(base.title,c.original,c.review,lesson(base).join(' '),readingRoutes[c.id].slice(0,2).join(' '),
  experiments[c.id]?.links.join(' '),
  Object.values(cardsV2[c.id]).join(' '),records[c.id].local)
 return searchText(fields.join(' ')).includes(searchText(query))
}
function preview(c){
 const u=lesson(c)
 if(!u||!canonical.has(c.id))return ''
 const [kind]=readingRoutes[c.id]
 const cue=({'Aufgabe':'Probiere aus','Vergleich':'Vergleiche','Fehlersuche':'Suche im Bild','Grundlage':'Finde heraus'})[kind]
 return `${cardArt(c.id,cardsV2[c.id])}<strong>${esc(u[1])}</strong><span>${cue} →</span>`
}
function chapter(c){
 const u=lesson(c)
 if(!u)return ''
 const [img,q,body,task,question]=u
 const link=sourceSummary(c)
 const holder=['pass','turn'].includes(img)
 return `<section class="studyText">${figureImage(img)}<h2>${q}</h2><p>${body}</p><p><b>Entdecken</b> · ${task}</p><p><b>Forschen</b> · ${question}</p>
 <small>${link}</small>
 <div class="row noprint"><button data-click="go('Academy')">Lernen</button><button data-click="openGuide('${holder?'holder':'key'}')">Anwenden · ${holder?'Kartenhalter':'Anhänger'}</button><button data-click="go('Lab')">Forschen · Musterwand</button></div></section>`
}
// Standalone paper activities. No lookup by draft number, even online.
const exercises=[
 ['layers','Wie entsteht ein Turm aus Lagen?','Ein Blatt ist eine Lage. Im Stapel liegen viele Lagen übereinander.','Lege drei verschieden große Papierkreise aufeinander. Beginne mit dem größten. Schau von der Seite auf den Rand.','Wo siehst du zwei Stufen?'],
 ['fill','Was trägt das Dach?','Beim 3D-Druck heißt die Füllung im Inneren auch Infill. Sie kann die oberen Lagen tragen.','Lege ein Blatt über zwei gleich hohe Bücher. Stelle ein drittes gleich hohes Buch unter die Mitte.','Wo hängt das Blatt jetzt weniger durch?'],
 ['steps','Was verrät die Schichthöhe?','Die Dicke einer Lage heißt Schichthöhe.','Vergleiche gleich hohe Stapel aus dünnem Papier und dicker Pappe. Markiere für jede Lage einen Strich.','Welcher Stapel hat mehr Striche?']
]
const paperChecks=[
 ['key5','Bleibt das Loch frei?','Die Bohrung geht durch alle Lagen.','Lege drei gelochte Blätter so aufeinander, dass du hindurchsehen kannst. Verschiebe das mittlere Blatt.','Wann verdeckt Papier die Öffnung?','Loch in der Vorschau ansehen'],
 ['warp','Wo fehlt die Haftung?','Haftung bedeutet hier, dass die unterste Lage auf der Unterlage hält.','Lege Papier flach auf den Tisch. Biege eine Ecke hoch und sieh von der Seite darauf.','Wo siehst du einen Spalt wie im Bild?','Auflage am Anhänger prüfen'],
 ['holder1','Wie viel Platz bleibt neben der Karte?','Das Spiel ist die freie Breite neben der Karte.','Zeichne einen Spalt von 10 mm. Lege einen 8 mm breiten Papierstreifen hinein und schiebe ihn von links nach rechts.','Bleiben beide Lücken zusammen immer 2 mm breit?','Zum Kartenhalter']
]
function paperReading(i){return [...exercises,...paperChecks][i]}
function showPaper(i){
 const [img,q,body,task,check,link]=paperReading(i)
 const target=img==='key5'?keyLink(5,'mitte'):img==='holder1'?'#/'+work+'/Guide/holder/holder-2':keyLink(2)
 show(`<section class="reading"><article>${figureImage(img)}<h2>${esc(q)}</h2><p>${esc(body)}</p><p>${esc(task)}</p><b>${esc(check)}</b>
 <p class="row">${page==='Library'&&link?`<a href="${target}">${link} →</a>`:''}<button data-click="closeDialog()">Schließen</button></p></article></section>`)
}
function libraryExamples(){
 const digital=['Alle','Digital'].includes(work)
 if(digital&&role!=='Maker')return ''
 const examples=digital?exercises.map((row,i)=>[...row.slice(0,5),'Papierübung P0'+(i+1)+' · R1 · ohne Gerät'])
 :starters.filter(a=>a[0]===work).map(([id,title,task,check])=>[starterDrawing[title],title,task,'',check,'Eigene Papier- und Beobachtungsaufgabe'])
 const shortcuts=digital?`<div class="row quickFind">Auch zum Nachschlagen ${['Loch','Haftung','Spiel'].map(term=>`<button data-click="searchFor('${term}')">${term}</button>`).join('')}</div>`:''
 return shortcuts+`<section class="reading">${examples.map(([img,q,body,task,question,source])=>`<article>${figureImage(img)}<h3>${q}</h3><p>${body}</p>${task?`<p><b>Probiere</b> · ${task}</p>`:''}<p><b>Prüfe selbst</b> · ${question}</p><small>${source}</small>
 ${task?`<a href="#/${work}/Projects">Anwenden →</a>`:`<button data-click="openStarter('${q}')">Aufgabe öffnen →</button>`}${img==="fill"?'<button data-click="openComparison()">Schichten vergleichen</button>':""}</article>`).join('')}</section>`
}

// Original Bambu Studio 2.5.0 screenshots, German UI, no printer and no account. Percentages describe the focus rectangle.
const views=[
 ['model','Modell','Unten rechts steht „Größe: 50 x 20 x 4 mm“. Vergleiche die drei Zahlen mit deiner Skizze.',73.5,90.5,26,8.5],
 ['settings','Schichthöhe','Unter „Qualität“ steht zweimal 0,2 mm, für die erste und für alle weiteren Schichten. 4 mm geteilt durch 0,2 mm sind 20 Schichten.',1,54,27,10],
 ['base','Boden','Der Schieber rechts steht unten. Die dicht gesetzten Bahnen bilden den Boden. Innen am Loch bleibt eine Öffnung.',50.5,57,7.5,8.5],
 ['layers','Füllung','Der Schieber rechts steht bei Schicht 10 von 20. So siehst du ins Innere. Vergleiche die gekreuzten Bahnen mit den geschlossenen Wänden am Rand und rund um das Loch.',60,46,13,12],
 ['innen2','Deckfläche','Der Schieber steht ganz oben bei Schicht 20. Dicht benachbarte Bahnen verdecken das Gitter. Was bleibt in allen drei Schnitten frei?',50.5,55,7.5,8.5],
 ['staerke','Fülldichte','Unter „Stärke“ steht ganz unten die Füllung. Im Beispiel sind es 15 % mit dem Muster „Gitternetz“.',1,87.5,27,10.5],
 ['stuetzen','Stützen','Unter „Stützen“ ist bei „Stützstrukturen aktivieren“ kein Haken gesetzt. Der Anhänger liegt flach und braucht keine.',1,57,27,4]
]
function viewBody(i){
 const [file,label,text,x,y,w,h]=views[i]
 return `<a href="art/${file}.jpg" target="_blank" rel="noopener" aria-label="${label} in Originalgröße öffnen"><img width="1280" height="800" alt="${esc(screenAlt[file])}" src="art/${file}.jpg"><i aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></i></a><figcaption aria-live="polite">${text}</figcaption>`
}
function compareView(btn,i){
 const box=btn.closest('.compare')
 box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
 box.querySelector('figure').innerHTML=viewBody(i)
}
function slicerView(initial=0){
 return `<details class="compare noprint"><summary>Schichten vergleichen · Bambu Studio 2.5.0</summary>
 <p>Ein Anhänger, sieben Ansichten. Eingestellt ist der A1 mini mit einem Beispielprofil. Die Werte sind zum Vergleichen da, für einen echten Druck stellt die Aufsicht sie ein.</p>
 <div class="row">${views.map((v,i)=>`<button aria-pressed="${i===initial}" data-click="compareView(this,${i})">${v[1]}</button>`).join('')}</div>
 <figure>${viewBody(initial)}</figure></details>`
}
function cardView(c){
 const i=c.id.startsWith('3DP-')?Number(c.id.slice(4)):0
 return lesson(c)&&[1,4,5,6,7,10,15,16,17,19,23].includes(i)?slicerView(({1:3,4:2,6:0,7:3,10:2,15:3,16:3,19:1,23:3})[i]):''
}

function openComparison(){
 show(slicerView(3))
 $('#modal .compare').open=true
}

// The same three captures, framed around the part instead of the UI.
const holeQuestion='Bleibt das Loch für den Ring frei?'
const holeLayers=[
 {id:'boden',view:2,alt:'Dichte Bahnen laufen am kreisförmigen Rand vorbei. In der Mitte siehst du das Raster.'},
 {id:'mitte',view:3,alt:'Das Gitter endet an der runden Innenwand. Durch die Mitte siehst du den dunklen Hintergrund.'},
 {id:'oben',view:4,alt:'Die Deckfläche verdeckt das Gitter. Die runde Öffnung bleibt sichtbar.'}
]
function keyLink(index,layer=''){
 const id=guides.find(g=>g.id==='key').steps[index].id
 return '#/'+work+'/Guide/key/'+id+(layer?'/'+layer:'')
}
function currentLayer(){
 return holeLayers.find(l=>location.hash===keyLink(step,l.id))
}
function layerImage(layer,zoom){
 const [file,label]=views[layer.view]
 return `<svg viewBox="${zoom?'582 403 220 157':'568 245 520 371'}" role="img" aria-label="${label} · ${layer.alt}">
 <image href="art/${file}.jpg" width="1280" height="800"/></svg>
 <figcaption><span>Bambu Studio 2.5.0 · ${label}</span><a href="art/${file}.jpg" target="_blank" rel="noopener">Original öffnen ↗</a></figcaption>`
}
function selectLayer(button){
 const layer=holeLayers.find(l=>l.id===button.dataset.layer)
 history.replaceState(null,'',keyLink(step,layer.id))
 for(const b of document.querySelectorAll('[data-layer]'))b.setAttribute('aria-pressed',String(b===button))
 $('#holeImage').innerHTML=layerImage(layer,$('#holeZoom').getAttribute('aria-pressed')==='true')
}
function zoomHole(btn){
 const zoom=btn.getAttribute('aria-pressed')!=='true'
 btn.setAttribute('aria-pressed',String(zoom))
 $('#holeImage').innerHTML=layerImage(currentLayer(),zoom)
}
function holePreview(layer){
 return `<section class="holePreview">
 <div class="row"><a href="${keyLink(step)}">← ${step?'Zu Schritt '+(step+1):'Zur Skizze'}</a>
 ${step?`<a href="${keyLink(0)}">Zur Skizze</a>`:''}<span class="spacer"></span><a href="#/${work}/Lab">Forschen</a></div>
 <div class="eyebrow">Forschen / Schlüsselanhänger</div><h1>${holeQuestion}</h1>
 <p>Vergleiche die drei Bilder. Schau auf den Rand des Lochs. Läuft eine Bahn quer über die Öffnung?</p>
 <div class="holeGrid">
 <div class="layerStudy">
 <div class="layerButtons" role="group" aria-label="Schicht auswählen">${holeLayers.map(l=>`<button data-layer="${l.id}" aria-pressed="${layer===l}" data-click="selectLayer(this)">${views[l.view][1]}</button>`).join('')}</div>
 <figure id="holeImage" aria-live="polite">${layerImage(layer,false)}</figure>
 <button id="holeZoom" aria-pressed="false" data-click="zoomHole(this)">Loch vergrößern</button>
 </div>
 <div class="holeJournal">${observationForm()}</div>
 </div>
 <p class="notice">Du vergleichst Aufnahmen eines Beispiels. Kein Druckstart. Bleib fern. Nur geschulte Erwachsene bedienen den Drucker.</p>
 </section>`
}
function searchFor(term){
 $('#search').value=term
 $('#search').dispatchEvent(new Event('input'))
 $('#search').focus()
}
