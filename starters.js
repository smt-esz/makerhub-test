const starters=[
 ['Elektro','Kontaktkarte','Zeichne auf Papier ein Rechteck. Lass oben eine Lücke, die kürzer ist als eine Büroklammer.','Zeige mit einer Büroklammer auf dem Papier, wann der Weg lückenlos wäre. Kein Stromanschluss.'],
 ['Elektro','Ampellogik','Erfinde eine Spielampel. Ordne Rot, Gelb und Grün je ein Zeichen zu. Zeige Rot, Gelb, Grün, Rot nur mit Zeichen.','Teste vier aufeinanderfolgende Zustände mit einer zweiten Person. Ist jeder ohne Farbe verständlich?'],
 ['Textil','Tasche aus einem Stoffrest falten','Falte einen Stoffrest zu einer Tasche für drei Buntstifte. Halte die Seiten mit Klammern zusammen.','Halte die Tasche über den Tisch und stecke drei Stifte hinein. Finden alle Platz, ohne herauszufallen?'],
 ['Textil','Webcode','Webe zwei verschiedenfarbige Papierstreifen nach einem wiederkehrenden Muster in einen vorbereiteten Rahmen.','Kann eine andere Person die nächsten vier Felder vorhersagen?'],
 ['Digital','Geometrie-Stempel','Zeichne einen Kreis, ein Dreieck und ein Quadrat mit kleinen Lücken als Zeichen. Zeichne es noch einmal halb so groß.','Vergleiche das Motiv in zwei Größen auf Papier. Sind die Zwischenräume erkennbar?'],
 ['Digital','Kippfigur','Falte ein Blatt zum Zelt. Stelle es einmal schmal und einmal breit auf dieselbe leicht geneigte Pappe.','Zähle jeweils bis zehn. Bei welcher Breite bleibt das Zelt stehen?'],
 ['Holz','Maserungskarte','Zeichne die Maserung zweier glatter, vorbereiteter Holzstücke ab.','Kann eine zweite Person deine Zeichnungen den Proben richtig zuordnen?'],
 ['Holz','Miniaturmöbel','Lege aus vorbereiteten Klötzen zwei niedrige Sitzmodelle auf dem Tisch.','Setz eine Papierfigur darauf. Hat sie einen Platz zum Sitzen und eine Lehne im Rücken?'],
 ['Audio','Hörbild','Erzeuge mit Papier ein Geräusch, das wie Regen klingt.','Vergleiche zwei leise Varianten und beschreibe den Rhythmus. Keine Stimmen aufnehmen.'],
 ['Audio','Geräuschkino','Erzähle eine Geschichte mit drei selbst erzeugten Geräuschen. Zeichne zu jedem Geräusch ein Bild.','Misch die Bilder und spiele die drei Geräusche leise vor. Legt eine zweite Person die Bilder in die richtige Reihenfolge?','Medien'],
 ['Medien','Sechs Bilder','Zeichne in sechs Feldern, wie ein Papierball von einer Seite zur anderen rollt.','Markiere Start und Ende und prüfe die Abstände zwischen den Positionen.'],
 ['Medien','Perspektivwechsel','Skizziere einen Becher von oben und auf Tischhöhe.','Welcher Rand sieht von oben anders aus als von der Seite? Fahre ihn mit dem Finger nach. Nimm keine Personen auf.']
]
// Ergebnisart und was man braucht. Geräuschkino steht nur bei den Challenges.
const starterKinds={
 Kontaktkarte:['paper','paper'],Ampellogik:['paper','paper'],'Tasche aus einem Stoffrest falten':['object','shop'],Webcode:['paper','paper'],
 'Geometrie-Stempel':['paper','paper'],Kippfigur:['paper','paper'],Maserungskarte:['paper','shop'],Miniaturmöbel:['object','shop'],
 Hörbild:['show','paper'],'Sechs Bilder':['paper','paper'],Perspektivwechsel:['paper','paper']
}
// Bild und Selbstkontrolle zu den Bauideen aus boards. T01 und A01 haben keine eigene mehr,
// sie sind mit der Tasche oben und dem Geräuschkino zusammengelegt.
const boardIdeas={
 D01:['tube','Stelle drei Stifte hinein und zähle bis zehn. Steht er noch?'],
 M01:['clip','Zeige deinen Plan einer zweiten Person. Weiß sie, was zuerst und was zuletzt passiert?'],
 H01:['span','Schau dir beide Enden an. Liegt der lange Klotz links und rechts ganz auf?'],
 E01:['lamps','Decke die Beschriftung ab. Kann eine zweite Person beide Signale unterscheiden?']
}
function shortIdeas(all=false){
 return [
  ...starters.map(([area,title,goal,check],i)=>({id:'start-'+i,area,title,goal,check,kind:starterKinds[title]?.[0],need:starterKinds[title]?.[1],picture:starterDrawing[title],open:`starter(${i})`})).filter(x=>x.kind),
  ...boards.map(([area,id,,goal,title,kind,need],i)=>({id:'idee-'+id,area,title,goal,kind,need,picture:boardIdeas[id]?.[0],check:boardIdeas[id]?.[1],open:`planBoard(${i},false)`})).filter(x=>x.picture),
  {id:'kreisel',area:'Digital',title:'Zwei Kreisel vergleichen',kind:'paper',need:'paper',picture:'tops',check:'Miss in beiden Zeichnungen Breite und Höhe nach. Ist nur das Gewicht anders verteilt?',open:"newProject('Kreiselvergleich')",
   goal:'Zeichne zwei Kreisel mit unterschiedlicher Gewichtsverteilung. Stelle eine Vermutung auf und plane einen fairen Vergleich. Bleib vom Drucker fern. Nur die geschulte Fachkraft darf nach Freigabe drucken.'}
 ].filter(x=>all||(work==='Alle'||x.area===work)&&fits(x.need))
}
function ideaTile(x){
 return `<section class="panel" id="${x.id}" tabindex="-1">${x.picture?figureImage(x.picture):''}
 <div class="label">${W.find(w=>w[0]===x.area)[1]} · ${kinds[x.kind]}</div>
 <h3>${x.title}</h3><p>${x.goal}</p>${x.check?`<p><strong>Prüfe selbst</strong> · ${x.check}</p>`:''}<button data-click="${x.open}">Projekt übernehmen</button></section>`
}
// Springt von anderen Seiten zur Aufgabe unter „Anwenden“.
function openStarter(title){
 const i=starters.findIndex(s=>s[1]===title)
 // Geräuschkino steht als Challenge unter „Anwenden“.
 if(starterKinds[title])showTask('ideen','start-'+i)
 else showTask('challenges','challenge-6')
}
// Verweise auf der Startseite einer Werkstatt.
function ideaLinks(){
 const rows=starters.filter(([area,,,,also])=>area===work||also===work)
 return `<h2>Kurze Ideen</h2><div class="grid ideaLinks">${rows.map(([,title])=>`<button class="tile" data-click="openStarter('${title}')">${figureImage(starterDrawing[title])}<strong>${title}</strong></button>`).join('')}</div>`
}
function jointProject(form,area,other){
 form.elements.work.value=area
 if(!other)return
 form.querySelector('[name=tags][value='+other+']').checked=true
 form.querySelector('details').open=true
}
function starter(i){
 const [a,t,g,c,x]=starters[i]
 newProject(t)
 const f=$('#projectForm')
 jointProject(f,a,x)
 f.elements.idea.value=g
 f.elements.next.value=c

}
