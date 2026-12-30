// Preserve step IDs used in local author plans.
function manual(id,goal,kit,pre,help,reflect,remix,steps){
 const g=guides.find(g=>g.id===id)
 Object.assign(g,{kit,goal,prerequisites:[pre],help,result:goal,reflect,remix})
 steps.forEach(([title,text,check],i)=>Object.assign(g.steps[i],{title,text,check,frame:i,art:id}))
}
manual('bag','Plane ein Bergmotiv und nähe es von Hand auf deinen Stoffbeutel.','Leerer Beutel, Papier, Stift, Lineal, zwei gleich große Farbmuster, Filz, Schere, vier Stecknadeln, Nadelkissen, Nähnadel, Faden, ein Stück Pappe','Lege den Beutel glatt mit den Griffen nach oben.','Verschiebe die Probe, wenn sie über eine Naht ragt.','Bei welcher Farbe war der Umriss am deutlichsten?','Zeichne auf Papier ein zweites Motiv für die andere Seite vom Beutel. Wo ist dort Platz?',[
 ['Platz zwischen Nähten finden','Zeichne ein Rechteck von 80 × 50 mm. Lege es auf den glatten Beutel. Miss vom Rechteck bis zur nächsten Naht.','Bleiben das ganze Rechteck und ein freier Streifen bis zur Naht sichtbar?'],
 ['Bergmotiv zeichnen','Zeichne in dein Rechteck zwei Gipfel, den hohen links. Verbinde beide Enden unten mit einer geraden Linie.','Liegt das Tal zwischen den Spitzen? Kommst du mit dem Finger ohne Lücke einmal ganz herum?'],
 ['Farbmuster vergleichen','Lege zwei gleich große Farbmuster auf denselben Stoff. Schau aus gleicher Entfernung. Tausche die Plätze.','Bei welchem Muster siehst du die Kante nach dem Platztausch deutlicher?'],
 ['Spiegelprobe zeichnen','Deine Zeichnung ist das Original. Markiere darin den hohen Gipfel mit einem Punkt. Zeichne auf ein zweites Blatt dasselbe Motiv wie im Spiegel. Das ist die Spiegelprobe.','Wechselt der hohe Gipfel von links im Original nach rechts in der Spiegelprobe?'],
 ['Papierproben beschriften','Schreibe „Original“ unter das erste Motiv. So sieht es später außen aus. Schreibe „Spiegelprobe“ unter das zweite. Zeige beide Blätter der Aufsicht.','Erkennt die Aufsicht sofort, welches Blatt für die Außenseite ist?'],
 ['Platz für das Motiv festhalten','Lege das Original auf den Beutel. Zeichne Griffe, Naht und Motiv mit seiner Lage auf ein Blatt. Trage den gemessenen Abstand ein.','Sind die Griffe oben? Liegt das ganze Motiv neben der Naht und nicht darauf?']
])
// Von der Papierprobe zum fertigen Beutel, ganz ohne Maschine. Fachprüfung offen (WP57).
guides.find(g=>g.id==='bag').steps.push(...[
 ['Motiv auf Filz übertragen','Schneide die Spiegelprobe aus Papier aus. Lege sie auf die Rückseite vom Filz. Halte sie fest und fahre mit dem Stift außen herum.','Liegt die hohe Spitze auf der Rückseite rechts?','Sehen beide Seiten vom Filz gleich aus? Such dir eine als Rückseite aus und zeichne nur dort.',
  'Stopp vor der Schere. Fang erst nach der Einweisung an und nur, wenn die Aufsicht dabei ist.'],
 ['Filz ausschneiden','Setz die Schere am roten Punkt an. Schneide langsam auf der Linie. Dreh dabei den Filz und halte die Finger weg von der Klinge.','Ist die Bergform ganz und auch das Tal sauber ausgeschnitten?','Bist du durch einen Gipfel geschnitten? Übertrage das Motiv auf ein neues Stück Filz.',
  'Schere nur mit Aufsicht. Schneide im Sitzen, die Spitze zeigt weg von dir und anderen. Mach die Schere zu, wenn du aufhörst.'],
 ['Motiv feststecken','Schieb die Pappe in den Beutel. Leg den Filz an die Stelle aus deinem Plan, die hohe Spitze links. Steck vier Nadeln durch Filz und vordere Stoffseite.','Stecken genau vier Nadeln? Lässt sich die Pappe noch bewegen?','Sitzt die Pappe fest? Dann ging eine Nadel zu tief. Zieh sie heraus und steck sie flacher ein.',
  'Stopp vor den Nadeln. Nur am Tisch und mit Aufsicht. Jede Nadel steckt im Stoff oder im Nadelkissen.'],
 ['Faden einfädeln','Schneide einen Faden ab, so lang wie dein Arm. Steck ein Ende durch das Loch in der Nadel. Das Loch heißt Öhr. Mach einen Knoten ans andere Ende.','Hängt am Öhr ein kurzes Ende? Bleibt der Knoten beim leichten Ziehen fest?','Franst der Faden aus? Schneide die Spitze schräg ab und versuch es noch einmal.',
  'Nadel und Schere nur mit Aufsicht. Nimm die Nadel nie in den Mund. Steck sie ins Nadelkissen, wenn du sie weglegst.'],
 ['Mit der Hand aufnähen','Stich von innen nach außen, nah am Rand vom Filz. Stich ein kleines Stück weiter wieder nach innen. Mach so weiter, bis du einmal herum bist.','Sitzt der Knoten innen? Siehst du außen rundum gleich lange Stiche?','Geht der Beutel nicht mehr auf? Du hast beide Seiten erwischt. Zieh den letzten Stich zurück und näh über der Pappe weiter.',
  'Nähen nur mit Aufsicht. Greif nicht unter die Stelle, an der du stichst. Nimm jede Stecknadel heraus, bevor du dort nähst.'],
 ['Faden vernähen','Bring die Nadel nach innen. Fahr dort unter den letzten Stich und zieh die Nadel durch die Schlaufe. Mach das zweimal. Schneide den Rest vom Faden ab.','Bleibt der Faden innen fest, wenn du leicht am Filz ziehst?','Rutscht der Faden durch? Fädle ihn wieder ein und mach noch eine Schlaufe.',
  'Nadel und Schere nur mit Aufsicht. Schneide den Faden ab und nicht in den Stoff.'],
 ['Beutel prüfen','Zähle zuerst alle Nadeln im Nadelkissen. Zieh dann die Pappe heraus und öffne den Beutel. Schau dir die Stiche von innen und außen an.','Sind es vier Stecknadeln und eine Nähnadel? Geht der Beutel ganz auf?','Steht der Filz an einer Stelle ab? Näh dort zwei Stiche nach. Zähl danach die Nadeln noch einmal.',
  'Greif erst in den Beutel, wenn alle Nadeln gezählt sind. Fehlt eine, sag sofort der Aufsicht Bescheid.']
].map(([title,text,check,help,limit],i)=>({id:'bag-'+(i+7),title,text,check,help,limit,unchecked:true,cards:[],art:'bag',frame:i+6})))
manual('bridge','Vergleiche ein glattes und ein gefaltetes Blatt über einer Lücke von 15 cm.','Zwei gleiche Papierblätter, Stift, Lineal, zwei flache Holzklötze, zehn gleiche Papierchips','Stimme den Tischversuch mit der Aufsicht ab.','Rutscht ein Blatt? Halte an und prüfe die Auflage mit der Aufsicht.','Wie unterscheiden sich die Blätter über der gleichen Lücke?','Wiederhole den Vergleich mit einer anderen Papiersorte im selben Format.',[
 ['Abstand der Auflager messen','Stelle die Klötze flach und parallel auf. Miss vorn und hinten von Innenkante zu Innenkante. Die Klötze bilden die Auflager.','Zeigt das Lineal an beiden Stellen 15 cm freie Weite?'],
 ['Glatte und gefaltete Form skizzieren','Zeichne die kurze Seite beider Blätter wie im Bild. Zeichne das zweite Blatt noch einmal von oben und trage die Faltlinien ein.','Führen alle Faltlinien von einem Auflager zum anderen?'],
 ['Glattes Blatt mittig auflegen','Lege ein Blatt flach über die Lücke. An beiden Enden liegt gleich viel Papier auf dem Klotz. Markiere die Mitte für die Chips.','Liegen beide Enden gleich weit auf und liegt der Punkt mittig über der Lücke?'],
 ['Gefaltetes Blatt gleich auflegen','Falte das zweite Blatt längs abwechselnd nach oben und unten. Lege es auf dieselben Klötze. Markiere wieder die Mitte.','Laufen die langen Falten von Auflager zu Auflager und liegen beide Enden gleich weit auf?'],
 ['Beide Blätter vergleichen','Teste mit der Aufsicht erst das glatte, dann das gefaltete Blatt. Beginne jedes Mal ohne Chips. Lege immer einen Chip in die Mitte dazu. Stoppe, sobald sich das Blatt senkt oder verrutscht, spätestens bei zehn Chips.','Stehen für jedes Blatt die Zahl der Chips und der Grund für den Stopp auf dem Zettel?']
])
manual('audio','Mach ein Geräuschrätsel aus Papier in drei Teilen.','Papier, Stift, freigegebenes Aufnahme- und Schnittprogramm, Kopfhörer','Kläre mit der Aufsicht, wo du aufnehmen und lokal speichern darfst.','Höre die Aufnahme bei niedriger Lautstärke ab.','Kann jemand Knüllen, langsames Knüllen und Entfalten der Reihe nach hören?','Kürze in einer zweiten Kopie nur die erste Pause. Welche Version ist leichter zu verstehen?',[
 ['Ein Papiergeräusch erzeugen','Knülle ein Blatt Papier in einem ruhigen Raum. Höre zu, vom ersten Knacken bis nichts mehr zu hören ist.','Kannst du im Bild den Anfang links und das leise Ende rechts zeigen?'],
 ['Drei Geräusche planen','Zeichne drei Felder. Schreibe hinein, was zu hören ist. 1 Knüllen, 2 langsames Knüllen, 3 Entfalten.','Kannst du jedem Feld genau eines der drei Geräusche zuordnen?'],
 ['Geräusche mit Pausen aufnehmen','Lass dir von der Aufsicht das Aufnahmeprogramm zeigen. Nimm dann die drei Papiergeräusche auf. Lass zwei gut hörbare Pausen dazwischen. Höre die Probe leise ab.','Hörst du beide Pausen? Ist Teil 3 bis zum Ende drauf?'],
 ['Kopie schneiden und anhören','Mach eine Kopie der Aufnahme. Kürze darin nur die zwei stillen Stellen. Speichere das Ergebnis als Tondatei im Ordner, den die Aufsicht dir nennt. Öffne sie dort und hör sie an.','Hörst du 1, 2 und 3 vollständig und sind die beiden Pausen kürzer?']
])
manual('video','Zeige mit drei Bildern in 30 Sekunden, wie aus Papier eine Brücke wird.','Papier, zwei Holzklötze, freigegebene Kamera und Schnittprogramm, Stift','Kläre vorher, wo du filmen und die Datei lokal speichern darfst.','Prüfe alle Aufnahmen bei der Wiedergabe.','In welchem der drei Bilder erkennst du am besten, wie die Brücke gebaut ist?','Ändere im zweiten Bild nur den Abstand zur Falte. Ist sie leichter zu erkennen?',[
 ['Drei Bilder planen','Zeichne drei Rahmen. Plane Blatt und Klötze für Bild 1, eine Falte aus der Nähe für Bild 2 und die fertige Brücke für Bild 3.','Kann jemand in den drei Skizzen Material, Falte und Ergebnis zeigen?'],
 ['Bildausschnitt prüfen','Richte die Kamera auf deine eigenen Gegenstände. Prüfe den Rand, Spiegelungen und den Ton. Lass Personen und Namen außerhalb des Bilds.','Siehst und hörst du nur, was zu deiner Brücke gehört?'],
 ['Drei Clips filmen','Ein Clip ist ein kurzes Stück Film. Halte die Kamera quer und filme die drei geplanten Bilder nacheinander. Halte still und nimm jedes Bild etwas länger als zehn Sekunden auf.','Ist die Falte im zweiten Bild scharf und die Brücke im dritten ganz zu sehen?'],
 ['Film auf 30 Sekunden kürzen','Kürze jeden der drei Clips auf zehn Sekunden. Setze sie in der Reihenfolge aus dem Bild zusammen. Schalte den Ton aus. Speichere den Film im Ordner, den die Aufsicht dir nennt, und schau ihn noch einmal an.','Siehst du Bildwechsel bei 10 und 20 Sekunden? Endet der Film bei 30 Sekunden?']
])
manual('light','Finde heraus, wann die Lampe im virtuellen Stromkreis leuchtet.','MakerHub-Modell im Heft, Papier und Stift','Bleib bei der Zeichnung und dem virtuellen Modell. Virtuell heißt: nur am Bildschirm.','Verfolge im Modell den Weg von einem Batterieanschluss zum anderen.','An welcher Stelle ist der Weg bei ausgeschalteter Lampe unterbrochen?','Lass den virtuellen Schalter einmal kurz und einmal länger geschlossen. Wann geht die Lampe wieder aus?',[
 ['Lücke in den Kreis zeichnen','Zeichne Batterie links, Lampe rechts und Schalter oben wie im Bild. Lass oben zwischen Hebel und Kontakt eine Lücke.','Kannst du auf die Lücke oben und auf die durchgehende Leitung unten zeigen?'],
 ['Anschlüsse finden','Zeige bei jedem der drei Symbole auf die beiden markierten Enden. Das sind die Anschlüsse für die Leitungen.','Kannst du oben und unten je einen Anschluss an der Lampe zeigen?'],
 ['Leitungen im Modell verfolgen','Zeige auf die blauen Leitungen, die Batterie, Schalter und Lampe verbinden. Fahre mit dem Finger zuerst oben, dann unten an den Leitungen entlang.','Ist der Rückweg unten durchgehend und bleibt die Lücke oben sichtbar?'],
 ['Schalter am Bildschirm umlegen','Tippe im Heft am Bildschirm auf „Schalter umlegen“. Schau oben auf die Lücke und rechts auf die Lampe. Drück denselben Knopf noch einmal, dann ist der Schalter wieder offen. Zeichne beide Bilder ab.','Ist die Lücke beim Schließen weg und leuchtet die Lampe? Ist sie nach dem Öffnen wieder aus?']
])
function softwareExample(k){
 const wood=k==='woodsign',file=wood?'pfeil':'berg'
 const point=wood?'Die Pfeilspitze zeigt nach rechts.':'Die hohe Spitze liegt links.'
 return `<details class="software"><summary>Vorlage laden und in Inkscape ansehen</summary>
 <p>Lade die Vorlage herunter. Öffne sie in Inkscape und vergleiche die markierte Stelle. ${point}</p>
 <a href="art/${file}.svg" download>Vorlage laden (SVG-Datei)</a>
 <a class="sourceShot" href="art/${file}.jpg" target="_blank" rel="noopener">
 <img src="art/${file}.jpg" alt="${esc(screenAlt[file])}">
 <span aria-hidden="true" style="--shot-x:${wood?'57.1%':'24.9%'};--shot-y:${wood?'52.3%':'27.6%'}"></span>
 </a><p>Inkscape 1.4 · Originalaufnahme mit Markierung der Spitze</p></details>`
}
// Fotobox mit Greenscreen (WP108). Das Heft steht am Ende, damit die Plätze der älteren Schritte gleich bleiben.
guides.push({id:'greenscreen',work:'Medien',title:'Dein Foto vor dem Greenscreen',level:1,topic:'Greenscreen',
 goal:'Mach ein Foto von dir vor einem Hintergrund, den du dir aussuchst.',
 kit:'iPad, Stativ für das iPad, grünes Tuch, zwei Lampen',prerequisites:['Frag alle, die aufs Bild kommen, ob sie das möchten.'],
 help:'Schau, ob das Tuch glatt und überall gleich hell ist.',result:'Ein Foto von dir mit neuem Hintergrund.',
 reflect:'Was hat am meisten geholfen, damit kein Grün mehr zu sehen war?',remix:'Such dir einen Hintergrund aus und stell dich so hin, dass es echt aussieht. Kannst du am Berg klettern?',
 steps:[
  ['iPad aufs Stativ setzen','Klapp die Beine vom Stativ weit auseinander. Setz das iPad quer in die Halterung und mach sie fest zu.','Tipp leicht an ein Bein. Bleibt alles stehen?','Wackelt es? Schieb die Beine wieder kürzer und mach alle Klemmen zu.',
   'Halt das iPad fest, bis die Halterung zu ist. Bist du unsicher, hol die Aufsicht.'],
  ['Tuch glatt hängen','Zieh das Tuch an den Seiten glatt. Öffne die Kamera am iPad und rück das Stativ, bis das Tuch das ganze Bild füllt.','Siehst du in allen vier Ecken vom Bild Grün und keine Falten?','Siehst du neben dem Tuch die Wand? Stell das Stativ näher ans Tuch.',
   'Steig nicht auf Stühle oder Tische. Oben hängt die Aufsicht das Tuch auf.'],
  ['Licht von beiden Seiten','Stellt eine Lampe links und eine rechts auf. Beide leuchten auf das Tuch.','Ist das Tuch überall gleich hell, ohne dunkle Flecken?','Gibt es keine Lampen? Mach das Licht im Raum an und such eine Stelle, an der kein Schatten auf das Tuch fällt.',
   'Lampen stellt die Aufsicht auf. Sie können heiß werden, fass sie nicht an. Über Kabel darf niemand stolpern.'],
  ['Abstand zum Tuch halten','Stell dich mindestens 1 m vor das Tuch. Zieh nichts Grünes an, sonst verschwindet es im Bild.','Liegt dein Schatten neben dem Tuch oder auf dem Boden?','Fällt dein Schatten auf das Tuch? Geh noch einen Schritt nach vorn.',
   'Fotografiert wird nur, wer Ja gesagt hat. Geh nicht rückwärts, wenn hinter dir etwas steht.'],
  ['Hintergrund aussuchen','Öffne im Medienstudio die Fotobox und starte sie. Such dir am Rand einen Hintergrund aus. Siehst du noch Grün? Tipp auf „Einstellen“ und dann im Bild auf das Tuch.','Ist überall der neue Hintergrund zu sehen und das Tuch ganz weg?','Fehlt ein Stück von dir? Schieb „Wie viel Grün wegfällt“ ein bisschen nach links.',
   'Fotografiert wird nur, wer Ja gesagt hat. Die Aufsicht ist dabei.'],
  ['Foto machen und prüfen','Tipp auf den großen runden Knopf. Schau dir Gesicht, Haare und Hände an. Willst du das Foto behalten, tipp auf „Sichern“.','Ist alles von dir drauf und kein grüner Rand zu sehen?','Fehlt etwas? Tipp auf „Löschen“, ändere eine Sache und mach ein neues Foto.',
   'Schließt du die Fotobox, sind alle Fotos darin gelöscht. Zeig ein Foto nur herum, wenn alle darauf Ja sagen.']
 ].map(([title,text,check,help,limit],i)=>({id:'greenscreen-'+(i+1),title,text,check,help,limit,unchecked:true,cards:[],art:'greenscreen',frame:i}))})
