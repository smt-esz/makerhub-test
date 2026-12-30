// Gemeinsame, statische Zeichnungen für Heft, Druck, Regal und Bauplan.
// Keine SVG-IDs: Ein Bauplan kann denselben Schritt mehrfach enthalten.
const stepArt=(()=>{
 const ink='#192f45',base='#ffcf61',added='#145bc4',cut='#ac3626',move='#00705e',paper='#fff'
 const line=(d,color=ink,w=2,dash='')=>`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-dasharray="${dash||'none'}"/>`
 const shape=(d,fill=base,color=ink,w=2)=>`<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"/>`
 const rect=(x,y,w,h,fill=paper,color=ink,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${color}" stroke-width="${sw}"/>`
 const dot=(x,y,r,fill=ink,color=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`
 const label=(x,y,t,c=ink,size=16,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${align}">${esc(String(t))}</text>`
 const group=(transform,body)=>`<g transform="${transform}">${body}</g>`
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const arrow=(x,y,length,angle=0)=>group(`translate(${x} ${y}) rotate(${angle})`,line(`M0 0H${length}m-8 -6 8 6-8 6`,move,3))
 const across=(x,y,w)=>line(`M${x} ${y-5}v10m0-5h${w}m0-5v10`,ink,1.5)
 const down=(x,y,h)=>line(`M${x-5} ${y}h10m-5 0v${h}m-5 0h10`,ink,1.5)
 const frame=(alt,body,note)=>`<svg role="img" aria-label="${esc(alt)}" viewBox="0 0 360 224" font-family="Arial,sans-serif" font-weight="600" stroke-linejoin="round" stroke-linecap="round">${body}${label(180,213,note)}</svg>`
 // 5 Zeichnungseinheiten pro mm. Längsschnitt auf Höhe der Lochmitte.
 // Schrägbild, 4 Einheiten pro mm. Boden als Raster, Nullpunkt an der linken vorderen Ecke.
 function onSurface(){
  const at=(x,y,z=0)=>`${128+x*4+y*2.2} ${152-y*1.7-z*4}`
  const face=(points,fill)=>shape('M'+points.map(p=>at(...p)).join('L')+'Z',fill)
  return face([[-14,-10],[40,-10],[40,34],[-14,34]],'#e3eefb')+
   repeat(8,j=>line(`M${at(-8+j*6,-10)}L${at(-8+j*6,34)}`,'#b3cbe4',1))+repeat(7,j=>line(`M${at(-14,-4+j*6)}L${at(40,-4+j*6)}`,'#b3cbe4',1))+
   face([[0,0],[20,0],[20,0,20],[0,0,20]],base)+face([[20,0],[20,20],[20,20,20],[20,0,20]],'#dc9f1c')+face([[0,0,20],[20,0,20],[20,20,20],[0,20,20]],'#ffe09a')+
   line(`M${at(0,0)}L${at(34,0)}`,added,3.5)+repeat(6,j=>line(`M${at(5+j*5,0)}v6`,added,2))+
   dot(128,152,7,paper,cut)+dot(128,152,2.5,cut,cut)+arrow(66,120,42,33)+label(50,107,'0')+label(286,58,'Quader')+line('M258 58H232',ink,1.5)+
   label(318,170,'Lineal',added)+line('M288 165L250 155',added,1.5)
 }
 // Echte Aufnahme aus Bambu Studio. Der Ausschnitt zeigt Bauteil und Griff, Rot zeigt die Stelle zum Ziehen.
 const layerShot=()=>'<image href="art/layers.jpg" width="1280" height="800" transform="translate(-348 -136.25) scale(.55)" clip-path="inset(255px 0px 203px 640px)"/>'+
  rect(330,93,23,26,'none',cut,3)+line('M341 60V86m-5 -6 5 6 5 -6M341 152V126m-5 6 5 -6 5 6',cut,2.5)
 function tag(i){
  if(i===1)return [onSurface(),'Skizze · kein Programmbild']
  const tool=i===3,open=i===4
  const top=rect(55,36,250,100,base)+across(55,26,250)+label(180,19,'50 mm')+
   down(316,36,100)+label(338,91,'20')+line('M45 86H315',ink,1.4,'9 4 2 4')
  const section=(open?rect(55,165,20,20,base)+rect(105,165,200,20,base):rect(55,165,250,20,base))+
   down(316,165,20)+label(338,181,'4')
  const bore=dot(90,86,15,tool?'#ffded3':paper,tool?cut:ink)+line('M101 75L120 56H135')+label(159,61,'Ø 6')+
   line('M75 103V185M105 103V185',ink,1.2,'4 4')
  const mark=dot(90,86,2,cut,cut)+line('M81 86h18M90 77v18',cut,1.5)+
   rect(75,145,30,40,'#ffded3',cut)+line('M75 155l10-10M75 165l20-20M75 175l30-30M75 185l30-30M85 185l20-20M95 185l10-10',cut,1.6)+
   down(42,145,40)+label(23,171,'8',cut)+label(225,119,'Bohrung',cut)+arrow(151,99,36,190)
  const result=across(55,115,20)+line('M65 120v7h43',ink,1.5)+label(159,130,'4 mm Rand')+
   arrow(90,149,39,90)+label(206,180,'offen',ink,15)+line('M174 175H115',ink,1.5)
  return [top+section+(tool||open?bore:'')+(tool?mark:open?result:label(180,71,'Quader')+label(180,119,'Von oben')+label(180,180,'Von der Seite',ink,15)),
   ['Maße in mm · oben und Seite','Rot schraffiert · das fällt weg','Gruppiert · das Loch geht durch'][i-2]]
 }
 // Schritte 7 bis 13. Reine Ablaufskizzen, keine nachgebauten Programmbilder.
 const plate=(x,y,s)=>rect(x,y,50*s,20*s,base)+dot(x+7*s,y+10*s,3*s,paper)
 const person=(x,y,color=move)=>dot(x,y,13,paper,color)+shape(`M${x-20} ${y+50}v-14q0-18 20-18t20 18v14Z`,paper,color)
 const ring=(x,y,r=25)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ink}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c9d3da" stroke-width="3"/>`
 const hook=d=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="7"/><path d="${d}" fill="none" stroke="#c9d3da" stroke-width="3"/>`
 function finish(i){
  if(i===6)return [label(83,52,'Dein Modell')+plate(23,78,2.4)+arrow(153,102,42)+
   shape('M212 66h42l10 12h74v88H212Z','#e8edf0')+rect(228,92,94,50,paper,added)+label(275,113,'Anhänger',ink,15)+label(275,132,'+ Datum',added,15)+
   label(275,52,'Vereinbarter Ordner',ink,15),'Ablauf · kein Programmbild']
  if(i===7){
   const lines=[k=>line(`M${k*7+3} 40v-40`,'#a86f12',1.4),k=>k>10?'':[1,-1].map(d=>{const t=k*13-34,from=Math.max(0,-t),to=Math.min(40,100-t);return line(d>0?`M${t+from} ${40-from}L${t+to} ${40-to}`:`M${t+from} ${from}L${t+to} ${to}`,'#a86f12',1.2)}).join(''),k=>k<6?line(`M0 ${k*7+2}h100`,'#a86f12',1.4):'']
   return [label(180,26,'Ist das Loch überall offen?')+repeat(3,j=>group(`translate(${14+j*116} 88)`,
    rect(0,0,100,40,base)+repeat(14,lines[j])+rect(0,0,100,40,'none')+dot(14,20,8,paper)+arrow(14,-34,24,90))+
    label(64+j*116,155,['Unten','Mitte','Oben'][j])+label(64+j*116,180,j+1,added)),'Drei Schichten · kein Programmbild']
  }
  if(i===8)return [rect(92,30,176,112,paper,ink,3)+rect(170,142,20,18,'#b9c6cf')+rect(142,160,76,9,'#b9c6cf')+
   group('translate(120 50) scale(2.4)',rect(0,0,50,20,base,ink,1)+dot(7,10,3,paper))+label(180,126,'Anhänger',ink,15)+
   person(42,88,ink)+label(42,170,'Du')+person(318,82)+label(313,164,'Aufsicht',move),'Zusammen auf die Datei schauen']
  if(i===9)return [person(52,92,ink)+label(52,170,'Du')+
   rect(116,150,136,9,'#b9c6cf')+rect(242,40,10,110,'#b9c6cf')+rect(122,62,124,13,'#e8edf0')+
   shape('M166 75h28v36l-14 18-14-18Z','#ffded3',cut)+line('M140 143H180',base,9)+line('M180 129v10',base,3)+
   label(183,30,'Drucker')+label(183,180,'Erste Schicht',ink,15)+person(317,92)+label(315,170,'Aufsicht',move),'Gemeinsam starten und zuschauen']
  if(i===10)return [rect(28,120,124,9,'#b9c6cf')+rect(64,110,50,10,base)+dot(90,62,26,paper)+line('M90 44V62L103 70',ink,3)+
   label(90,180,'1 · Warten, bis kalt',ink,15)+line('M180 40V184','#94a7b5',1.5)+
   line('M206 132Q270 88 334 132','#94a7b5',9)+rect(245,76,50,10,base)+arrow(270,70,28,-90)+group('translate(204 34) scale(.6)',person(20,14,ink))+group('translate(312 34) scale(.6)',person(20,14))+label(271,180,'2 · Platte biegen',ink,15),'Zusammen vom Drucker nehmen']
  if(i===11)return [across(14,58,120)+label(74,48,'Länge',ink,15)+plate(14,76,2.4)+down(145,76,48)+label(174,105,'Breite',ink,15)+
   line('M31 116V146',ink,1.5,'4 4')+label(38,164,'Loch',ink,15)+
   ['50','20','4','6'].map((t,j)=>label(247,78+j*32,['Länge','Breite','Höhe','Loch'][j]+' '+t,ink,15)+line(`M292 ${80+j*32}h54`,added,2)).join('')+
   label(244,46,'Plan · mm',ink,15)+label(319,46,'Messung',added,15),'Trage nur eigene Messwerte ein']
  // Drei Zustände derselben Handlung. Das rote Ende zeigt, wie weit der Ring gedreht ist.
  const end=x=>shape(`M${x} 104h58l-5 9 5 8-5 8 5 9H${x}Z`)+dot(x+16,121,7,paper)
  return [ring(48,62)+end(32)+line('M48 90V120',ink,6)+dot(48,122,4,cut,cut)+arrow(84,66,28,90)+
   ring(155,121)+end(164)+hook('M180 121a25 25 0 0 1 -25 25')+dot(130,121,5,cut,cut)+
    line('M119 112a37 37 0 0 1 25 -26m-10 -3 10 3-4 9',move,3)+
   ring(289,101)+end(288)+hook('M304 121a25 25 0 0 1 -15 5')+
   ['1 · Einfädeln','2 · Drehen','3 · Hängt frei'].map((t,j)=>label([62,178,300][j],178,t,ink,15)).join('')+label(180,24,'Das rote Ende geht durch das Loch',cut,15),'Weiterdrehen, bis der Ring frei hängt']
 }
 // Das fertige Stück für Titel- und Schlussseite.
 function result(k){
  if(k==='key')return frame('Fertiger Schlüsselanhänger. Der gelbe Anhänger hängt am Ring, der durch das runde Loch geht.',
   ring(100,92,42)+plate(92,74,4.6)+hook('M124.2 120a42 42 0 0 1 -34 13'),'Dein fertiger Anhänger')
  if(k==='bag')return frame('Fertiger Stoffbeutel mit blauem Bergmotiv. Kleine helle Stiche halten den Filz rundum fest.',tote+felt(116,82,1.6,true),'Dein fertiger Beutel')
 }
 // Der Blick folgt der langen Kante. 9 Einheiten pro mm, Spalt 1 mm als Beispiel.
 function stand(i){
  const slot=i>=4,card=i===5
  const foot=slot?shape('M72 80H175.5V152H184.5V80H288V188H72Z'):rect(72,80,216,108,base)
  const ruler=down(60,80,108)+label(35,140,'12')+across(72,70,216)+label(115,62,'24 mm')
  const split=down(299,80,72)+down(299,152,36)+label(325,121,'8')+label(325,176,'4')+
   line('M185 152H294',ink,1.3,'4 4')+label(237,176,'Boden')
  const tool=rect(175.5,62,9,90,'#ffded3',cut)+repeat(10,j=>line(`M176 ${71+j*9}l8-8`,cut,1.5))+
   line('M184 62L212 36H226',cut)+label(274,41,'10 mm',cut)+label(112,126,'Bohrung',cut)+arrow(151,120,18)
  const insert=rect(176.4,14,7.2,138,added,ink,1)+label(255,32,'Karte',added)+line('M225 27H185',added)+arrow(163,14,38,90)
  const empty=label(239,35,'Schlitz')+line('M208 31L180 55V129',ink,1.5)+arrow(163,14,38,90)
  return [foot+ruler+(i===2?label(180,140,'Fuß · 60 mm lang')+label(180,29,'Blick auf die kurze Seite'):
    split+(card?insert:slot?empty:tool)),
    ['Maße in mm','10 mm hoch, davon 8 mm im Fuß','12 mm = 8 mm Tiefe + 4 mm Boden','Beispiel · Karte 0,8 mm im 1-mm-Spalt'][i-2]]
 }
 function technical(k,i){
  if(k==='key'&&i===0)return diagram()
  const details=k==='holder'?stand:i>5?finish:tag
  if(k==='key'&&i===5)return frame(screenAlt.layers,layerShot(),'Bambu Studio · Schicht 10 von 20')
  if(stepAlt[k][i])return frame(stepAlt[k][i],...details(i))
  const notes=['Dicke vom Stapel ÷ 10','Papierprobe · dein Spalt']
  return frame(modelAlt[k+i],`<image href="art/${k+i}.webp" width="360" height="196"/>`,notes[i])
 }
 // Die Pfade stammen unverändert aus den beiden SVG-Übungsdateien.
 function motif(wood,flip=false,outline=false,fill=wood?'#17212d':added){
  const path=wood?signPath:peakPath
  const body=outline?line(path,added,1.15):shape(path,fill,'none',0)
  return flip?group('translate(80 0) scale(-1 1)',body):body
 }
 const dashed=(x,y,w,h,c=ink)=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c,1.7,'5 4')
 function peaks(x,y,scale,flip,outline=false){
  return group(`translate(${x} ${y}) scale(${scale})`,rect(0,0,80,50,paper,ink,1)+motif(false,flip,outline))
 }
 function pair(){
  return peaks(10,58,1.85,false)+peaks(202,58,1.85,true)+
   label(84,30,'Original')+label(276,30,'Spiegelprobe')+
   line('M180 38V174',ink,1.5,'5 5')+
   arrow(62,39,23,90)+arrow(298,39,23,90)+
   label(84,177,'links hoch',added)+label(276,177,'rechts hoch',added)
 }
 function design(k,i){
  const wood=k==='woodsign',w=wood?100:80,h=wood?60:50,s=wood?2.2:2.64
  const left=180-w*s/2,y=47,last=i===5,outline=i===(wood?2:1)
  if(!wood&&i===3)return [pair(),'Wie im Spiegel']
  if(!wood&&last)return [peaks(15,43,1.8,false)+peaks(201,43,1.8,true)+
    label(87,27,'Original')+label(273,27,'Spiegelprobe')+
    rect(53,153,39,26,'#f4e3bf')+dashed(58,157,29,18)+label(121,172,'Stoff')+
    rect(213,153,39,26,added)+label(286,172,'Farbe'),'Zusammen mit der Aufsicht prüfen']
  if(wood&&i===3){
   const grain=repeat(5,j=>line(`M24 ${71+j*18}c24 -10 69 -10 94 0s38 9 58 0`,'#86572f',2))
   return [label(101,38,'Holzmuster')+label(265,38,'Papierprobe')+
    rect(16,54,170,102,'#fae3c3')+grain+arrow(55,124,80)+
    rect(203,67,140,84)+group('translate(203 67) scale(1.4)',motif(true))+
    label(101,181,'Maserung')+label(271,181,'Pfeilspitze'),'Holzlinien und Spitze zeigen']
  }
  const rim=wood&&i>=1&&i<=3
  const surface=i===4?'':rect(left,y,w*s,h*s,paper)
  const dims=across(left,34,w*s)+label(180,24,w+' mm')+down(left-11,y,h*s)+label(30,119,h+' mm',ink,15)
  const guide=rim?dashed(left+8*s,y+8*s,84*s,44*s,'#854409'):''
  const path=i>=(wood?2:1)?group(`translate(${left} ${y}) scale(${s})`,motif(wood,false,outline)):''
  let details=''
  if(wood&&i===1)details=across(left,106,8*s)+line('M79 106H102')+label(133,111,'8 mm')+
    down(221,47,8*s)+line('M221 65V83')+label(221,101,'8 mm')
  if(!wood&&i===1)details=dot(148,65.48,4,paper,added)+dot(192.6,131.48,4,paper,added)+dot(222.24,94.52,4,paper,added)
  if(!wood&&i===2)details=repeat(21,j=>line(`M76 ${51+j*6.2}h208`,'#b3c9d6',1))
  if(i===4)details=label(180,30,'Vorlage · eine Form',added)
  if(wood&&last)details=label(180,30,'Papierprobe nachmessen')+
   repeat(11,j=>line(`M${70+22*j} 182v${j%5===0?10:5}`))+line('M70 182H290')
  const note=wood?['Papier · lange Seite quer','Innen bleiben 84 × 44 mm','Pfeil innerhalb der Hilfslinie','','Nur der Pfeil ist in der Datei','Papierprobe · 100 mm breit']:
    ['Papier · freie Fläche','Zwei Gipfel · eine geschlossene Linie','Eine Farbe auf Stoff','','Original ohne Rahmen · links hoch']
  return [surface+(last||i===4?'':dims)+guide+details+path,note[i]]
 }
 const cloth='#f4e3bf',steel='#5b6975'
 const tote=line('M123 71V44a39 31 0 0 1 78 0v27',ink,9)+line('M159 71V52a39 31 0 0 1 78 0v19','#976737',9)+
  rect(83,60,194,132,cloth)+dashed(94,71,172,111,'#655138')
 const felt=(x,y,s,sewn)=>group(`translate(${x} ${y}) scale(${s})`,motif(false)+
  (sewn?line('M13.3 39.4L28.2 13.7L44.8 38.1L55.8 24.1L66.2 39.4Z',paper,1.5,'3.6 2.8'):''))
 const scissors=(x,y,angle)=>group(`translate(${x} ${y}) rotate(${angle})`,
  line('M-12 8L44 -7M-12 -8L44 7',steel,5)+dot(-20,-12,9,paper,ink)+dot(-20,12,9,paper,ink)+dot(8,0,2.5))
 // Spitze bei 0,0. Das Öhr liegt am anderen Ende.
 const needle=(x,y,angle,long=46)=>group(`translate(${x} ${y}) rotate(${angle})`,
  shape(`M0 0L8 -3H${long}q5 3 0 6H8Z`,'#dfe5ea',steel,1.6)+line(`M${long-8} 0h5`,ink,2))
 const thread=d=>line(d,cut,2.5)
 const knot=(x,y)=>dot(x,y,4.5,cut,cut)
 const pin=(x,y,angle)=>group(`translate(${x} ${y}) rotate(${angle})`,line('M0 0H30',steel,2.5)+dot(33,0,4.5,base))
 // Schritte 7 bis 13 im Beutelheft. Schnittbilder: Filz oben, darunter die vordere Stoffseite.
 function sew(i){
  if(i===6)return [rect(20,46,230,128,'#a9c4ee')+label(135,33,'Rückseite vom Filz')+
   group('translate(47 50) scale(2.2)',group('translate(80 0) scale(-1 1)',motif(false,false,false,paper)+line(peakPath,cut,1.3,'4 3')))+
   label(214,190,'hohe Spitze rechts',added,15)+shape('M196 92l10-7 54-42 9 11-54 42Z',base)+shape('M196 92l10-7 9 11Z',ink)+label(306,42,'Stift')+
   label(306,112,'Spiegel-')+label(306,131,'probe')+line('M270 122H205',ink,1.4),'Außen herum nachfahren']
  if(i===7)return [group('translate(86 24) scale(2.8)',group('translate(80 0) scale(-1 1)',motif(false,false,false,'#a9c4ee')+line(peakPath,cut,1,'3 2.4')))+
   scissors(66,168,-32)+arrow(104,112,40,-56)+label(62,121,'Start')+dot(105.6,144.4,5,cut,cut)+label(296,42,'Filz drehen')+
   line('M272 58a34 34 0 0 1 45 26m-11-5 11 6 6-11',move,3),'Schere bleibt vorn, Filz dreht sich']
  if(i===8)return [group('translate(-54 14) scale(.86)',tote+felt(116,86,1.6))+
   pin(76,121,-150)+pin(84,106,-90)+pin(124,121,-35)+pin(98,137,90)+
   ['Filz','vorn','Pappe','hinten'].map((t,j)=>rect(222,62+j*29,82,13,[added,cloth,'#c49a6c',cloth][j])+label(332,74+j*29,t,ink,14)).join('')+
   line('M238 48L252 102',steel,3)+dot(237,44,5,base)+label(250,45,'Nur zwei Lagen',ink,14,'start'),'Vier Nadeln · Pappe liegt innen']
  if(i===9)return [needle(28,92,0,124)+thread('M152 92C190 62 226 72 240 104S196 150 172 128')+thread('M152 92C150 120 128 130 112 124')+
   label(92,150,'kurzes Ende',cut,15)+arrow(152,48,30,90)+label(152,38,'Öhr')+label(86,178,'1 · Einfädeln',ink,15)+
   thread('M256 112H322')+knot(322,112)+arrow(322,66,32,90)+label(318,55,'Knoten')+label(290,178,'2 · Verknoten',ink,15)+label(302,144,'langes Ende',cut,15),'Kurzes Ende am Öhr, Knoten am langen']
  const layers=x=>rect(x,90,74,8,added,ink,1.5)+rect(x,98,74,8,cloth,ink,1.5)
  if(i===10)return [repeat(4,j=>layers(9+j*89))+
   thread('M34 126V152')+knot(34,152)+needle(34,66,90,58)+arrow(58,82,30,-90)+label(46,172,'Anfang',cut,15)+
   thread('M123 152V84C123 62 146 50 154 62')+knot(123,152)+needle(154,120,-90,58)+arrow(172,58,24,90)+
   thread('M212 152V84H240V112C240 132 252 138 258 128')+knot(212,152)+needle(258,64,90,60)+arrow(275,82,30,-90)+
   thread('M284 152V84H304V112H324V84H344V120')+knot(284,152)+
   label(58,30,'außen',ink,15)+label(154,140,'innen',ink,15)+
   ['1 · hoch','2 · runter','3 · hoch','4 · weiter'].map((t,j)=>label(46+j*89,192,t,ink,15)).join(''),'Rotes Ende mit Knoten bleibt innen']
  if(i===11)return [layers(12)+layers(138)+layers(264)+
   thread('M22 84H48V122')+needle(48,166,-90,44)+arrow(72,112,34,90)+
   thread('M148 84H174V114C174 156 214 156 206 126S160 116 158 140')+needle(152,162,-48,34)+arrow(206,170,26,-60)+
   thread('M274 84H300V118')+knot(300,121)+thread('M300 125V148')+scissors(318,148,180)+
   label(48,40,'außen',ink,15)+label(107,146,'innen',ink,15)+
   ['1 · Nach innen','2 · Schlaufe','3 · Abschneiden'].map((t,j)=>label([58,180,298][j],192,t,ink,15)).join(''),'Zweimal durch den letzten Stich']
  return [group('translate(-60 10) scale(.92)',tote+felt(116,86,1.6,true))+
   shape('M232 128q0-26 48-26t48 26v14q0 14-48 14t-48-14Z','#d98ea8')+
   repeat(4,j=>line(`M${246+j*17} 116v-34`,steel,2.5)+dot(246+j*17,79,4.5,base))+needle(314,122,-90,48)+
   label(280,178,'4 + 1 = 5 Nadeln')+label(280,50,'Nadelkissen'),'Zählen, öffnen, vorsichtig fühlen']
 }
 function bag(i){
  // Maße des Beutels und Abstand zur Naht müssen an der eigenen Probe ermittelt werden.
  if(i>5)return sew(i)
  const room=rect(116,86,128,80,paper,added)+across(94,128,22)+across(244,128,22)+
   label(180,132,'80 × 50 mm')+line('M94 94L61 70H34')+label(39,61,'Naht')+label(48,137,'?',move,21)+label(312,137,'?',move,21)
  const corners=line('M53 41V9H85M275 9H307V41M53 155V187H76M284 187H307V155',move,4)
  switch(i){
   case 0:return [tote+room,'Abstand zur Naht selbst messen']
   case 1:return [peaks(68,45,2.8,false)+label(180,24,'Gipfel verbinden')+arrow(211,82,42,110)+label(245,80,'Tal'),'Eine Fläche · eine Farbe']
   case 2:return [rect(24,38,312,134,cloth)+dashed(34,48,292,114,'#796544')+
    [added,'#cfb37a'].map((c,j)=>group(`translate(${38+j*144} 59) scale(1.75)`,motif(false,false,false,c))).join('')+
    label(109,27,'Muster A')+label(251,27,'Muster B'),'Gleicher Stoff · gleiches Licht']
   case 3:return [pair(),'Markiere die höhere Spitze']
   case 4:return [peaks(16,60,1.75,false)+peaks(204,60,1.75,true)+label(86,45,'Original')+label(274,45,'Spiegelprobe')+
    line('M38 169H134M226 169H322',ink,1.4)+label(180,26,'Getrennt beschriften',move),'Das Original zeigt die Außenseite']
   case 5:return [tote+peaks(116,86,1.6,false)+corners+across(94,149,22)+label(45,150,'___ mm'),'Griffe, Motiv und Naht abzeichnen']
  }
 }
 function bridge(i){
  const block='#e4b475'
  const span=y=>across(78,y,204)+label(180,y-8,'15 cm')
  if(i===0)return [rect(24,46,54,112,block)+rect(282,46,54,112,block)+span(63)+span(151)+
   label(180,113,'freie Weite')+label(180,26,'Von oben'),'An beiden Innenkanten messen']
  const profile=(x,y,fold)=>group(`translate(${x} ${y})`,line(fold?'M0 0l15-22 15 22 15-22 15 22 15-22 15 22 15-22 15 22':'M0 0H120',added,3))
  if(i===1)return [label(89,28,'Glatt')+label(269,28,'Gefaltet')+profile(29,72,false)+profile(209,72,true)+
   rect(30,95,300,75,'#dfedff',added)+repeat(4,j=>line(`M30 ${110+j*15}H330`,added,1.5,'6 4'))+
   rect(19,95,16,75,block)+rect(325,95,16,75,block)+arrow(70,132,220),
   'Falten von Auflager zu Auflager']
  const supports=rect(22,108,56,70,block)+rect(282,108,56,70,block)+span(162)
  const flat=line('M44 105H316',added,5)
  const fold=repeat(4,j=>{
   const y=106-j*6,x=44+j*4,dy=j%2?7:-19
   return shape(`M${x} ${y}h272l4 ${dy}h-272Z`,j%2?'#7eade8':'#dfedff',added,1.6)
  })
  const contact=line('M44 111H78M282 111H316',move,4)
  if(i===2)return [supports+flat+contact+label(180,35,'Mitte')+arrow(180,45,43,90)+dot(180,105,4,base)+
   label(54,88,'Auflage')+label(306,88,'Auflage'),'Glattes Blatt · gleich viel Auflage']
  if(i===3)return [supports+fold+contact+profile(120,51,true)+label(57,44,'Von vorn')+arrow(93,56,17,90)+arrow(275,56,17,-90),
   'Längs falten · beide Enden auflegen']
  const trial=(y,folded)=>group(`translate(0 ${y})`,
   rect(22,38,56,24,block)+rect(282,38,56,24,block)+line('M44 36H316',added,4)+
   (folded?line('M44 29H316',added,3):'')+rect(162,folded?21:28,36,6,base)+
   label(180,15,folded?'B · gefaltet':'A · glatt')+label(180,57,'Chips ____')+label(180,78,'Stoppgrund __________',ink,14))
  return [trial(6,false)+trial(111,true)+line('M22 100H338','#94a7b5',1.5),'Gleiche Auflager · höchstens 10 Chips']
 }
 function audio(i){
  // Symbolische Hüllkurven, gleiche Blöcke vor und nach dem Schnitt.
  function sound(j,x,y,s=1){
   const heights=[[5,22,10,19,14,7,9,5,3,2],[6,9,16,10,5,16,9,18,8,4],[3,5,8,11,17,12,16,10,5,2]][j]
   return group(`translate(${x} ${y}) scale(${s} ${Math.min(s,2.4)})`,repeat(10,n=>line(`M${n*6+3} ${-heights[n]}v${2*heights[n]}`,added,3)))
  }
  const track=(y,gap)=>{
   const start=25
   return line(`M12 ${y}H${start+193+gap*2}`,ink,1.6)+repeat(3,j=>sound(j,start+j*(60+gap),y))+
    repeat(2,j=>across(start+60+j*(60+gap),y+28,gap))
  }
  const trackNumbers=(y,gap)=>repeat(3,j=>label(55+j*(60+gap),y,j+1,added))
  if(i===0)return [line('M23 104H337')+sound(0,60,104,3.8)+label(74,29,'Anfang')+arrow(75,35,19,116)+
   label(282,54,'wird leise')+arrow(298,64,26,112)+label(180,182,'Papier knüllen'),'So klingt es ungefähr']
  if(i===1)return [repeat(3,j=>rect(9+j*117,39,108,124,paper,'#7794ad',1.5)+label(63+j*117,65,['Geräusch 1','Geräusch 2','Geräusch 3'][j],ink,15)+
   sound(j,33+j*117,104)+label(63+j*117,150,['Knüllen','langsam','Entfalten'][j],ink,15)),'Ablauf auf Papier · drei Teile']
  if(i===2)return [track(104,60)+label(115,45,'Pause')+label(235,45,'Pause')+arrow(115,56,38,90)+arrow(235,56,38,90)+
    trackNumbers(158,60)+label(180,184,'Leises Ende mit aufnehmen'),'So sieht die Aufnahme ungefähr aus']
  return [label(180,17,'Original')+track(45,60)+trackNumbers(93,60)+label(180,116,'Kopie · kürzere Pausen')+
   track(141,22)+trackNumbers(188,22),'Alle drei Geräusche bleiben']
 }
 function video(i){
  function scene(j){
   const blocks=rect(9,40,17,14,'#e4b475')+rect(78,40,17,14,'#e4b475')
   return rect(0,0,104,62)+[rect(21,9,62,24,'#dfedff',added)+blocks,
    shape('M7 51L29 14L43 7L21 44Z','#c6dfff',added)+shape('M29 14L43 7L66 44L52 51Z','#7eade8',added)+shape('M52 51L66 44L89 7L75 14Z','#dfedff',added),
    blocks+shape('M13 39L23 24H95L85 39Z','#dfedff',added)+line('M17 33H89M20 28H92',added,1.3)][j]
  }
  if(i===1)return [group('translate(76 33) scale(2)',scene(0))+
   line('M56 62V15H98M262 15H304V62M56 128V175H91M269 175H304V128',move,4)+
   label(180,23,'Bildrand prüfen')+label(180,180,'Auch Spiegelungen?'),'Nur eigene Dinge · Ton prüfen']
  const strip=repeat(3,j=>group(`translate(${12+j*116} 66)`,scene(j)))
  if(i===0)return [strip+repeat(3,j=>label(64+j*116,50,['Material','Nahaufnahme','Brücke'][j],ink,15)+label(64+j*116,158,j+1)),
   'Drei Bilder planen']
  if(i===2)return [strip+label(180,29,'Kamera immer quer halten')+
   repeat(3,j=>line(`M${12+j*116} 148h104`,added,5)+dot(20+j*116,49,4,cut,cut)+label(64+j*116,178,'über 10 s'))+
   line('M51 148H77M167 148H193M283 148H309',paper,2),'Vor jedem Wechsel pausieren']
  return [strip+label(180,26,'Zwei Bildwechsel')+arrow(122,35,26,90)+arrow(238,35,26,90)+
    line('M6 141H354',ink,2)+repeat(4,j=>line(`M${6+j*116} 133v16`)+label([21,122,238,333][j],171,j*10+' s')),
    'Schnittplan · 3 × 10 s = 30 s']
 }
 // Fotobox: vier Skizzen, danach zwei echte Aufnahmen mit einer gezeichneten Figur.
 const greenCloth='#8fd0a3',pad=(x,y,w,h,fill=paper)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${ink}" stroke-width="3"/>`
 const tick=(x,y)=>line(`M${x} ${y}l7 8 13-18`,move,4)
 const boxShot=(file,mark)=>`<image href="art/${file}.jpg" x="28" y="2" width="304" height="190"/>`+mark
 function greenscreen(i){
  if(i===0)return [line('M180 104V124',ink,9)+line('M180 120L104 190M180 120V190M180 120L256 190',ink,6)+pad(120,24,120,78)+
   rect(168,14,24,14,base)+rect(168,98,24,14,base)+label(180,69,'iPad')+label(58,30,'Halterung',ink,15)+line('M96 26H162',ink,1.5)+
   arrow(96,150,46,150)+arrow(264,150,46,30)+tick(284,60),'Beine weit auseinander, Halterung zu']
  if(i===1){
   const hang=x=>line(`M${x-8} 22H${x+108}`,ink,5)+rect(x,22,100,120,greenCloth)+repeat(3,j=>rect(x+4+j*42,16,8,14,base))
   return [hang(20)+line('M42 32q12 44-4 104M72 32q-12 50 4 104M100 32q10 48-2 104','#4c8a62',4)+line('M62 154l16 16m0-16l-16 16',cut,4)+
    hang(142)+arrow(166,82,20,180)+arrow(218,82,20)+tick(184,166)+pad(264,54,86,62,greenCloth)+label(307,90,'iPad',ink,15)+label(307,140,'alles grün',ink,15),'Glatt ziehen, bis in alle Ecken grün']
  }
  if(i===2)return [rect(70,24,220,10,greenCloth)+label(180,17,'Tuch von oben',ink,15)+
   shape('M66 138L96 34H196Z','#fff3cf','#e3b43a',1.5)+shape('M294 138L264 34H164Z','#fff3cf','#e3b43a',1.5)+
   dot(62,146,13,base)+dot(298,146,13,base)+label(62,182,'Lampe')+label(298,182,'Lampe')+pad(150,166,60,14)+label(180,160,'iPad',ink,15),'Links und rechts gleich viel Licht']
  if(i===3)return [line('M10 192H350','#94a7b5',3)+rect(26,22,10,168,greenCloth)+label(66,34,'Tuch',ink,15)+
   dot(168,66,20,paper,cut)+shape('M142 156v-36q0-28 26-28t26 28v36Z',paper,cut)+line('M156 156V190M180 156V190',cut,5)+
   across(38,110,102)+label(89,98,'1 m')+label(89,132,'oder mehr',ink,15)+
   rect(284,64,10,54,paper)+line('M294 92H306M306 90V140M306 138L286 190M306 138V190M306 138L328 190',ink,5)+label(306,50,'iPad',ink,15)+line('M276 92H206',added,2,'5 5'),'Weg vom Tuch und nichts Grünes anziehen']
  return i===4?[boxShot('fotowahl',rect(284,25,45,134,'none',cut,3)+rect(225.5,4,40.5,18,'none',cut,3)),'Fotobox · rechts aussuchen, oben einstellen']:
   [boxShot('fotopruefen',rect(206.5,169,35.5,19.5,'none',cut,3)),'Fotobox · nur gesicherte Fotos bleiben']
 }
 // Kleines Bild für den Einstieg in der Werkstatt: links das Tuch, rechts der neue Ort.
 function photoBox(){
  return `<svg role="img" aria-label="Eine Figur. Links hinter ihr hängt ein grünes Tuch, rechts sind Berge zu sehen." width="150" height="80" viewBox="0 0 150 80">${
   rect(1,1,74,78,greenCloth)}${rect(75,1,74,78,'#d6e6fb')}${shape('M75 79L98 32L112 54L126 38L149 79Z','#8b9bb5')}${
   dot(75,30,13,'#f3d3b3')}${shape('M52 79v-14q0-18 23-18t23 18v14Z','#c43427')}</svg>`
 }
 function circuit(closed,loose=false,trace=false){
   const wire=trace?added:ink
   const source=line('M24 50V75M24 91V116M4 75H44M13 91H35',ink,3)
   const lamp=dot(264,83,22,closed?base:paper)+line('M249 68l30 30m0-30-30 30M264 50V61M264 105V116')
   const lever=dot(112,23,4,paper)+dot(176,23,4,paper)+line(`M112 23L176 ${closed?23:-5}`,added,4)
   const wires=line('M24 50V23H108M180 23H264V50M264 116V143H24V116',wire,3)
   const terminals=[24,264].map(x=>[50,116].map(y=>dot(x,y,4,paper,added)).join('')).join('')
   return source+lamp+lever+(loose||trace?terminals:'')+(loose?'':wires)
 }
 function light(i){
  if(i===3)return [group('translate(8 65) scale(.57)',circuit(false))+group('translate(188 65) scale(.57)',circuit(true))+
    label(90,35,'Offen')+label(270,35,'Geschlossen')+
    arrow(94,47,30,90)+arrow(274,47,30,90)+label(90,177,'Lampe aus')+label(270,177,'Lampe an'),
    'Nur den Schalter ändern · wieder öffnen']
  const hint=[label(267,26,'Lücke')+arrow(241,29,34,142),
    label(119,28,'Schalter')+label(122,136,'Batterie')+label(246,136,'Lampe'),
    label(170,134,'Rückweg',added)+line('M170 144V174',added,1.6)+label(149,26,'Offen')][i]
  return [group('translate(36 41)',circuit(false,i===1,i===2))+hint,
   ['Skizze · oben bleibt der Weg offen','Symbole · je zwei Anschlüsse','Schaltbild · Leitungen prüfen'][i]]
 }
 function virtualCircuit(closed){
  return frame(closed?'Der Hebel verbindet die beiden Kontakte oben. Die Lampe rechts leuchtet.':
   'Zwischen Hebel und Kontakt oben bleibt eine Lücke. Die Lampe rechts ist aus.',
   group('translate(36 41)',circuit(closed))+
   label(249,36,closed?'Kontakt':'Lücke')+arrow(220,37,29,127)+
   label(242,160,closed?'Lampe an':'Lampe aus'),
   'Virtuelles Modell')
 }
 function workshop(k,i){
  const draw={vinyl:()=>design(k,i),woodsign:()=>design(k,i),bag,bridge,audio,video,light,greenscreen}
  if(!Object.hasOwn(draw,k))return ''
  return frame(stepAlt[k][i],...draw[k](i))
 }
 // Dieselben Bauteile für die kurzen Antworten in answers.js.
 const parts={line,shape,rect,dot,label,group,arrow,scissors,needle,thread,knot,person}
 return {technical,workshop,virtualCircuit,result,photoBox,parts}
})()

function modelDetail(s){
 const key=s.id.startsWith('tag-'),k=key?'key':s.art,i=key?Number(s.id.slice(4))-1:s.frame
 if(!['key','holder'].includes(k)||i>5||!stepAlt[k][i]&&s.id!=='tag-6')return ''
 return `<figure class="modelView">${figureImage(k+i)}<figcaption>3D-Ansicht · ${i===3?'Bohrung in Rot':'Modell zum Vergleich'}</figcaption></figure>`
}
