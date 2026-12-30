// Geräteführerschein: Gerät kennenlernen, Möglichkeiten, Programm, Sicherheit, Üben, Fragen, Praxis.
// Antworten bleiben nur im Arbeitsspeicher. An einem gemeinsamen PC gehört der Stand sonst dem falschen Kind.
// Der Führerschein selbst ist ein Blatt Papier, die Lehrkraft füllt es aus.
const allPassStations=[['teile','Kennenlernen'],['koennen','Möglichkeiten'],['programm','Programm'],['sicher','Sicherheit'],['ueben','Üben'],['fragen','Fragen'],['praxis','Praxis']]
const passArt=(()=>{
 const ink='#192f45',light='#eef2f6',mid='#c9d3da',dark='#3d4c5b',yellow='#ffcf61',blue='#9cc3f2',orange='#f0a24a',green='#5fae7c'
 const r=(x,y,w,h,f=light,rx=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${ink}" stroke-width="2"/>`
 const l=(d,w=2,c=ink)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const s=(d,f=light)=>`<path d="${d}" fill="${f}" stroke="${ink}" stroke-width="2"/>`
 const c=(x,y,q,f=light)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${ink}" stroke-width="2"/>`
 return {
  // Aufbau nach Quick Start S. 3, 8, 13 und 19. Vereinfacht, ohne Maßstab.
  a1mini:(roll=yellow)=>r(250,176,44,10,mid)+c(300,181,42,roll)+c(300,181,15,'#fff')+l('M163 76C166 6 290 4 298 96V140',3,'#c98a00')+
   r(226,60,26,226,mid)+l('M239 70V276',2)+r(60,120,206,16,light)+r(244,106,40,42,light)+
   r(140,88,46,66,dark)+s('M155 154h16l-5 14h-6Z',orange)+
   r(52,136,22,18,light)+r(66,238,156,9,yellow,2)+r(78,248,130,10,mid,2)+
   s('M70 262H262L300 262V292H70Z',light)+s('M236 262L292 262 302 290H240Z',mid)+s('M246 266h40l7 18h-44Z','#fff')+
   l('M110 302H78m8-6-8 6 8 6M170 302h32m-8-6 8 6-8 6',2),
  // Aufbau nach Handbuch S. 14 bis 16 und S. 21. Vereinfacht, ohne Maßstab.
  h2d:()=>s('M92 62C92 12 268 12 268 62Z','#fff')+r(84,58,192,34,light)+[0,1,2,3].map(i=>c(114+i*44,52,17,[green,yellow,blue,'#fff'][i])+c(114+i*44,52,5,mid)).join('')+
   r(70,96,220,210,light,10)+r(82,106,60,28,'#fff')+r(82,142,196,152,'#f8fafc')+r(88,158,184,8,mid,2)+
   r(152,146,56,34,dark)+s('M161 180h12l-4 11h-4Z',orange)+s('M187 180h12l-4 11h-4Z',orange)+
   r(106,252,148,8,yellow,2)+r(98,262,164,10,mid,2)+l('M112 273v18M248 273v18')+l('M272 200v44',4),
  // Aufbau nach Kurzanleitung S. 2 und 3. Vereinfacht, ohne Maßstab.
  m1ultra:()=>s('M58 144L84 24H276L302 144Z','#f6c27a')+s('M78 134L98 38H262L282 134Z','#fbdcae')+
   r(44,144,272,24,light)+s('M44 168H316L336 262H24Z','#fff')+s('M66 178H294L308 236H52Z',dark)+
   s('M92 190H268L276 228H84Z',yellow)+l('M62 182H298',5,mid)+r(112,160,40,40,light)+r(154,160,44,40,mid)+s('M170 200h12l-6 12Z',orange)+
   r(24,262,312,36,light)+c(300,280,9,mid)+c(270,280,4,green)+c(284,280,3,dark)
 }
})()
const licenses=[
{id:'a1mini',name:'A1 mini',kind:'3D-Drucker mit einer Farbrolle',work:'Digital',
 lead:'Er legt geschmolzenen Kunststoff Schicht für Schicht aufeinander. Bei uns läuft er mit einer Rolle am Halter, also mit einer Farbe.',
 alt:'Offener 3D-Drucker von vorn: rechts die Säule mit Farbrolle, davor Arm und Druckkopf, unten die Druckplatte',
 parts:[
  [312,206,'Farbrolle','Hier hängt das Filament. So heißt der Kunststofffaden, aus dem gedruckt wird.','Zeig, in welche Richtung der Faden läuft.'],
  [163,108,'Druckkopf','Er zieht den Faden ein und fährt an seinem Arm nach links und rechts.','Such den Arm, an dem er hängt.'],
  [163,164,'Düse · heiß','Hier kommt der Kunststoff flüssig heraus. Die Düse kann laut Hersteller bis 300 °C heiß werden.','Zeig aus der Entfernung darauf. Hand weg.'],
  [122,242,'Druckplatte · warm','Darauf wächst dein Teil. Sie fährt nach vorn und hinten, auch über den Rand des Geräts hinaus.','Wie viel Platz braucht sie vor und hinter dem Drucker?'],
  [239,196,'Säule','Der Arm klettert an ihr nach oben. So kommt eine Schicht auf die andere.','Wo ist der Arm bei der letzten Schicht?'],
  [270,275,'Bildschirm','Er zeigt, was der Drucker gerade macht. Tippen darf nur, wer hier eingewiesen ist.','Lies ab, was gerade auf dem Bildschirm steht.']],
 uses:[
  ['Einfarbige Teile','Anhänger, Spielfiguren und Halter. Alles aus der Rolle, die gerade hängt.'],
  ['Teile bis 18 cm','Der Druckraum ist ein Würfel mit 180 mm Kante. Was größer ist, teilst du auf.'],
  ['Teile zum Zusammenstecken','Drucke Deckel und Dose einzeln. Probier die Passung zuerst an einem kleinen Muster.'],
  ['Andere Farbe','Dafür kommt eine andere Rolle an den Halter. Das macht, wer dafür angelernt ist, sonst die Lehrkraft. Mehrere Farben in einem Teil sind eine Aufgabe für den H2D.'],
  ['Andere Materialien','PLA ist das Material in unseren Beispielen. PETG und TPU nennt der Hersteller auch. Was hier erlaubt ist, sagt die Lehrkraft.'],
  ['Zeitraffer','Eine Kamera kann den Druck filmen. Ob sie an ist, entscheidet die Lehrkraft. Menschen gehören nicht aufs Bild.'],
  ['Das kann er nicht','Essbares, echtes Metall und Teile über 18 cm. Schnell geht es auch selten, plane Zeit ein.']],
 program:[
  ['model','8 100 320 110',[12,102,200,76],'Drucker prüfen','Oben links steht „Bambu Lab A1 mini“. Steht da etwas anderes, sag Bescheid.'],
  ['model','936 720 340 72',[950,742,126,18],'Größe lesen','Unten rechts stehen die Maße in Millimetern. Passt das zu deiner Skizze?'],
  ['settings','8 400 370 120',[218,460,108,24],'Schichthöhe finden','Unter „Qualität“ steht die Schichthöhe. 0,2 mm heißt: Fünf Schichten sind 1 mm hoch.'],
  ['staerke','8 600 370 190',[218,700,108,24],'Füllung finden','Unter „Stärke“ steht die Fülldichte. 15 % heißt, innen ist viel Luft.'],
  ['model','900 32 360 44',[914,40,158,28],'Slicen','„Druckplatte slicen“ zerlegt dein Teil in Schichten. Dabei rechnet nur der PC.'],
  ['layers','590 276 690 304',[1234,424,38,38],'Schichten ansehen','Zieh den Griff rechts nach unten und oben. Such Lücken und prüf das Loch.'],
  ['layers','900 32 360 44',[1076,40,176,28],'Hier ist Schluss','„Druckplatte drucken“ schickt das Teil los. Das klickt nur die Lehrkraft.']],
 credit:'Bambu Studio 2.5.0 · eigene Aufnahmen, A1 mini',
 rules:[
  ['Abstand halten','Die Platte fährt nach vorn und hinten, der Kopf hin und her. Beides kann klemmen.'],
  ['Nichts anfassen','Düse und Platte sind heiß. Auch nach dem Druck erst warten, bis die Lehrkraft sagt: abgekühlt.'],
  ['Stopp rufen','Es stinkt, qualmt oder der Kunststoff liegt als Knäuel da? Ruf laut „Stopp“ und geh einen Schritt zurück.'],
  ['Nicht selbst retten','Greif nie hinein, auch nicht schnell. Die Lehrkraft hält an.']],
 maker:'Bambu Lab schreibt: Das Produkt darf nicht von Kindern verwendet werden.',
 lights:null,
 questions:[
  ['Woran erkennst du den heißesten Teil?',['An der Farbrolle','An der Säule','An der Düse unten am Druckkopf'],2,'Aus der Düse kommt flüssiger Kunststoff. Sie kann bis 300 °C heiß werden.'],
  ['Dein Teil ist 200 mm lang. Passt es liegend und gerade auf den A1 mini?',['Nein, es ist zu lang','Ja, das passt'],0,'Der Druckraum ist 180 mm lang. Teile es auf oder nimm mit der Lehrkraft den H2D.'],
  ['Du willst einen Anhänger in Rot und Blau aus einem Stück. Was sagst du?',['Der A1 mini macht das hier von allein','Unser A1 mini hat eine Rolle. Ich frage nach dem H2D'],1,'Bei uns hängt am A1 mini eine einzige Rolle.'],
  ['Du klickst „Druckplatte slicen“. Was passiert?',['Der PC zerlegt das Teil in Schichten','Der Drucker startet','Das Teil wird gelöscht'],0,'Slicen heißt rechnen. Gedruckt wird erst nach „Druckplatte drucken“.'],
  ['Der Kunststoff liegt als Knäuel auf der Platte. Was machst du zuerst?',['Das Knäuel schnell wegziehen','Warten, ob es besser wird','„Stopp“ rufen und Abstand halten'],2,'Der Kopf fährt weiter und ist heiß. Anhalten ist Sache der Lehrkraft.'],
  ['Der Druck ist fertig. Darfst du dein Teil sofort abnehmen?',['Ja, es ist ja meins','Nein, erst nach dem Abkühlen und wenn die Lehrkraft Ja sagt'],1,'Platte und Teil sind noch warm.']],
 practice:['Am ausgeschalteten Gerät Druckkopf, Düse, Platte, Rolle und Bildschirm zeigen','Erklären, wohin sich Platte und Kopf bewegen','In Bambu Studio Drucker, Größe, Schichthöhe und Fülldichte finden','Ein Teil slicen und die erste und letzte Schicht zeigen','Sagen, wann „Stopp“ gerufen wird und wer anhält'],
 sources:[['Bambu Lab · A1 mini, Quick Start, S. 3, 8, 13, 19 und 22','https://cdn1.bambulab.com/documentation/Quick%20Start%20Guide%20for%20A1%20mini%20Combo.pdf'],['Bambu Lab · A1 mini, Sicherheitsrichtlinien, S. 11 und 12','https://csm.bblcdn.com/hub/7b3966a4de8c448f965b1f071ef18962.pdf#page=11']]},
{id:'h2d',name:'H2D',kind:'3D-Drucker mit zwei Düsen und AMS 2 Pro',work:'Digital',
 lead:'Der große Drucker mit Gehäuse. Er hat zwei Düsen, und das AMS 2 Pro hält vier Rollen bereit.',
 alt:'Geschlossener 3D-Drucker von vorn: oben das AMS mit vier Rollen, darunter Bildschirm, Druckkopf mit zwei Düsen und Druckplatte',
 parts:[
  [180,78,'AMS 2 Pro','Die Box für vier Farbrollen. Sie schiebt den passenden Faden zum Drucker. Wo sie bei euch steht, kann anders sein als im Bild.','Zähl die Plätze. Welche Farbe liegt auf Platz 1?'],
  [112,120,'Bildschirm','Er zeigt Fortschritt, Temperaturen und Meldungen. 3D-Drucke werden hier oder am PC angehalten.','Lies ab, was gerade auf dem Bildschirm steht.'],
  [180,162,'Druckkopf','Er fährt oben im Gehäuse und trägt beide Düsen.','Schau durch die Scheibe. Wo steht er gerade?'],
  [193,186,'Zwei Düsen · heiß','Eine links, eine rechts. So wechselt der Drucker schneller die Farbe oder das Material.','Zeig von außen auf die linke Düse.'],
  [140,256,'Druckplatte · heiß','Sie wird beheizt, damit das Teil haftet. Beim Drucken wandert sie nach unten.','Wo ist die Platte bei der ersten Schicht?'],
  [272,222,'Tür','Hinter ihr ist es heiß und alles bewegt sich. Wann sie offen sein darf, regelt die Lehrkraft.','Frag nach der Türregel in eurer Werkstatt.']],
 uses:[
  ['Mehrfarbige Teile','Ein Namensschild mit bunter Schrift, ganz ohne Malen. Das AMS wechselt die Farbe.'],
  ['Große Teile','Eine Düse druckt auf 325 × 320 mm. Ein A4-Blatt passt locker darauf.'],
  ['Zwei Materialien','Hart und weich in einem Teil geht, wenn die Lehrkraft die Materialien dafür freigibt.'],
  ['Stützen aus anderem Material','Dann lösen sich Stützen leichter. Auch das stellt die Lehrkraft ein.'],
  ['Viele Teile auf einmal','Auf die große Platte passen mehrere Anhänger. Klebt einer nicht, sind aber alle in Gefahr.'],
  ['Filament trocknen','Feuchtes Filament druckt schlecht. Das AMS 2 Pro kann es trocknen, die Lehrkraft schaltet das ein.'],
  ['Zuschauen und Zeitraffer','Kameras zeigen den Druck am PC. Ob sie an sind, entscheidet die Lehrkraft. Menschen gehören nicht aufs Bild.'],
  ['Laser und Schneiden','Dafür gibt es eigene Zusatzteile. Sie gehören nicht zu diesem Führerschein.']],
 program:[
  ['h2farben','0 184 372 112',[186,218,96,24],'AMS erkennen','Es gibt eine linke und eine rechte Düse. Das kleine Symbol mit vier Rollen ist das AMS. Bei uns hängt es an der rechten Düse.'],
  ['h2farben','0 294 372 80',[6,330,358,34],'Farben sehen','Jede Rolle hat eine Nummer. Hier ist 1 grün und 2 gelb.'],
  ['h2farben','540 160 584 568',[1068,330,46,210],'Streifen am Rand','„Right nozzle only area“ heißt: Hier kommt nur die rechte Düse hin. Links gibt es das auch.'],
  ['h2farben','640 270 260 260',[664,300,46,46],'Reinigungsturm','Bei jedem Farbwechsel landet hier der Rest der alten Farbe. Der Turm entsteht von selbst und kommt in den Müll.'],
  ['h2gruppe','408 270 460 320',[457,356,164,188],'Farben verteilen','Nach „Druckplatte slicen“ fragt das Programm. Im Sparmodus teilt es die Farben selbst auf die Düsen auf.'],
  ['h2fehler','850 660 330 90',[852,668,324,78],'Rot heißt: lesen','Hier steht der Turm im falschen Streifen. Schieb ihn zur Mitte und slice noch einmal.'],
  ['h2ergebnis','790 68 392 324',[799,203,373,82],'Ergebnis prüfen','Oben stehen Gewicht und Zeit. Darunter siehst du, welche Farbe zu welcher Düse gehört. Drucken klickt nur die Lehrkraft.']],
 credit:'Bambu Studio 2.5.0 · eigene Aufnahmen, H2D mit einem AMS',
 rules:[
  ['Tür ist Grenze','Greif nie hinein, solange etwas läuft oder heiß ist. Ob die Tür zu bleibt, sagt die Lehrkraft.'],
  ['Nichts anfassen','Düsen, Platte und Innenraum sind heiß. Dein Teil nimmt die Lehrkraft heraus, wenn alles kalt ist.'],
  ['AMS in Ruhe lassen','Kein Ziehen am Faden, kein Drücken an Rollen. Klemmt etwas, sag, was der Bildschirm meldet.'],
  ['Stopp rufen','Es qualmt, stinkt oder kracht? Ruf laut „Stopp“ und geh zurück.']],
 maker:'Bambu Lab schreibt: Kinder und Unbefugte vom Drucker fernhalten.',
 lights:[['#fff','Weiß, langsam an und aus','Der Drucker wartet.'],['#f29a2e','Orange, läuft','Er bereitet den Druck vor und heizt.'],['#fff','Weiß mit Balken','Er druckt. Der Balken zeigt, wie weit.'],['#d43a2f','Rot, blinkt','Fehler. Lehrkraft holen.'],['#3f9d5f','Grün','Fertig. Warten, bis alles kalt ist.']],
 questions:[
  ['Wofür ist das AMS da?',['Es hält vier Rollen bereit und schiebt den richtigen Faden vor','Es kühlt den Druck','Es macht Fotos'],0,'Darum kann der H2D bei uns die Farbe wechseln.'],
  ['Neben deinem Teil steht ein bunter Klotz. Was ist das?',['Ein Fehler, sofort anhalten','Eine Stütze für dein Teil','Der Reinigungsturm, dort landen Farbreste'],2,'Er entsteht beim Farbwechsel von selbst und wird später entsorgt.'],
  ['Bambu Studio zeigt einen roten Kasten. Was machst du?',['Wegklicken und drucken','Lesen, was da steht, ändern und neu slicen'],1,'Im Beispiel stand der Turm in einem Streifen, den eine Düse nicht erreicht.'],
  ['Das Licht am Drucker blinkt rot. Was heißt das?',['Ein Fehler. Ich hole die Lehrkraft','Fertig','Er heizt auf'],0,'Grün heißt fertig. Orange heißt, er bereitet sich vor.'],
  ['Das Licht ist grün. Was machst du?',['Tür auf und Teil abziehen','Warten, bis alles kalt ist und die Lehrkraft es herausnimmt'],1,'Fertig heißt noch nicht kalt.'],
  ['Der Faden im AMS klemmt. Was machst du?',['Nichts anfassen und die Meldung vorlesen','Kräftig ziehen'],0,'So weiß die Lehrkraft gleich, wo sie nachsehen muss.']],
 practice:['Am ausgeschalteten Gerät AMS, Bildschirm, Düsen, Platte und Tür zeigen','Erklären, was das AMS macht und wozu der Reinigungsturm da ist','In Bambu Studio die zwei Düsen und die Farben finden','Eine rote Meldung vorlesen und sagen, was zu ändern ist','Drei Farben der Statusleuchte erklären','Sagen, wann „Stopp“ gerufen wird und wer anhält'],
 sources:[['Bambu Lab · H2D User Manual, S. 11, 12, 14 bis 17, 21, 23 bis 25, 33 und 70','https://csm.bblcdn.com/hub/4668d0ca43994ff3bff4b37f1a65c2e7.pdf']]},
{id:'m1ultra',name:'xTool M1 Ultra',kind:'Lasern, schneiden, zeichnen, drucken',work:'Digital',
 lead:'Vier Werkzeuge in einem Kasten. Wer sie kennt, weiß auch, was auf keinen Fall hineindarf.',
 alt:'Flacher weißer Kasten mit offenem orangefarbenem Deckel, innen Schlitten mit Werkzeug über gelbem Material',
 parts:[
  [180,86,'Deckel','Er hält das Laserlicht im Gerät. Beim Arbeiten bleibt er immer zu.','Wer darf ihn öffnen, und wann?'],
  [132,180,'Basisträger','Einer der beiden Halter am Schlitten, in der Zeichnung links. Hier sitzt zum Beispiel die feine Klinge.','Zeig von außen, wo er sitzt.'],
  [176,180,'Multifunktionshalter','Hier steckt die Lehrkraft das Laser-, Stift- oder Messerteil ein.','Welches Werkzeug steckt gerade?'],
  [240,210,'Arbeitsfläche','Hier liegt das Material. Der Laser erreicht höchstens 300 × 300 mm.','Passt ein A4-Blatt darauf? Miss nach.'],
  [270,280,'Anzeige','Die kleine Leuchte zeigt mit Farben, was das Gerät macht.','Welche Farbe siehst du gerade?'],
  [300,280,'Start/Stopp-Taste','Damit startet die Lehrkraft die Arbeit. Du kennst sie, du drückst sie nicht.','Zeig darauf, ohne zu drücken.']],
 uses:[
  ['Laser · schneiden','Formen aus dünnem Holz oder Pappe. Nur mit Material, das die Lehrkraft freigegeben hat.'],
  ['Laser · gravieren','Bilder und Schrift auf die Oberfläche brennen, zum Beispiel auf ein Holzschild.'],
  ['Klinge · schneiden','Papier, Karton, Stoff und Folie zum Aufbügeln. Dabei liegt das Material auf einer Schneidematte.'],
  ['Stift · zeichnen','Der Stift malt deine Linien exakt nach. Gut für Karten und zum Üben.'],
  ['Tinte · farbig drucken','Mit dem Tintenmodul kommt Farbe aufs Material. Die Lehrkraft setzt es ein.'],
  ['Beides nacheinander','Erst drucken, dann ausschneiden. So entstehen zum Beispiel Sticker.'],
  ['Folie übertragen','Die Klinge schneidet das Motiv aus Folie. Die Wärmepresse bringt es auf den Stoff. Sie ist heiß, das Pressen macht die Lehrkraft.'],
  ['Zusatzteile','Es gibt einen Drehaufsatz für runde Dinge und einen Folienstift für glänzende Schrift. Frag, was bei uns im Schrank liegt.']],
 program:null,
 programNote:'Hier fehlen noch echte Bilder aus xTool Studio. Eine Lehrkraft nimmt sie am Werkstatt-PC auf. Bis dahin hilft dir diese Reihenfolge.',
 flow:[
  ['Gerät wählen','Im Programm steht „M1 Ultra“.'],
  ['Motiv laden','Zum Beispiel deine SVG-Datei. Lies Breite und Höhe nach.'],
  ['Material nennen','Sag der Lehrkraft genau, was du hast. „So ein Plastik“ reicht nicht.'],
  ['Werkzeug wählen','Laser, Klinge, Stift oder Tinte. Es muss zum Material passen.'],
  ['Einstellungen prüfen lassen','Kraft und Tempo trägt die Lehrkraft ein oder kontrolliert sie.'],
  ['Vorschau ansehen','Liegt alles auf dem Material? Muss etwas gespiegelt sein?'],
  ['Hier ist Schluss','Senden und Starten macht nur die Lehrkraft.']],
 rules:[
  ['Deckel zu','Laserlicht kann Augen und Haut verletzen. Ist der Deckel offen, wird nicht gelasert.'],
  ['Nie allein laufen lassen','Beim Lasern kann etwas brennen. Eine eingewiesene erwachsene Person bleibt die ganze Zeit daneben.'],
  ['Kein Vinyl, kein PVC','Unter dem Laser entstehen giftige Dämpfe. Unbekanntes Material kommt auch nicht hinein.'],
  ['Finger weg von Klingen','Sie sind sehr scharf. Werkzeug wechselt nur die Lehrkraft.'],
  ['Stopp rufen','Flamme, viel Rauch oder ein Dauerton? Ruf laut „Stopp“ und geh zurück.']],
 maker:'xTool schreibt: Das Gerät gehört an Orte, an denen sich voraussichtlich keine Kinder aufhalten.',
 lights:[['#7d5bb5','Violett','Bereit und mit dem Programm verbunden.'],['#4f9be0','Blau, blinkt langsam','Bereit zum Start. Jetzt drückt nur die Lehrkraft.'],['#3f9d5f','Grün','Es arbeitet. Deckel zu lassen.'],['#e8b400','Gelb, blinkt','Deckel offen, Störung oder kleine Flamme. Stopp rufen.'],['#d43a2f','Rot, blinkt','Große Flamme oder schwere Störung. Stopp rufen und weg.']],
 questions:[
  ['Warum bleibt der Deckel beim Lasern zu?',['Damit es leiser ist','Damit kein Staub hineinkommt','Weil Laserlicht Augen und Haut verletzen kann'],2,'Der Deckel hält das gefährliche Licht im Gerät.'],
  ['Du hast Vinylfolie. Welches Werkzeug kommt infrage?',['Der Laser','Die Klinge'],1,'Vinyl unter dem Laser macht giftige Dämpfe. Schneiden geht mit der Klinge.'],
  ['Du findest ein Stück Plastik ohne Namen. Darf es unter den Laser?',['Nein, unbekanntes Material kommt nicht hinein','Ja, wenn es dünn ist'],0,'Niemand weiß, was beim Erhitzen herauskommt.'],
  ['Die Lehrkraft muss kurz raus, der Laser läuft noch. Was gilt?',['Ich passe solange auf','Das Gerät wird vorher angehalten'],1,'Beim Lasern bleibt immer eine eingewiesene erwachsene Person dabei.'],
  ['Die Anzeige blinkt gelb und es piept dauernd. Was machst du?',['Deckel auf und nachsehen','Lauter Musik anmachen','„Stopp“ rufen und zurückgehen'],2,'Gelb mit Dauerton kann eine kleine Flamme bedeuten.'],
  ['Wann liegt eine Schneidematte unter dem Material?',['Beim Schneiden mit der Klinge','Beim Schneiden mit dem Laser'],0,'Unter dem Laser hat die Matte nichts verloren.'],
  ['Wer wechselt die Klinge?',['Wer gerade dran ist','Nur die Lehrkraft'],1,'Die Klingen sind sehr scharf.']],
 practice:['Am ausgeschalteten Gerät Deckel, beide Halter, Arbeitsfläche, Anzeige und Start/Stopp-Taste zeigen','Fünf Materialproben ordnen: Laser, Klinge oder „kommt nicht hinein“','Alle Werkzeuge nennen und zu jedem ein Beispiel','Grün, Gelb und Rot an der Anzeige erklären','Sagen, warum der Deckel zu bleibt und immer jemand aufpasst','Sagen, wann „Stopp“ gerufen wird und wer anhält'],
 sources:[['xTool · M1 Ultra, Kurzanleitung Deutsch, S. 2, 3, 9 und 16, und User Guide','https://support.xtool.com/article/1396'],['xTool · Safety First','https://support.xtool.com/article/1491']]}
]
let license=null,passStation=0
// „Üben“ gibt es bei den Druckern. Für den xTool fehlen noch Übungen.
function stationsOf(l){return allPassStations.filter(s=>s[0]!=='ueben'||devices.includes(l.name))}
const passState={}
function passMemory(){
 return passState[license.id]??={part:0,screen:0,question:0,answers:{}}
}
function passRoute(){
 return license?'/'+license.id+'/'+stationsOf(license)[passStation][0]:''
}
// Liest den Teil des Links hinter „Fuehrerschein“. Liefert false, wenn es das Ziel nicht gibt.
function readPassRoute(id,station){
 license=null
 passStation=0
 if(id===undefined)return true
 license=licenses.find(l=>l.id===id)||null
 passStation=!license||station===undefined?0:stationsOf(license).findIndex(s=>s[0]===station)
 return !!license&&passStation>=0
}
function openPass(id,station=0){
 license=licenses.find(l=>l.id===id)||null
 passStation=station
 go('Fuehrerschein')
}
function passStep(i){
 openPass(license.id,i)
}
function machine(l,number=true,active=-1){
 return `<svg role="img" aria-label="${esc(l.alt)}" viewBox="0 0 360 316" stroke-linejoin="round" stroke-linecap="round" font-family="Arial,sans-serif" font-weight="700">${passArt[l.id]()}${number?l.parts.map(([x,y],i)=>`<g data-part="${i}"><circle cx="${x}" cy="${y}" r="${i===active?14:11}" fill="${i===active?'#e6351d':'#192f45'}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" fill="#fff">${i+1}</text></g>`).join(''):''}</svg>`
}
function passInvite(){
 return `<section class="passInvite" aria-labelledby="passTitle"><h2 id="passTitle">Geräteführerschein</h2>
 <div class="grid">${licenses.map(l=>`<button class="tile passTile" data-click="openPass('${l.id}')">${machine(l,false)}<strong>${l.name}</strong><small>${l.kind}</small></button>`).join('')}</div></section>`
}
function passPage(){
 if(!license)return heading(names.Academy,'Geräteführerschein','Such dir ein Gerät aus. Geh Station für Station durch, danach zeigst du der Lehrkraft, was du kannst.')+
  `<div class="notice">Der Führerschein zeigt, dass du das Gerät kennst. Starten und hineingreifen darf weiter nur die Lehrkraft.</div>
  <div class="grid passChoice">${licenses.map(l=>`<button class="tile passTile" data-click="openPass('${l.id}')">${machine(l,false)}<strong>${l.name}</strong><small>${l.kind}</small></button>`).join('')}</div>${role==='Lehrkraft'?passTeacher():''}`
 const passStations=stationsOf(license),last=passStations.length-1
 return `<div class="passPage"><div class="row passTop"><button data-click="openPass('')">← Geräte</button><div><div class="eyebrow">Geräteführerschein · fachlich ungeprüft</div><h1>${license.name}</h1></div></div>
 <nav class="passSteps${last>5?' seven':''}" aria-label="Stationen">${passStations.map(([,t],i)=>`<button ${i===passStation?'aria-current="step"':''} data-click="passStep(${i})"><b>${i+1}</b>${t}</button>`).join('')}</nav>
 <section class="panel passBody" data-station="${passStations[passStation][0]}" id="passBody" tabindex="-1">${passBody()}</section>
 <div class="row passTurn" id="passTurn">${passTurn()}</div></div>`
}
// Stationen mit mehreren Teilen, Bildern oder Fragen. „Weiter“ geht sie alle der Reihe nach durch.
function passSub(){
 const [key,list,next]={teile:['part',license.parts,'Nächster Teil'],programm:['screen',license.program,'Nächstes Bild'],fragen:['question',license.questions,'Nächste Frage']}[stationsOf(license)[passStation][0]]||[]
 return list?{key,next,at:passMemory()[key],last:list.length-1}:null
}
function passTurn(){
 const all=stationsOf(license),sub=passSub(),more=sub&&sub.at<sub.last,next=all[passStation+1]
 return `<button ${passStation||sub?.at?'':'disabled'} data-click="passMove(-1)">← Zurück</button><span class="spacer"></span>
 ${more||next?`<button class="primary" data-click="passMove(1)">${more?sub.next:'Weiter · '+next[1]} →</button>`:'<button class="primary" data-click="passPaper()">Führerschein drucken</button>'}`
}
function passMove(d){
 const sub=passSub()
 if(!sub||sub.at+d<0||sub.at+d>sub.last)return passStep(passStation+d)
 passMemory()[sub.key]=sub.at+d
 passRefresh(sub.key==='question'?'.passOptions button':d>0||!(passStation||sub.at+d)?'.passTurn .primary':'.passTurn button')
 if($('#passBody').getBoundingClientRect().top<0)$('#passBody').scrollIntoView()
}
function passBody(){
 return {teile:passParts,koennen:passUses,programm:passProgram,sicher:passSafety,ueben:passExercises,fragen:passQuestion,praxis:passPractice}[stationsOf(license)[passStation][0]]()
}
function passRefresh(focus){
 $('#passBody').innerHTML=passBody()
 $('#passTurn').innerHTML=passTurn()
 if(focus)$(focus)?.focus()
}
function passParts(){
 const i=passMemory().part,[,,title,text,task]=license.parts[i]
 return `<div class="passSplit"><figure>${machine(license,true,i)}<figcaption>Eigene Zeichnung, vereinfacht. Dein Gerät kann etwas anders aussehen.</figcaption></figure>
 <div><h2>Das ist der ${license.name}</h2><p>${license.lead}</p>
 <div class="passNumbers" role="group" aria-label="Teil wählen">${license.parts.map((p,j)=>`<button aria-pressed="${j===i}" aria-label="${j+1} · ${p[2]}" data-click="passPart(${j})">${j+1}</button>`).join('')}</div>
 <div class="passInfo" aria-live="polite"><h3>${i+1} · ${title}</h3><p>${text}</p><p class="passTry"><b>Probier es aus</b> ${task}</p></div></div></div>`
}
function passPart(i){
 passMemory().part=i
 passRefresh(`.passNumbers button:nth-child(${i+1})`)
}
function passUses(){
 return `<h2>Was kannst du damit machen?</h2><p>Lies alles durch. Such dir eine Sache aus, die du gern machen würdest.</p>
 <ul class="passUses">${license.uses.map(([t,d])=>`<li><strong>${t}</strong><p>${d}</p></li>`).join('')}</ul>`
}
function passStart(name){return `<button data-click="launch('${name}')">${name} öffnen</button>`}
function passProgram(){
 if(!license.program)return `<h2>Vom Motiv zum fertigen Auftrag</h2><p class="notice">${license.programNote}</p>
 <ol class="passFlow">${license.flow.map(([t,d])=>`<li><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol>${passStart('xTool Studio')}`
 // Alle Bilder vorladen, damit beim Wechseln nichts leer aufblitzt.
 for(const f of new Set(license.program.map(p=>p[0])))new Image().src='art/'+f+'.jpg'
 const i=passMemory().screen,[file,box,[x,y,w,h],title,text]=license.program[i]
 return `<h2>So findest du dich im Programm zurecht</h2>
 <div class="passSplit passScreen"><figure><svg role="img" aria-label="Bambu Studio, Ausschnitt: ${esc(title)}" viewBox="${box}"><image href="art/${file}.jpg" width="1280" height="800"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="#e6351d" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
 <figcaption>${license.credit} · <a href="art/${file}.jpg" target="_blank" rel="noopener">Ganzes Bild ↗</a></figcaption></figure>
 <div><div class="passNumbers" role="group" aria-label="Bild wählen">${license.program.map((p,j)=>`<button aria-pressed="${j===i}" aria-label="${j+1} · ${p[3]}" data-click="passLook(${j})">${j+1}</button>`).join('')}</div>
 <div class="passInfo" aria-live="polite"><h3>${i+1} · ${title}</h3><p>${text}</p></div>${passStart('Bambu Studio')}</div></div>`
}
function passLook(i){
 passMemory().screen=i
 passRefresh(`.passNumbers button:nth-child(${i+1})`)
}
function passSafety(){
 return `<h2>So bleibt ihr sicher</h2><div class="passSafe"><ol class="passFlow">${license.rules.map(([t,d])=>`<li><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol>
 ${license.lights?`<div><h3>Was sagt die Leuchte?</h3><ul class="passLights">${license.lights.map(([c,t,d])=>`<li><span style="background:${c}" aria-hidden="true"></span><div><b>${t}</b><br>${d}</div></li>`).join('')}</ul></div>`:''}</div>
 <p class="notice">${license.maker} Darum bedient hier nur die Lehrkraft.</p>`
}
function passRight(){
 const {answers}=passMemory()
 return license.questions.filter((q,i)=>answers[i]===q[2]).length
}
function passQuestion(){
 const m=passMemory(),i=m.question,[q,options,right,why]=license.questions[i],given=m.answers[i],done=passRight(),all=license.questions.length
 return `<div class="row"><h2>Frage ${i+1} von ${all}</h2><span class="spacer"></span><strong role="status">${done} richtig</strong></div>
 <p class="passAsk">${q}</p>
 <div class="passOptions" role="group" aria-label="Antworten">${options.map((o,j)=>`<button aria-pressed="${given===j}" ${given===j?`data-result="${j===right?'ja':'nein'}"`:''} data-click="passAnswer(${j})">${o}</button>`).join('')}</div>
 <div class="passReply" aria-live="polite">${given===undefined?'Tipp eine Antwort an. Du darfst so oft probieren, wie du willst.':given===right?`<b>Stimmt.</b> ${why}`:'<b>Noch nicht.</b> Schau noch mal hin und wähle neu.'}</div>
 ${done===all?'<p class="notice">Alle Fragen richtig. Geh jetzt mit der Lehrkraft zum Gerät.</p>':''}`
}
function passAnswer(j){
 const m=passMemory()
 m.answers[m.question]=j
 passRefresh(`.passOptions button:nth-child(${j+1})`)
}
function passPractice(){
 const all=license.questions.length
 return `<h2>Zeig, was du kannst</h2><p>Geh mit der Lehrkraft zum ausgeschalteten Gerät. Sie hakt auf dem Papier ab, was du gezeigt hast.</p>
 <ol class="passFlow">${license.practice.map(t=>`<li><strong>${t}</strong></li>`).join('')}</ol>
 <p>Fragen: <b>${passRight()} von ${all} richtig.</b> ${passRight()<all?'Hol die fehlenden vorher nach.':''}</p>
 <p class="notice">Name und Ergebnis stehen nur auf dem Papier. Der MakerHub speichert davon nichts. Beim Neuladen sind auch deine Antworten weg.</p>`
}
function passPaper(){
 const l=license
 booklet(`<section class="spread passPaper"><b class="folio">Geräteführerschein · ${l.name} · R1 · fachlich ungeprüft</b>
 <div class="passCard"><div>${machine(l,false)}<p>Name</p><p>Klasse</p><p>Datum</p></div>
 <div><h2>${l.name}</h2><p><b>Praktisch gezeigt</b></p><ul>${l.practice.map(t=>`<li>${t}</li>`).join('')}</ul>
 <p><b>Das darf ich hier mit Aufsicht</b> · füllt die Lehrkraft aus</p><ul><li>Am PC vorbereiten</li><li>Zusehen und „Stopp“ rufen</li><li class="passFree"></li></ul></div></div>
 <p class="passSign"><span>Unterschrift Lehrkraft</span><span>Gilt bis</span></p>
 <footer>Zeigt Wissen über das Gerät. Kein Schein zum Starten, Öffnen oder Hineingreifen. ${l.maker}</footer></section>`)
}
function passTeacher(){
 return `<section class="panel"><h2>Für die Lehrkraft</h2><p>Die Hersteller aller drei Geräte schließen Kinder als Bediener aus oder verlangen Abstand. Der Führerschein ist darum als Nachweis für Wissen gebaut. Ob und was Lernende am Gerät tun, entscheidet die Schule mit ihrer Gefährdungsbeurteilung.</p>
 <p>Inhalte aus den Herstellerunterlagen zusammengestellt, am Schulgerät noch nicht geprüft.</p>
 ${licenses.map(l=>`<p><b>${l.name}</b><br>${l.sources.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('<br>')}</p>`).join('')}</section>`
}