const revisedWorkshopBooks=['vinyl','bag','woodsign','bridge','audio','video','light','greenscreen']
for(const g of guides){
 if(revisedWorkshopBooks.includes(g.id))g.revision=2
 g.safety={
 key:'Kein Druckstart. Du planst nur am Bildschirm. Gedruckt wird später, zusammen mit der Aufsicht.',
 holder:'Kein Druckstart. Du planst nur am Bildschirm. Gedruckt wird später, zusammen mit der Aufsicht.',
 light:'Nutze nur das virtuelle Modell im Heft. Lass echte Bauteile und Stromquellen liegen.',
 audio:'Nimm nur dein Papiergeräusch auf. Bei einer Stimme stoppe die Aufnahme. Speichere die Datei lokal.',
 video:'Filme nur eigene Gegenstände. Stoppe bei Personen oder Stimmen. Speichere den Film lokal.',
 bridge:'Teste am flachen Tisch mit Aufsicht und höchstens zehn Papierchips.',
 greenscreen:'Fotografiert wird nur, wer Ja gesagt hat. Schließt du die Fotobox, sind alle Fotos darin gelöscht.',
 vinyl:'Stopp vor Schneiden oder Pressen. Zeige der Aufsicht deine Papierproben.',
 bag:'Stopp vor Schere und Nadel. Zeige der Aufsicht zuerst deine Papierproben.',
 woodsign:'Stopp vor Sägen, Schneiden oder Gravieren. Zeige der Aufsicht deine Papierprobe.'
 }[g.id]
}

