Object.assign(guides[0],{
 goal:'Entwirf einen Anhänger, lass ihn drucken und setz den Ring ein.',
 kit:'Papier, Bleistift, Lineal, Lochschablone, Tinkercad, Schlüsselring',
 prerequisites:['Maße in Millimetern lesen','3D-Programm nur mit Aufsicht'],
 help:'Schau von oben und prüfe den Abstand zur Kante. Ein durchgehendes Loch muss auf beiden Seiten sichtbar sein.',
 result:'Anhänger mit 50 × 20 × 4 mm, Loch Ø 6 mm und Ring',
 reflect:'Wie erkennst du eine verdeckte Öffnung?',
 remix:'Vergrößere auf Papier nur das Loch auf Ø 8 mm. Wie viel Rand bleibt links stehen?'
})
function build(id,work,title,goal,kit,pre,help,result,reflect,remix,rows){
 guides.splice(1,0,{id,work,title,level:1,goal,kit,prerequisites:[pre],help,result,reflect,remix,
 topic:work==='Digital'?'3D-Druck':work==='Textil'?'Transferfolie':'Gravur',
 steps:rows.map(([title,text,check,card],i)=>({id:id+'-'+(i+1),title,text,check,cards:card?[card]:[],art:id,frame:i}))})
}
build('woodsign','Holz','Wegweiser aus Holz','Entwirf einen Wegweiser und überprüfe ihn auf Papier.','Papier, Lineal, Stift, Pfeilvorlage am PC und Holzmuster der Aufsicht','Vereinbare, wohin das Schild zeigen soll.','Miss die Vorlage vor jeder Übergabe auf Papier nach.','Papierprobe in Originalgröße und SVG mit einem geschlossenen Pfeil','Wohin zeigt die Spitze vom Betrachter aus?','Zeichne den Pfeil nach links. Lass Schild und Rand gleich.',[
 ['Schildfläche zeichnen','Zeichne ein Rechteck von 100 × 60 mm auf Papier. Die lange Seite liegt oben und unten.','Misst die obere Kante 100 mm und die Seite 60 mm?'],
 ['Freien Rand markieren','Miss von jeder Außenkante 8 mm nach innen. Verbinde die Markierungen mit gestrichelten Linien.','Misst das innere Rechteck 84 × 44 mm?'],
 ['Pfeil zum Ziel ausrichten','Zeichne einen Pfeil innerhalb des gestrichelten Rands. Vergleiche seine Spitze mit dem Pfeil im Bild.','Zeigt deine Spitze zur vereinbarten Seite und bleibt sie innerhalb der Linie?'],
 ['Pfeil und Maserung vergleichen','Lege deine Papierprobe neben ein Holzmuster der Aufsicht. Schau auf die Maserung. Das sind die sichtbaren Linien im Holz.','Kannst du die Richtung der Holzlinien zeigen und die dunkle Pfeilspitze klar erkennen?'],
 ['Pfeilvorlage als Kopie speichern','Lass dir am PC Inkscape zeigen. Das ist ein Zeichenprogramm. Öffne dort die Pfeilvorlage. Sie ist eine SVG-Datei, also eine Datei für gezeichnete Formen. Speichere eine Kopie im Ordner, den die Aufsicht dir nennt.','Siehst du auf der Seite genau einen gefüllten Pfeil ohne Rahmen?'],
 ['Papierprobe vorlegen','Vergleiche den Pfeil aus Schritt 5 mit deiner Papierprobe. Zeige der Aufsicht den freien Rand und die Spitze.','Ist die lange Kante 100 mm lang? Zeigt die Spitze zum Ziel und bleibt der Rand frei?']
])
build('vinyl','Textil','Bergmotiv aus Flexfolie','Prüfe, wie ein Bergmotiv später auf Stoff aussehen soll.','Stoffmuster, zwei Blatt Papier, Lineal, Farbstift und Bergvorlage am PC','Arbeite an einer Papierprobe.','Richte beide Blätter gleich aus und vergleiche die hohen Spitzen.','Beschriftetes Original und Spiegelprobe auf Papier','Welche Farbe bekommt der Bereich um die Berge?','Ändere nur die Höhe der kleineren Spitze. Bleibt das Tal gut sichtbar?',[
 ['Freie Fläche messen','Zeichne ein Rechteck von 80 × 50 mm auf Papier. Lege es auf das Stoffmuster.','Passt das ganze Rechteck in eine glatte Fläche zwischen den Nähten?'],
 ['Bergmotiv zeichnen','Zeichne in dein Rechteck zwei Spitzen. Setze die höhere links. Verbinde beide Enden unten mit einer geraden Linie.','Kannst du die Linie einmal ganz nachfahren, ohne an einer Lücke zu stoppen?'],
 ['Motiv ausmalen und auflegen','Male den Umriss mit einer Farbe aus. Lege die Papierprobe auf den Stoff und vergleiche sie mit dem blauen Berg im Bild.','Sind beide Spitzen und das Tal auf dem Stoff gut zu erkennen?'],
 ['Original und Spiegelprobe vergleichen','Lege das Original links ab. Zeichne auf das rechte Blatt dieselben Berge wie im Spiegel. Beschrifte beide Blätter.','Liegt die hohe Spitze im Original links und in der Spiegelprobe rechts?'],
 ['Bergvorlage als Kopie speichern','Lass dir am PC Inkscape zeigen. Das ist ein Zeichenprogramm. Öffne dort die Bergvorlage. Sie ist eine SVG-Datei, also eine Datei für gezeichnete Formen. Speichere eine Kopie mit dem Namen „Original“.','Liegt der hohe Gipfel links? Siehst du genau eine gefüllte Bergform ohne Rahmen?'],
 ['Beide Richtungen vorlegen','Zeige beide Papierblätter und das Stoffmuster der Aufsicht. Zeige auf die Seite, die später außen zu sehen sein soll.','Kann die Aufsicht am Original den hohen linken Gipfel zeigen? Sie entscheidet, wie es danach weitergeht.']
])
build('holder','Digital','Halter für eine Notizkarte','Plane einen Halter mit einem oben offenen Schlitz.','Zehn gleiche Karten, zwei Pappstücke, Papier, Stift, Lineal und Tinkercad','In Millimetern messen. 3D-Programm nur mit Aufsicht.','Sieh von der kurzen Seite auf den Boden.','Vorschau mit 8 mm tiefem Schlitz und 4 mm Boden','Woran erkennst du, dass die Karte unten aufliegt?','Zeichne einen 1,2 mm breiten Schlitz für dieselbe Karte. Wie viel Platz bleibt frei?',[
 ['Karte messen','Lege zehn gleiche Karten so aufeinander, dass keine übersteht. Miss den Stapel zweimal. Teile die Dicke durch zehn und zeichne die Kante einer Karte.','Hast du durch zehn geteilt? Ein Beispiel: Zehn Karten sind 8 mm dick, also ist eine 0,8 mm dick.','3DP-20'],
 ['Spalt für die Karte finden','Lege zwei Pappstücke auf Papier. Schiebe sie so an die Karte, dass sie leicht in den Spalt gleitet. Zeichne die beiden Kanten nach.','Gleitet die Karte leicht hinein? Im Beispiel ist der Spalt 1 mm breit und die Karte 0,8 mm dick. Zusammen bleiben 0,2 mm frei.','3DP-20'],
 ['Fuß modellieren','Skizziere einen Fuß von 60 × 24 × 12 mm. Öffne mit der Aufsicht Tinkercad. Das ist ein 3D-Programm im Browser. Zieh einen festen Quader mit diesen Maßen flach auf die Arbeitsfläche.','Schau von der kurzen Seite. Siehst du ein Rechteck von 24 × 12 mm?','3DP-17'],
 ['Bohrung für den Schlitz setzen','Zieh einen zweiten Quader dazu und stell ihn als Bohrung ein. Eine Bohrung schneidet später Material weg. Leg ihn längs in die Mitte. Länge 64 mm, Breite im Beispiel 1 mm, Höhe 10 mm. Unten bleiben 4 mm bis zur Fläche.','Steht die Bohrung an beiden Enden 2 mm über? Ragt sie oben 2 mm heraus?','3DP-17'],
 ['Schlitz ausschneiden','Wähle beide Quader aus und gruppiere sie. Jetzt sind sie eine Form und die Bohrung hat einen Schlitz hineingeschnitten. Schau von der kurzen Seite in den Schlitz.','Ist der Schlitz oben offen und 8 mm tief? Bleiben darunter 4 mm Boden ohne Lücke?','3DP-17'],
 ['Modell mit der Skizze vergleichen','Das Bild zeigt den Halter wie durchgeschnitten. Fahre mit dem Finger an der blauen Karte nach unten bis zum Boden. Suche dieselbe Stelle an deinem Modell am Bildschirm.','Endet die Karte 4 mm über der Unterseite? Ob deine echte Karte passt, weißt du damit noch nicht.','3DP-20']
])
const signPath='M14 23H56V12L86 30 56 48V37H14Z'
const peakPath='M7 43L28 7 45 32 56 18 73 43Z'
function illustration(s){
 if(s.id.startsWith('tag-'))return stepArt.technical('key',Number(s.id.slice(4))-1)
 if(s.art==='holder')return stepArt.technical('holder',s.frame)
 return stepArt.workshop(s.art,s.frame)
}
function guideInfo(g,s){
 const source=stepSource(s)
 const prep=[...new Set([...g.prerequisites,...source.prerequisites])].join(' · ')
 const kit=source===g?g.kit:g.kit+' · '+source.kit
 return `<div class="prep"><span><b>Bereitlegen</b> ${esc(kit)}</span><span><b>Vorher</b> ${esc(prep)}</span></div>`
}
function libraryHelp(){
 return `<details class="panel"><summary>So nutzt du die Werkstatt · 3 Kurzhilfen</summary>
 <h3>Anleitung fortsetzen</h3><p>Öffne dein Heft wieder im selben Browser. Mit der Übersicht springst du zu einem Schritt. Über „A5-Heft“ kannst du die Seiten drucken.</p>
 <button data-click="go('Projects')">Anleitungen ansehen</button>
 <h3>Eine Idee festhalten</h3><p>Wähle in „Mein Projekt“ den Knopf „Idee festhalten“. Unter „Weiterarbeiten“ kannst du deinen Plan bearbeiten oder eine Beobachtung mit Foto eintragen.</p>
 <button data-click="go('LEAF')">Mein Projekt</button>
 <h3>Eine Karte beitragen</h3><p>Wähle in „Forschen“ ein Muster. Notiere Frage, Beobachtung und Erkenntnis. Du entscheidest, ob du den Beitrag als Entwurf behältst oder zur Prüfung einreichst.</p>
 <button data-click="go('Lab')">Forschen</button></details>`
}
