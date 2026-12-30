const templates=[
 ['Projekt-Canvas','A3',['Idee und Ziel','Team und Werkstätten','Material und Einweisung','Skizze','Schritte und Termine','Ergebnis und Rückblick']],
 ['Musteretiketten','A5',boards.map(([w,id,t])=>id+' · '+t+' / '+w)],
 ['Maker Pass','A5',['Kompetenz','Praktischer Nachweis','Datum','Lehrkraft']],
 ['Mission','A5',['Frage und Vermutung','Eine Änderung · Was bleibt gleich?','A und B · Beobachtung','Schluss und neue Frage']],
 ['Build Guide','A5',['Ziel und Voraussetzungen','Werkzeug und Material','Arbeitsschritt','Prüfung und Rückblick']],
 ['Werkzeugschild','A5',['Werkzeug und ID','Zuständige Person','Einweisung und Schutz','Bei Problemen']],
 ['Unser Ort braucht einen Namen','A3',[...store.names.slice(0,3),'Dein Vorschlag']],
 ['Vom Modell zum Objekt','A3',['01 · Modell skizzieren','02 · Form konstruieren','03 · Schichten prüfen','04 · Druck durch Fachkraft','05 · Kalte Probe erhalten','06 · Ergebnis vergleichen']],
 ['Sechs Werkstätten','A3',W.slice(1).map(w=>w[1])],
 ['Namensidee','A5',['Mein Namensvorschlag','Warum passt der Name zu uns?']],
 ['Stimmzettel','A5',['Meine Stimme für','Wahlrunde']]
]
function printTemplate(i){
 const [title,size,fields]=templates[i]
 const large=size==='A3'
 const intro=['Was wollt ihr erreichen und wie überprüft ihr das?','Je Probe Einstellungen, Material und Datum ergänzen.','Dokumentiert eine Fähigkeit. Keine Gerätefreigabe.','Vor dem Versuch die Aufsicht fragen.','Vor dem Start Sicherheitshinweise prüfen.','Nur nach Einweisung und unter Aufsicht.','Ein Ort zum Tüfteln, Nähen, Filmen und Bauen. Warum passt dein Name zu uns?','3D-Druck · Zeichne zu jedem Schritt ein Beispiel.','Wo möchtest du beginnen? Verbinde zwei Werkstätten mit einer Idee.','Schreibe deinen Vorschlag und begründe ihn.','Vor einer echten Wahl die Regeln gemeinsam festlegen.'][i]
 show(`<div class="paper ${large?'poster':''}">
 <b>LEAF &nbsp; / &nbsp; ${size} &nbsp; / &nbsp; R1 &nbsp; / &nbsp; Demo-Entwurf</b>
 <h1>${title}</h1><p>${intro}</p>
 <div class="fields" style="--cols:${fields.length/2}">${fields.map((f,j)=>`<section><strong>${esc(f)}</strong>${i===1?'<p>Probe __________</p>':i===8?`<p>${starters.find(x=>x[0]===W[j+1][0])[1]}</p>`:i===6?'<p>'+['Hier gelingt etwas.','Unser eigenes Werk.','Platz für neue Ideen.','Was fehlt noch?'][j]+'</p>':''}</section>`).join('')}</div></div>
 <button class="primary noprint" data-click="print()">Drucken</button>`)
 pageSize(size,large?14:9)
}
// Die Seitengröße gilt, bis der nächste Dialog aufgeht. Ein Style-Element im Dialog verbietet die Inhaltsregel.
let pageRule=null
function clearPageSize(){
 if(!pageRule)return
 const sheet=pageRule.parentStyleSheet
 sheet.deleteRule([...sheet.cssRules].indexOf(pageRule))
 pageRule=null
}
function pageSize(size,margin){
 clearPageSize()
 const sheet=document.querySelector('link[href="phase.css"]').sheet
 pageRule=sheet.cssRules[sheet.insertRule(`@page{size:${size} landscape;margin:${margin}mm}`,sheet.cssRules.length)]
}
function printMenu(){
 return '<h2>Druckvorlagen</h2><div class="row">'+templates.map(([name,size],i)=>`<button data-click="printTemplate(${i})">${name} · ${size}</button>`).join('')+'</div>'
}
function booklet(html,large=false){
 show(`<button class="noprint primary" data-click="print()">Drucken / PDF</button>${html}`)
 pageSize(large?'A3':'A5',10)
}
function printSteps(){
 booklet(printCover(guide)+guide.steps.map((s,i)=>{
 const workshop=revisedWorkshopBooks.includes(s.art)
 const help=stepHelp(s)
 const longPrint=(s.title.length+s.text.length+s.check.length+help.length)>650
 return `<section class="spread${longPrint?' printLong':''}">
 <b class="folio">${esc(guide.title)} · R${guide.revision} · Entwurf · ${i+1} / ${guide.steps.length}${isUnchecked(s)?' · fachlich ungeprüft':''}</b>
 <h2><span class="stepIndex">${String(i+1).padStart(2,"0")}</span>${esc(s.title)}</h2>
 <p class="printHelp printLimit">${esc(stepLimit(s))}</p>
 <div class="step">${illustration(s)}<div><p>${esc(s.text)}</p><strong>Prüfpunkt · ${esc(s.check)}</strong></div></div>
 <p class="printHelp">${workshop?'Fehlerhilfe':'Tipp'} · ${esc(help)}</p>
 <footer>${esc(s.id)}${s.revision?' · Schritt R'+s.revision:''} ${esc(s.cards.filter(id=>store.cards.some(c=>c.id===id&&canReadCard(c))).join(' '))}</footer></section>`
 }).join('')+printEnd(guide))
}
function missionPaper(i){
 missionSheet(...specimens[i])
}
function missionSheet(id,title){
 const {question,variable,fixed,task}=setup(id)
 booklet(`<section class="spread mission"><b>Labor · ${id} · ${title} · R2 · Mit Aufsicht, nur freigegebene Beispiele</b>
 <h2>${question}</h2><div class="missionTask">${missionPicture(id)}
 <div><p>${task}</p><p><strong>Ändere nur</strong> · ${variable}<br><strong>Gleich bleibt</strong> · ${fixed}</p></div></div>
 <div class="noteLine">1 · Meine Vermutung</div>
 <div class="fields" style="--cols:2"><section>2 · Vergleich A</section><section>2 · Vergleich B</section></div>
 <div class="noteLine">3 · Beobachtung</div><div class="noteLine">4 · Mein Schluss</div></section>`)
}
function labels(i){
 const [id,title]=specimens[i],g=store.grids[id]
 const entries=Object.entries(g.filled)
 let html=''
 for(let j=0;j<entries.length;j+=6)html+=`<section class="spread"><b>${id} · ${title} · Lokale Demo · Kennungen vor Ort prüfen</b><div class="fields" style="--cols:3">${entries.slice(j,j+6).map(([k,v])=>`<section><b>${esc(k)}</b><p>${esc(v)}</p></section>`).join('')}</div></section>`
 if(html)booklet(html)
}