// Beim Mischen lokaler Baupläne gehören die Grenzen zum einzelnen Schritt.
const stepSources=new Map(guides.flatMap(g=>g.steps.map(s=>[s.id,g])))
function stepSource(s){return stepSources.get(s.id)||guide}
function stepLimit(s){
 const g=stepSource(s)
 return g.steps.find(x=>x.id===s.id)?.limit||g.safety||'Nur den Entwurf besprechen. Vor jeder Umsetzung die Aufsicht fragen.'
}
function stepHint(s){
 if(s.hint)return s.hint
 const g=stepSource(s), i=g.steps.findIndex(x=>x.id===s.id)
 return stepAlt[g.id]?.[i]||modelAlt[g.id+i]||g.goal
}
function stepHelp(s){
 const g=stepSource(s)
 return s.help||pageTips[g.id]?.[s.frame]||g.help||guide.help
}

const pageTips={
 holder:['Lege die Null des Lineals an die Unterkante. Notiere beide Messwerte getrennt.','Der freie Platz auf beiden Seiten zusammen heißt Spiel. Ziehe die Kartendicke von der Schlitzbreite ab.','Siehst du 60 mm Breite? Drehe den Fuß, bis du auf die kurze Seite schaust.','Der Fuß ist 12 mm hoch. Der rote Quader reicht von 4 bis 14 mm. Auf jeder Seite bleiben 11,5 mm bis zur langen Außenkante.','Ist der Schlitz 12 mm tief, fehlt der Boden. Löse die Gruppe und setze die Unterkante der Bohrung wieder auf 4 mm.','Das Bild ist eine Zeichnung. Ob die echte Karte passt, zeigt erst eine Probe.'],
 bag:['Berührt die Vorlage die Naht? Verschiebe sie zur Mitte und miss erneut.','Berühren sich die Spitzen fast? Zeichne das Tal tiefer ein.','Liegt ein Muster im Schatten? Tausche die Plätze und prüfe erneut.','Sind beide hohen Spitzen links? Dreh das Original um, leg das zweite Blatt darauf und halte beide ans Fenster. So kannst du die Linien durchzeichnen.','Sind die Blätter vertauscht? Prüfe die hohe Spitze und beschrifte sie erneut.','Fehlt die Naht in der Skizze? Zeichne sie ein und trage den Abstand ein.'],
 bridge:['Hast du außen gemessen? Setze die Null an die Innenkante.','Zeigt das Zickzack die lange Seite? Skizziere vom kurzen Ende aus.','Ragt ein Ende weiter über? Schiebe das Blatt wieder in die Mitte.','Zeigen die Falten quer zur Lücke? Drehe das Blatt und prüfe beide Auflager.','Hängt das glatte Blatt schon ohne Chips durch? Schreib eine 0 auf, das ist auch ein Ergebnis. Hat sich bei zehn Chips nichts gesenkt, weißt du noch nicht, wie viel das Blatt höchstens trägt.'],
 light:['Ist der Hebel mit dem Kontakt verbunden? Zeichne den Hebel schräg nach oben.','Fehlt ein Punkt? Suche auf der anderen Seite des Symbols.','Hast du eine Lücke unten markiert? Vergleiche den durchgehenden blauen Rückweg.','Siehst du den Unterschied schlecht? Schau auf die zwei Kontakte am Schalter und auf die Beschriftung der Lampe.'],
 audio:['Hörst du eine Stimme? Stoppe. Eine Stimme darfst du nur aufnehmen, wenn die Person Bescheid weiß und freiwillig Ja sagt. Ob das bei euch geht, klärt vorher die Schule.','Hast du die beiden Knüllgeräusche vertauscht? Nummeriere die drei Felder.','Fehlt der Anfang? Lass vor dem ersten Geräusch kurz Ruhe und nimm erneut auf.','Ist ein Geräusch abgeschnitten? Hole den Schnitt in der Kopie zurück und kürze nur die Pause.'],
 video:['Fehlt der Zwischenschritt? Zeichne die Falte groß in Bild 2.','Siehst du fremde Bilder oder hörst du Stimmen? Stoppe und richte die Szene neu ein. Die Schule klärt vorab die Rechte für fremdes Material und Aufnahmen von Personen.','Ist die Falte unscharf? Stütze die Kamera ab und stell sie auf die Falte scharf.','Fehlt ein Bildwechsel oder stimmen die Zeiten nicht? Miss Clip 1, 2 und 3 einzeln nach.'],
 vinyl:['Liegt eine Ecke auf einer Naht? Verschiebe das Rechteck und prüfe alle Ecken.','Bleibt der Umriss offen? Verbinde den letzten Punkt mit dem ersten.','Verschwimmt das Motiv auf dem Stoff? Wähle eine Farbe, die sich deutlicher abhebt.','Sind beide hohen Spitzen links? Zeichne die hohe Spitze der Kopie rechts.','Liegt die hohe Spitze rechts? Öffne die Vorlage noch einmal. Kein PC frei? Nimm dein Original auf Papier mit zu Schritt 6.','Ist die Außenseite unklar? Zeige und beschrifte das Original vor der Übergabe.'],
 woodsign:['Steht das Blatt hochkant? Dreh es, bis die 100-mm-Kante oben liegt.','Ist die Innenfläche zu groß? Ziehe je Seite zweimal 8 mm ab.','Berührt die Spitze den Rand? Rücke den ganzen Pfeil nach innen.','Geht die Spitze vor dem Muster unter? Zeichne sie auf der Papierprobe breiter.','Siehst du einen Rahmen? Öffne die Vorlage noch einmal. Kein PC frei? Vergleiche in Schritt 6 mit dem Pfeil im Bild.','Misst die Kante weniger als 100 mm? Drucke in Originalgröße oder zeichne sie neu.']
}
