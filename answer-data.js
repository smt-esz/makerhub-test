// Inhalt der kurzen Antworten. Ein Eintrag beantwortet genau eine Frage, die Anzeige steht in answers.js.
// Die Kennung bleibt fest, sie steht in Links wie #/Alle/Library/info-einfaedeln.
const answerKinds={Fehler:'Wenn etwas schiefgeht',Gerät:'Geräte',Programm:'Programme',Material:'Materialien',Grundtechnik:'Grundtechniken'}
const answerArt=(()=>{
 const {line,shape,rect,dot,label,group,arrow,scissors,needle,person}=stepArt.parts
 const ink='#192f45',red='#ac3626',blue='#145bc4',steel='#5b6975',grey='#c9d3da',skin='#f3d3b3'
 const picture=(alt,body)=>`<svg role="img" aria-label="${esc(alt)}" viewBox="0 0 240 170" font-family="Arial,sans-serif" font-weight="600" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
 const string=(d,w=3)=>line(d,red,w)
 const loop=(x,y,r,color)=>dot(x,y,r,color)+dot(x,y,r*.68,color)+dot(x,y,r*.34,'#fff')
 // Aufbau wie im Geräteführerschein, Rolle und Faden bekommen die gewünschte Farbe.
 const printer=(roll,thread)=>group('translate(-18 6) scale(.5)',passArt.a1mini(roll)+line('M163 76C166 6 290 4 298 96V140',thread,4))
 const tap=()=>arrow(176,146,30,180)+label(207,151,'tippen')
 const green='#00705e',wood='#e3c08c',cloth='#f4e3bf',yellow='#ffcf61',sky='#d6e6fb'
 const yes=(x,y)=>line(`M${x} ${y}l7 8 13-18`,green,4),no=(x,y)=>line(`M${x} ${y}l16 16m0-16l-16 16`,red,4)
 const tag=(x,y,s=1,fill=yellow)=>group(`translate(${x} ${y}) scale(${s})`,shape('M8 0H72q8 0 8 8V28q0 8-8 8H8q-8 0-8-8V8q0-8 8-8Z',fill)+dot(14,18,5,'#fff'))
 const page=(x,y,w,h,t,c=ink)=>shape(`M${x} ${y}h${w-14}l14 14v${h-14}h${-w}Z`,'#fff')+line(`M${x+w-14} ${y}v14h14`)+(t?label(x+w/2,y+h/2+10,t,c):'')
 const block=(x,y,w,h,fill=wood)=>shape(`M${x} ${y}h${w}v${h}h${-w}Z`,fill)+shape(`M${x} ${y}l16-12h${w}l-16 12Z`,fill)+shape(`M${x+w} ${y}l16-12v${h}l-16 12Z`,fill)
 const sun=(x,y)=>dot(x,y,14,yellow)+[0,45,90,135,180,225,270,315].map(a=>group(`translate(${x} ${y}) rotate(${a})`,line('M20 0h8',ink,2.5))).join('')
 const house=(x,y,w,h)=>line(`M${x} ${y+h}V${y+34}L${x+w/2} ${y}L${x+w} ${y+34}V${y+h}Z`,steel,3)
 const tablet=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fff" stroke="${ink}" stroke-width="3"/>`
 // Bewusst nur die drei Ecken. Das ist kein Code, den man scannen kann.
 const code=(x,y)=>rect(x,y,52,52,'#fff')+[[6,6],[32,6],[6,32]].map(([a,b])=>rect(x+a,y+b,14,14,ink)+rect(x+a+4,y+b+4,6,6,'#fff','#fff')).join('')
 const photo=(x,y,w,h)=>rect(x,y,w,h,sky)+shape(`M${x} ${y+h}L${x+w*.35} ${y+h*.35}L${x+w*.55} ${y+h*.7}L${x+w*.72} ${y+h*.5}L${x+w} ${y+h}Z`,'#8bb594')+dot(x+w*.8,y+h*.22,h*.09,yellow)
 // Messschieber mit Öffnung o. Die Schenkel berühren das Teil links und rechts.
 const calliper=(x,y,o)=>rect(x,y,196,16,grey)+shape(`M${x} ${y}h16v62h-8l-8-22Z`,grey)+shape(`M${x+16+o} ${y-5}h56v26h-40l-8 41h-8Z`,'#e8edf2')
 // Haupt- und Hilfsskala, 12 Einheiten pro mm. Eingestellt sind 24,3 mm: Der dritte Strich unten trifft die 27 oben.
 const scale=mark=>{
  const at=mm=>(mm-18)*12+6,row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  return rect(2,38,236,42,'#e8edf2')+row(20,i=>line(`M${at(18+i)} 80v${(18+i)%10===0?-24:(18+i)%5===0?-18:-12}`,mark===24&&i===6||mark===27&&i===9?red:ink,mark===24&&i===6||mark===27&&i===9?4:1.6))+label(at(20),52,'20')+label(at(30),52,'30')+
   rect(68,82,136,42,'#fff')+row(11,i=>line(`M${at(24.3+i*.9)} 82v${i%5===0?18:12}`,mark===24&&i===0||mark===27&&i===3?red:ink,mark===24&&i===0||mark===27&&i===3?4:1.6))+label(at(24.3),118,'0')+label(at(33.3)-3,118,'10')
 }
 const desk=(x,y,w,h)=>line(`M${x} ${y}h${w}M${x+w*.1} ${y}v${h}M${x+w*.9} ${y}v${h}`,'#976737',Math.max(3,w/20))
 const press=(open)=>rect(40,122,150,20,'#3d4c5b')+rect(48,112,134,10,grey)+(open?group('translate(182 104) rotate(28)',rect(-134,-20,134,18,'#3d4c5b')+line('M-128 4H-6',red,4)):rect(48,87,134,18,'#3d4c5b')+line('M54 108H176',red,4))+line('M190 132V84',ink,6)
 const screw=(x,y,s=1)=>group(`translate(${x} ${y}) scale(${s})`,shape('M-14 0H14L5 11V58L0 70L-5 58V11Z',grey)+line('M-6 18l12 5m-12 5l12 5m-12 5l12 5m-12 5l12 5',steel,2.5))
 const led=(x,y)=>shape(`M${x-13} ${y+30}V${y+13}a13 13 0 0 1 26 0V${y+30}Z`,'#f3a59b')+rect(x-17,y+30,34,6,'#f3a59b')+line(`M${x-6} ${y+36}v44M${x+6} ${y+36}v26`,steel,3)
 const resistor=(x,y)=>line(`M${x-14} ${y}h72`,steel,3)+rect(x,y-9,44,18,cloth)+[10,20,31].map(d=>line(`M${x+d} ${y-8}v16`,steel,3)).join('')
 // Plus zum langen Bein, kurzes Bein zurück zum Minus.
 const circuit=(part,lamp=led)=>line('M96 126H180V104M192 86H222V154H14V126H30',steel,3)+part+lamp(186,24)+battery(30,112)
 const battery=(x,y)=>rect(x,y,60,28,'#3d4c5b')+rect(x+60,y+8,6,12,grey)+label(x+48,y+20,'+','#fff')+label(x+12,y+19,'−','#fff')
 const camera=(x,y)=>rect(x-20,y-13,40,26,'#3d4c5b')+dot(x,y,8,sky)+rect(x-8,y-19,16,6,'#3d4c5b')
 const head=(x,y)=>rect(x-14,y+6,28,8,grey)+rect(x-5,y+14,10,8,'#3d4c5b')
 const button=(x,y,r)=>dot(x,y,r,'#8fb8ee')+dot(x-r*.28,y,r*.13,'#fff')+dot(x+r*.28,y,r*.13,'#fff')
 const grain=(x,y,w,h,across)=>rect(x,y,w,h,wood)+(across?Array.from({length:Math.floor(w/14)},(_,i)=>line(`M${x+8+i*14} ${y+4}v${h-8}`,'#a86f12',1.5)).join(''):Array.from({length:Math.floor(h/10)},(_,i)=>line(`M${x+5} ${y+6+i*10}h${w-10}`,'#a86f12',1.5)).join(''))
 const plate=fill=>shape('M48 48H204L186 122H30Z',fill)
 const drop=(x,y)=>shape(`M${x} ${y-12}q12 14 0 22-12-8 0-22Z`,'#8fb8ee',blue)
 const towers=(a,b)=>rect(20,124,200,10,steel)+[a,b].map(x=>rect(x,40,36,84,yellow)).join('')
 const ledOff=(x,y)=>shape(`M${x-13} ${y+30}V${y+13}a13 13 0 0 1 26 0V${y+30}Z`,grey)+rect(x-17,y+30,34,6,grey)+line(`M${x-6} ${y+36}v44M${x+6} ${y+36}v26`,steel,3)
 const wave=(x,y,w,h,color=blue)=>line(`M${x} ${y}H${x+w}`,steel,1)+Array.from({length:Math.floor(w/6)},(_,i)=>{const a=h*(.35+.65*Math.abs(Math.sin(i*1.7)*Math.cos(i*.45)));return line(`M${x+3+i*6} ${(y-a).toFixed(1)}V${(y+a).toFixed(1)}`,color,3)}).join('')
 const mic=(x,y)=>`<rect x="${x-13}" y="${y-28}" width="26" height="46" rx="13" fill="${grey}" stroke="${ink}" stroke-width="2.5"/>`+line(`M${x-20} ${y+4}q0 26 20 26t20-26M${x} ${y+30}v22M${x-16} ${y+52}h32`,ink,3)
 const saw=()=>shape('M0 0H96V-24H8Z','#e8edf2')+line('M0 0l6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6',ink,2)+shape('M96-28h34q10 0 10 14t-10 14H96Z','#976737')
 const monitor=(x,y)=>rect(x,y,84,62,'#fff')+line(`M${x+42} ${y+62}v14M${x+22} ${y+76}h40`,ink,4)
 const tee=()=>shape('M36 46H204V72H142V134H98V72H36Z',yellow)
 const nozzle=(x,y)=>rect(x-26,y,52,48,'#3d4c5b')+shape(`M${x-18} ${y+48}h36l-12 28h-12Z`,'#f0a24a')
 const blade=(x,y)=>rect(x-13,y,26,40,'#3d4c5b')+shape(`M${x-8} ${y+40}h16v20l-16 20Z`,grey)
 const beam=x=>rect(x-22,14,44,28,'#3d4c5b')+line(`M${x} 44V82`,red,4)
 const track=marked=>rect(14,50,212,70,'#fff')+(marked?rect(16,52,76,66,'#8fb8ee','#8fb8ee'):'')+line('M16 85H94',steel,2)+wave(96,85,126,26)
 const pad=()=>rect(24,118,192,12,'#6f9b7c')+rect(66,110,108,8,'#d99a4a')
 const sewing=()=>shape('M44 40Q44 26 58 26H190Q206 26 206 42V126H162V66H100V74H60V66Q44 66 44 40Z','#e8edf2')+rect(28,126,196,20,grey)+dot(206,56,10,steel)+rect(168,8,16,18,red)+rect(74,74,12,14,steel)+line('M80 88v14',steel,3)+line('M70 106h20',ink,4)
 const screenGreen='#8fd0a3'
 const place=(x,y,w,h)=>rect(x,y,w,h,sky)+shape(`M${x} ${y+h}L${x+w*.28} ${y+h*.35}L${x+w*.5} ${y+h*.72}L${x+w*.74} ${y+h*.3}L${x+w} ${y+h}Z`,'#8b9bb5')
 const bust=(x,y,color,w,s=1)=>group(`translate(${x} ${y}) scale(${s})`,shape('M-46 98v-26q0-36 46-36t46 36v26Z','#c43427',color,w)+dot(0,0,27,color)+dot(0,0,27-w/2,skin,color)+dot(-9,-3,2.5)+dot(9,-3,2.5)+line('M-9 10q9 8 18 0',ink,2.5))
 const jumper=fill=>shape('M70 30H170L220 90L190 116L170 92V190H70V92L50 116L20 90Z',fill)+line('M100 30q20 24 40 0',ink,3)
 const slider=(from,to)=>line('M30 90H210',grey,8)+line(`M30 90H${to}`,yellow,8)+dot(from,90,12,'#fff',grey)+dot(to,90,14,yellow)
 return {
  einfaedeln:[
   ()=>picture('Ein ausgestreckter Arm. Der rote Faden daneben ist genauso lang.',
    shape('M92 53L160 60C168 52 180 47 187 50q3 5-7 11L212 63q6 2 2 6 5 3 0 7 2 4-4 6 0 5-6 5L172 86 92 83Z',skin)+line('M196 69H213M194 76H212M190 82H207',ink,1.5)+shape('M24 66q0-20 20-20l58 4v37l-58 1q-20-1-20-22Z','#a9c4ee')+
    string('M24 118H216')+line('M24 100v32M216 100v32',ink,2)+label(120,152,'gleich lang')),
   ()=>picture('Die Schere schneidet das Ende vom Faden schräg ab. Rechts ist die schräge Spitze groß zu sehen.',
    string('M10 62H96',5)+scissors(66,102,-52)+line('M104 62H124',steel,2,'4 5')+dot(178,66,50,'#fff')+shape('M130 54H184L212 80H130Z',red,red)+label(160,150,'schräge Spitze')),
   ()=>picture('Der Faden geht durch das Öhr der Nadel. Dahinter hängt ein kurzes Ende.',
    group('translate(14 100) scale(1.25)',needle(0,0,0,118))+string('M156 100C176 60 214 62 226 34')+string('M156 100C158 122 176 134 196 132')+arrow(156,48,28,90)+label(156,38,'Öhr')+label(172,158,'kurzes Ende',red)),
   ()=>picture('Links die Nadel mit kurzem Ende. Ganz am anderen Ende vom Faden sitzt ein Knoten.',
    needle(16,52,0,64)+string('M76 52C86 70 96 76 104 78',2.5)+string('M76 52C126 22 226 40 206 82S120 100 128 126H186')+dot(192,126,7,red,red)+arrow(192,86,24,90)+label(120,158,'Knoten am langen Ende',red))
  ],
  a1farbe:[
   ()=>picture('Der Drucker A1 mini mit gelber Rolle. Ein Pfeil zeigt auf den Bildschirm, ein zweiter zeigt am Schlauch entlang zurück zur Rolle.',
    printer('#ffcf61','#c98a00')+tap()+arrow(152,24,38,90)+label(192,40,'Faden')+label(192,58,'raus')),
   ()=>picture('Am Drucker hängt jetzt eine blaue Rolle. Der Pfeil zeigt von der Rolle in den Schlauch.',
    printer('#4f8fe0','#4f8fe0')+arrow(152,62,38,-90)+label(192,40,'Faden')+label(192,58,'rein')+label(188,94,'neue')+label(188,112,'Rolle')),
   ()=>picture('Ein Pfeil zeigt auf den Bildschirm, einer schiebt den blauen Faden in den Schlauch. Die Düse ist rot markiert und heiß.',
    printer('#4f8fe0','#4f8fe0')+tap()+arrow(152,62,38,-90)+label(200,40,'noch mal')+label(200,58,'schieben')+label(24,42,'heiß',red)+line('M30 48L55 77',red,2)+dot(63,85,12,'none',red)),
   ()=>picture('Die Düse groß. Unten kommt blauer Kunststoff heraus.',
    rect(92,20,72,72,'#3d4c5b')+shape('M112 92h32l-10 18h-12Z','#f0a24a')+line('M128 112v16q0 10 12 10t12-8','#4f8fe0',6)+label(46,106,'Düse')+line('M68 101H108',ink,1.5)+label(196,106,'heiß',red)+line('M176 101H148',red,2)+label(186,158,'deine Farbe',blue))
  ],
  stl:[
   ()=>picture('Links ein Anhänger als Modell. Ein Pfeil führt zum Wort Export.',tag(20,66)+arrow(116,84,34)+label(196,90,'Export',blue)),
   ()=>picture('Zwei Teile vom Modell liegen in einem gemeinsamen Rahmen. Darunter steht: alles.',tag(44,46)+block(150,52,30,30,'#8fb8ee')+line('M28 26H214V108H28Z',green,3,'7 6')+label(120,140,'alles',green)),
   ()=>picture('Eine Datei mit der Endung STL.',page(78,22,84,104,'.STL',blue)+label(120,154,'Dateityp')),
   ()=>picture('Die Datei Anhänger liegt in einem Ordner.',shape('M56 60V44h44l10 12h76v14Z','#e9b84a')+page(82,16,76,70,'')+label(116,56,'STL',blue)+shape('M56 70H186V126H56Z',yellow)+label(120,104,'Anhänger')+label(120,154,'mit Namen'))
  ],
  pla:[
   ()=>picture('Eine gelbe Rolle. Auf dem Schild steht PLA.',loop(84,78,54,yellow)+rect(138,60,74,36,'#fff')+label(175,84,'PLA',blue)),
   ()=>picture('Ein Haus. Drinnen liegen ein Anhänger und eine Figur. Ein Haken steht daneben.',house(34,16,146,126)+tag(52,96,.8)+dot(144,82,9,yellow)+shape('M134 130v-22q0-12 10-12t10 12v22Z',yellow)+yes(200,84)),
   ()=>picture('Die Sonne scheint auf einen Anhänger. Er ist verbogen. Daneben steht 57 Grad.',sun(52,44)+line('M84 62L108 80',red,3,'5 5')+shape('M100 92q44-14 84 22l-10 26q-38-34-78-20Z',yellow)+label(176,46,'57 °C',red)+no(40,112))
  ],
  petg:[
   ()=>picture('Ein Anhänger fällt vom Tisch auf den Boden.',desk(14,56,86,86)+tag(26,34,.7)+arrow(140,46,66,90)+tag(112,124,.7)+line('M8 152H232',steel,3)+label(190,84,'fällt')),
   ()=>picture('Ein Anhänger liegt in der Sonne und bleibt gerade. Ein Haken steht daneben.',sun(52,42)+line('M82 60L104 76',red,3,'5 5')+tag(92,86,1.2,'#8fb8ee')+label(156,46,'PETG',blue)+yes(200,104)),
   ()=>picture('Ein Haus mit einem Anhänger. Daneben steht PLA reicht.',house(24,20,110,112)+tag(48,84,.8)+label(186,76,'PLA')+label(186,96,'reicht')+yes(174,122))
  ],
  messschieber:[
   ()=>picture('Der Messschieber ist ganz geschlossen. Er zeigt null.',calliper(22,48,0)+label(150,112,'zu = 0')),
   ()=>picture('Die beiden Schenkel berühren links und rechts einen gelben Quader.',calliper(22,40,64)+rect(38,72,64,42,yellow)+arrow(146,92,34,180)+label(120,150,'leicht zuschieben')),
   ()=>picture('Die Null unten steht kurz hinter dem Strich für 24 Millimeter.',scale(24)+label(120,154,'ganze mm: 24',red)),
   ()=>picture('Der dritte Strich unten trifft genau einen Strich oben.',scale(27)+label(120,154,'3. Strich: 24,3 mm',red))
  ],
  massstab:[
   ()=>picture('Ein kurzer Strich mit einem Zentimeter und ein zehnmal so langer mit zehn Zentimetern.',label(20,38,'Papier: 1 cm',ink,16,'start')+line('M20 56h20M20 49v14M40 49v14',blue,4)+label(20,104,'echt: 10 cm',ink,16,'start')+line('M20 122h200M20 115v14M220 115v14',red,4)),
   ()=>picture('Ein Tisch. Ein Maßpfeil zeigt 120 Zentimeter Breite.',desk(30,74,180,70)+line('M30 50h180M30 43v14M210 43v14',red,3)+label(120,36,'echt: 120 cm',red)),
   ()=>picture('Derselbe Tisch klein auf einem Blatt. Der Maßpfeil zeigt zwölf Zentimeter.',page(44,12,152,122)+desk(76,80,72,34)+line('M76 62h72M76 56v12M148 56v12',blue,3)+label(112,48,'12 cm',blue)+label(120,158,'120 : 10 = 12'))
  ],
  qr:[
   ()=>picture('Ein iPad mit dem Zeichen für die Kamera.',tablet(66,14,108,130)+camera(120,78)+label(120,124,'Kamera')),
   ()=>picture('Das iPad wird über ein Blatt mit einem Code gehalten. Der Code ist ganz im Bild.',tablet(36,14,118,130)+code(69,48)+line('M60 58V40H78M112 40h18v18M130 90v18h-18M78 108H60V90',green,4)+label(196,72,'ganz')+label(196,92,'im Bild')),
   ()=>picture('Unten auf dem iPad steht ein Link. Ein Pfeil zeigt darauf.',tablet(36,14,118,130)+code(69,34)+`<rect x="52" y="104" width="86" height="26" rx="13" fill="${yellow}" stroke="${ink}" stroke-width="2"/>`+label(95,122,'Link')+arrow(188,117,38,180)+label(196,96,'tippen'))
  ],
  vinyl:[
   ()=>picture('Links der Buchstabe R. Rechts derselbe Buchstabe spiegelverkehrt.',rect(20,34,78,78,'#fff')+label(59,92,'R',blue,56)+arrow(108,74,24)+rect(142,34,78,78,'#fff')+group('translate(181 92) scale(-1 1)',label(0,0,'R',red,56))+label(120,150,'spiegeln')),
   ()=>picture('Drei Lagen von der Seite. Oben die Farbe, darunter die durchsichtige Seite, unten die blaue Matte.',rect(16,34,112,16,red)+rect(16,62,112,16,'#fff')+rect(16,90,112,22,'#8fb8ee')+arrow(72,8,20,90)+label(138,48,'Farbe',red,16,'start')+label(138,76,'glatt, klar',ink,16,'start')+label(138,107,'Matte',blue,16,'start')),
   ()=>picture('Oben liegt die Folie glatt auf der Matte. Unten ist eine Blase darunter.',rect(20,58,150,12,'#8fb8ee')+line('M20 53H170',red,6)+yes(190,56)+rect(20,124,150,12,'#8fb8ee')+line('M20 119H70Q95 82 120 119H170',red,6)+no(192,112))
  ],
  presse:[
   ()=>picture('Die Presse ist offen. Die obere Platte ist rot markiert und heiß.',press(true)+label(196,34,'heiß',red)+line('M176 38L142 66',red,2)),
   ()=>picture('Drei Lagen von der Seite. Oben Backpapier, darunter die Folie mit der klaren Seite nach oben, unten der Stoff.',rect(12,36,104,10,'#fff')+rect(12,62,104,8,sky)+rect(12,70,104,8,red,red)+rect(12,98,104,26,cloth)+label(126,47,'Backpapier',ink,16,'start')+label(126,68,'klare Seite',blue,16,'start')+label(126,86,'Farbe',red,16,'start')+label(126,116,'Stoff',ink,16,'start')),
   ()=>picture('Die Presse ist zu. Daneben eine Uhr.',press(false)+dot(120,36,22,'#fff')+line('M120 36V22M120 36l10 6',ink,3)+label(182,42,'Zeit')),
   ()=>picture('Die klare Folie wird an einer Ecke langsam abgezogen. Der rote Stern bleibt auf dem Stoff.',rect(20,92,190,34,cloth)+rect(50,84,70,8,red,red)+line('M50 80H120C160 78 176 60 182 34',steel,4)+arrow(196,58,28,-90)+label(96,44,'langsam')+label(110,154,'Farbe bleibt',red))
  ],
  acryl:[
   ()=>picture('Links sieht man das Wort Buch durch die Platte. Rechts verdeckt eine schwarze Platte alles.',rect(18,30,88,70,sky)+label(62,72,'Buch')+no(54,118)+rect(134,30,88,70,'#3d4c5b')+yes(168,128)+label(62,20,'klar')+label(178,20,'dicht')),
   ()=>picture('Eine Packung mit der Aufschrift PVC ist rot durchgestrichen. Eine Packung ohne Aufschrift auch.',rect(22,34,84,64,'#fff')+label(64,73,'PVC',red)+no(56,116)+rect(134,34,84,64,'#fff')+label(176,76,'?',ink,28)+no(168,116)),
   ()=>picture('Du zeigst der Lehrkraft die Platte.',person(56,60,blue)+rect(90,72,34,26,'#3d4c5b')+arrow(130,84,24)+person(186,52)+label(56,144,'Du')+label(184,144,'Lehrkraft',green))
  ],
  sperrholz:[
   ()=>picture('Oben eine Kante mit fünf dünnen Schichten. Unten eine Kante aus einem Stück.',[0,1,2,3,4].map(i=>rect(20,28+i*9,140,9,i%2?'#c99a5b':'#f0d7ab')).join('')+yes(184,50)+rect(20,100,140,40,wood)+line('M28 112q60-8 124 4M28 126q60-8 124 4','#a86f12',1.6)+no(186,112)),
   ()=>picture('Drei Lagen übereinander. In der mittleren laufen die Fasern quer.',grain(24,18,110,34,false)+grain(44,58,110,34,true)+grain(64,98,110,34,false)+label(200,82,'quer')+label(120,158,'Lage für Lage')),
   ()=>picture('Der Messschieber misst, wie dick die Platte ist.',calliper(22,36,40)+[0,1,2,3].map(i=>rect(38+i*10,66,10,66,i%2?'#c99a5b':'#f0d7ab')).join('')+label(160,110,'Dicke'))
  ],
  schrift:[
   ()=>picture('Der Buchstabe A wird auf eine gelbe Platte gezogen.',rect(24,20,54,54,'#fff')+label(51,60,'A',red,36)+arrow(88,58,46,40)+block(96,112,104,16,yellow)+label(158,44,'Form Text')),
   ()=>picture('Eine Tastatur. Darüber steht das Wort Hallo.',rect(40,18,160,44,'#fff')+label(120,49,'Hallo',red,26)+[0,1,2].map(r=>[0,1,2,3,4,5,6].map(c=>rect(52+c*20,82+r*20,16,16,'#e8edf2')).join('')).join('')),
   ()=>picture('Die Platte von der Seite. Die Buchstaben ragen oben heraus.',rect(24,96,192,24,yellow)+[44,78,112,146,180].map(x=>rect(x,78,18,18,red)).join('')+arrow(120,40,26,90)+label(120,30,'schaut heraus')+label(120,146,'von der Seite'))
  ],
  freecad:[
   ()=>picture('Eine flache Skizze mit den Maßen 50 und 20.',rect(40,50,130,56,'none',blue,3)+line('M40 128h130M40 121v14M170 121v14M192 50v56M185 50h14M185 106h14',ink,2)+label(105,152,'50')+label(214,84,'20')+label(105,34,'Skizze',blue)),
   ()=>picture('Aus der Skizze ist ein Körper geworden.',block(38,78,130,44,yellow)+arrow(204,120,54,-90)+label(110,44,'Höhe geben')),
   ()=>picture('Das Maß 50 wird zu 60. Der Körper ist länger geworden.',label(120,36,'50 → 60',red,20)+block(26,82,130,40,yellow)+rect(156,82,26,40,'none',red,3)+line('M26 138h156M26 131v14M182 131v14',ink,2)+label(104,160,'60'))
  ],
  gimp:[
   ()=>picture('Ein großes Foto.',photo(40,16,160,112)+label(120,154,'Foto öffnen')),
   ()=>picture('Ein Foto mit einem Maßpfeil für die Breite.',photo(62,18,116,80)+line('M62 116h116M62 109v14M178 109v14',red,3)+label(120,146,'Breite',red)),
   ()=>picture('Ein großes und ein kleines Foto. Das kleine bekommt einen neuen Namen.',photo(18,26,96,68)+arrow(122,62,28)+photo(166,44,52,36)+label(66,120,'Foto')+label(188,108,'Foto-klein',blue,14)+label(120,154,'neuer Name'))
  ],
  leim:[
   ()=>picture('Ein Pinsel fegt Staub von der Holzkante.',block(28,96,130,34)+shape('M116 60l18 10-14 22-22-12Z','#f0d7ab')+line('M126 64L166 18','#976737',8)+[44,58,72,86].map((x,i)=>dot(x,64+i%2*10,2.5,steel,steel)).join('')+label(66,42,'Staub weg')),
   ()=>picture('Auf einem Holzteil liegt eine dünne Schicht Leim. Das andere bleibt trocken.',rect(24,96,84,34,wood)+line('M26 92H106','#fff',7)+line('M26 88H106',steel,1.5)+shape('M58 44h16v22l-5 16h-6l-5-16Z','#fff')+shape('M50 14h32v30H50Z',blue)+rect(134,96,84,34,wood)+label(66,152,'dünn')+label(176,152,'ohne')),
   ()=>picture('Zwei Holzteile liegen aufeinander. Eine Zwinge drückt sie zusammen.',rect(26,62,124,26,wood)+rect(26,90,124,26,wood)+line('M108 44H176V136H108',steel,9)+rect(96,44,24,16,steel)+rect(96,118,24,16,steel)+label(204,94,'fest')),
   ()=>picture('Ein Tuch wischt den Leim weg, der aus der Fuge kommt.',rect(26,66,150,26,wood)+rect(26,94,150,26,wood)+line('M34 93H104','#fff',6)+shape('M108 72q26-16 44 6l6 34q-26 14-48-2Z','#8fb8ee')+arrow(166,48,40,180)+label(188,36,'Tuch'))
  ],
  schraube:[
   ()=>picture('Auf einem Brett ist mit Bleistift ein Kreuz gezeichnet.',block(30,70,150,56)+line('M96 90l16 16m0-16l-16 16',ink,3)+shape('M120 84l6-16 44-46 12 11-46 46Z',yellow)+shape('M120 84l6-16 10 11Z',ink)),
   ()=>picture('Ein dünner Bohrer macht ein Loch ins Brett. Daneben die dickere Schraube.',rect(20,86,130,60,wood)+rect(80,86,8,44,'#fff')+rect(81,34,6,84,steel)+rect(72,14,24,24,'#3d4c5b')+screw(190,48,.95)+label(190,140,'dicker')+label(134,64,'dünn')),
   ()=>picture('Die Schraube steht gerade über dem Loch.',rect(40,96,160,50,wood)+rect(116,96,8,40,'#fff')+screw(120,42,.9)+arrow(172,34,44,90)+label(66,66,'gerade')),
   ()=>picture('Der Kopf der Schraube sitzt bündig im Holz.',rect(40,60,160,80,wood)+screw(120,61,1)+line('M30 60H210',green,3,'6 5')+label(120,44,'glatt',green)+yes(206,96))
  ],
  schleifen:[
   ()=>picture('Schleifpapier ist um einen Klotz gelegt.',block(66,58,96,38,'#c99a5b')+line('M62 60V102H166V60','#a4552c',6)+label(120,136,'Papier um Klotz')),
   ()=>picture('Links geht der Pfeil mit den Fasern, das ist richtig. Rechts geht er quer dazu, das ist falsch.',grain(14,30,98,64,false)+arrow(32,62,60)+yes(52,124)+grain(128,30,98,64,false)+arrow(177,36,52,90)+no(168,112)),
   ()=>picture('Drei Blätter Schleifpapier mit den Zahlen 80, 120 und 180.',[[80,'#a4552c'],[120,'#c07a4c'],[180,'#d9a27c']].map(([n,c],i)=>rect(14+i*76,44,58,52,c)+rect(20+i*76,58,46,24,'#fff')+label(43+i*76,76,n)).join('')+line('M20 116H216m-9-7 9 7-9 7',green,3)+label(40,144,'grob')+label(200,144,'fein'))
  ],
  widerstand:[
   ()=>picture('Eine LED. Das lange Bein ist mit Plus markiert.',led(96,26)+label(66,106,'+',red,26)+label(174,100,'langes Bein')+line('M118 95L98 98',ink,1.5)),
   ()=>picture('Vom Plus der Batterie geht das Kabel durch den Widerstand zum langen Bein der LED. Vom kurzen Bein geht es zurück zum Minus.',circuit(resistor(118,126))+label(112,104,'Widerstand')),
   ()=>picture('Eine LED direkt an der Batterie, ohne Widerstand. Das ist rot durchgestrichen.',circuit('')+label(112,72,'ohne')+no(104,86))
  ],
  // Halbe Figur vor einer Fläche, für die Fragen zur Fotobox.
  gruenrand:[
   ()=>picture('Eine Figur vor Bergen. Um Kopf und Schultern läuft ein grüner Strich.',place(20,14,200,142)+bust(120,58,'#3fae5a',7)),
   ()=>picture('Die Figur geht einen großen Schritt vom Tuch weg. Der Abstand ist mindestens 1 m.',rect(16,14,12,132,screenGreen)+line('M10 146H230','#94a7b5',3)+person(182,64,ink)+line('M34 88H154m-8-6 8 6-8 6',green,3)+label(94,78,'1 m')+label(94,112,'oder mehr')),
   ()=>picture('Auf dem iPad tippt ein Finger auf das grüne Tuch neben der Figur.',tablet(20,16,150,120)+rect(32,28,126,96,screenGreen)+bust(84,68,ink,2,.56)+dot(138,52,9,'none',red)+arrow(218,52,66,180)+label(204,38,'Tuch')),
   ()=>picture('Ein Regler wird ein kleines Stück nach rechts geschoben.',slider(110,140)+arrow(112,60,40)+label(120,126,'mehr Grün weg'))
  ],
  stueckfehlt:[
   ()=>picture('Im Pullover der Figur ist ein Loch. Dort sieht man die Berge.',place(20,14,200,142)+bust(120,58,ink,2)+shape('M104 112h32v30h-32Z','#8b9bb5',red,3)),
   ()=>picture('Ein Pfeil zeigt auf einen grünen Fleck am roten Pullover.',bust(150,58,ink,2)+rect(136,112,28,28,screenGreen)+arrow(46,126,80)+label(56,108,'grün?')),
   ()=>picture('Links ein grüner Pullover, durchgestrichen. Rechts ein roter mit Haken.',group('translate(-6 10) scale(.5)',jumper(screenGreen))+no(48,118)+group('translate(114 10) scale(.5)',jumper('#c43427'))+yes(168,122)),
   ()=>picture('Ein Regler wird ein kleines Stück nach links geschoben.',slider(130,100)+arrow(128,60,40,180)+label(120,126,'weniger Grün weg'))
  ],
  greenscreen:[
   ()=>picture('Eine Figur steht vor einem grünen Tuch.',rect(20,14,200,142,screenGreen)+bust(120,58,ink,2)),
   ()=>picture('Das Grün ist weg. An seiner Stelle ist ein Karomuster, die Figur ist noch da.',rect(20,14,200,142,'#fff')+Array.from({length:70},(_,i)=>(i%10+(i/10|0))%2?'':rect(20+i%10*20,14+(i/10|0)*20.3,20,20.3,'#dfe5ea','#dfe5ea')).join('')+rect(20,14,200,142,'none')+bust(120,58,ink,2)),
   ()=>picture('Hinter der Figur sind jetzt Berge.',place(20,14,200,142)+bust(120,58,ink,2))
  ],
  fotosichern:[
   ()=>picture('Unter dem Foto stehen Knöpfe. Ein Finger tippt auf Sichern.',tablet(20,12,200,140)+place(56,24,128,72)+group('translate(0 -8)',bust(120,54,ink,2,.5))+rect(76,108,88,30,yellow)+label(120,129,'Sichern')+arrow(224,123,54,180)),
   ()=>picture('Eine Liste auf dem iPad. Die Zeile Bild sichern ist markiert.',tablet(20,12,200,140)+rect(40,30,160,30,'#fff',grey)+rect(40,64,160,34,yellow)+label(120,87,'Bild sichern')+rect(40,102,160,30,'#fff',grey)),
   ()=>picture('In der App Fotos liegt das neue Bild neben anderen. Es hat einen Haken.',tablet(20,12,200,140)+[0,1,2].map(i=>rect(34+i*60,28,52,44,sky)).join('')+place(34,82,52,44)+yes(98,112)+label(160,112,'da ist es'))
  ],
  stativ:[
   ()=>picture('Links ein Stativ mit weiten Beinen. Rechts eines mit engen Beinen, das kippt.',head(68,34)+line('M68 54L26 128M68 54V122M68 54L110 128',ink,5)+yes(58,148)+group('rotate(12 184 128)',head(180,34)+line('M180 54L168 128M180 54V126M180 54L192 128',ink,5))+no(196,138)),
   ()=>picture('Das Stativ von der Seite. Die dicken oberen Teile sind ausgezogen, die dünnen unten noch nicht.',line('M120 44L66 114M120 44L174 114',ink,10)+line('M66 114L58 124M174 114L182 124',steel,5)+head(120,24)+label(120,100,'dick')+label(120,120,'zuerst')+label(120,156,'dünn zuletzt')),
   ()=>picture('Ein Bein vom Stativ. Die Klemme zwischen dem dicken und dem dünnen Teil ist geschlossen.',line('M96 18V74',ink,22)+line('M96 74V160',steel,11)+rect(78,66,36,24,yellow)+line('M114 78h22v-34',red,6)+arrow(160,52,40,90)+label(184,120,'zu')+yes(176,144)),
   ()=>picture('Das iPad sitzt quer in der Halterung oben auf dem Stativ. Oben und unten hält es eine Klammer.',tablet(66,22,108,72)+rect(106,12,28,14,yellow)+rect(106,90,28,14,yellow)+line('M120 104V118',ink,8)+line('M120 116L84 162M120 116V162M120 116L156 162',ink,5)+label(204,64,'iPad')+yes(196,96))
  ],
  knopf:[
   ()=>picture('Eine Nadel mit doppeltem Faden. Am Ende sitzt ein Knoten.',needle(18,70,0,84)+string('M98 68C130 40 176 54 200 100')+string('M98 72C126 54 164 66 200 100')+dot(202,103,7,red,red)+label(150,146,'doppelt, mit Knoten')),
   ()=>picture('Der Knopf liegt auf dem Stoff. Unter dem Faden steckt ein Streichholz.',rect(14,24,212,96,cloth)+button(112,72,36)+line('M112 26V118','#e3c08c',6)+dot(112,26,5,red,red)+string('M102 72H122',5)+label(120,150,'Streichholz dazwischen')),
   ()=>picture('Von der Seite. Zwischen Knopf und Stoff ist der Faden mehrmals herumgewickelt.',rect(20,108,200,12,cloth)+rect(74,48,92,14,'#8fb8ee')+string('M112 62V108M128 62V108',3)+[72,82,92].map(y=>string(`M106 ${y}H134`,4)).join('')+label(192,88,'wickeln')+label(120,36,'Knopf')),
   ()=>picture('Die Unterseite vom Stoff. Der Faden ist verknotet, eine Schere schneidet den Rest ab.',rect(14,24,212,100,cloth)+string('M58 74h24M70 62v24',4)+dot(82,74,7,red,red)+string('M88 74H146',3)+scissors(188,86,200)+label(120,150,'Unterseite'))
  ],
  // Fehler: Das erste Bild zeigt, woran man ihn erkennt. Danach folgt ein Bild je Prüfschritt.
  loest:[
   ()=>picture('Ein Druck von der Seite. Rechts biegt sich die Ecke von der Platte hoch.',
    rect(24,118,192,12,steel)+shape('M52 117V84H188V94Q170 117 120 117Z',yellow)+arrow(204,112,32,-90)+label(120,54,'Ecke hebt sich',red)),
   ()=>picture('Die Druckplatte von oben. Darauf ist ein Fingerabdruck.',
    plate(cloth)+[5,10,15,20].map(r=>line(`M${122-r} 88a${r} ${r*1.2} 0 0 1 ${2*r} 0`,steel,2)).join('')+arrow(122,20,34,90)+label(120,150,'Fingerabdruck')),
   ()=>picture('Die Platte liegt unter dem Wasserhahn. Ein Schwamm reibt darüber.',
    shape('M20 20h46q14 0 14 14v14h-16v-10H20Z',grey)+[62,78,94].map(y=>line(`M72 ${y-8}v8`,blue,4)).join('')+group('translate(0 24)',plate(cloth))+rect(122,84,56,28,yellow)+line('M106 74q-10 6 0 12M192 98q10 6 0 12',ink,2)+label(160,56,'Spülmittel')),
   ()=>picture('Links die Platte am PC, rechts die Platte im Drucker. Beide müssen gleich sein.',
    rect(12,40,86,60,'#fff')+line('M55 100v14M34 114h42',ink,4)+rect(30,58,50,24,cloth)+label(120,78,'=',ink,30)+group('translate(136 10) scale(.4)',plate(cloth))+line('M146 66v42h78V66',ink,4)+label(55,142,'Programm')+label(184,142,'Drucker')),
   ()=>picture('Die Düse legt die erste Schicht. Sie liegt überall flach auf.',
    rect(24,118,192,12,steel)+rect(48,108,110,9,yellow)+rect(140,40,40,40,'#3d4c5b')+shape('M148 80h24l-8 14h-8Z','#f0a24a')+line('M160 94v18',yellow,5)+yes(70,84)+label(120,154,'erste Schicht flach'))
  ],
  faeden:[
   ()=>picture('Zwischen zwei gedruckten Türmen hängen viele feine Fäden.',
    towers(48,158)+[52,64,72,88,98,106].map((y,i)=>line(`M84 ${y}Q120 ${y+10+i%3*6} 158 ${y+(i%2?-4:5)}`,'#c98a00',1.4)).join('')+label(120,152,'feine Fäden',red)),
   ()=>picture('Eine offene Rolle. Tropfen aus der Luft gehen in den Kunststoff.',
    loop(88,84,50,yellow)+[[162,34],[190,56],[166,78]].map(([x,y])=>drop(x,y)).join('')+arrow(158,112,26,170)+label(192,130,'Luft')+label(88,156,'offen')),
   ()=>picture('Die Rolle liegt in einem Kasten. Warme Luft trocknet sie.',
    rect(44,22,152,104,'#fff')+loop(120,66,34,yellow)+[84,120,156].map(x=>line(`M${x} 120q-6-5 0-9t0-9`,red,3)).join('')+label(120,152,'trocknen')),
   ()=>picture('Oben stehen zwei Teile weit auseinander, unten eng beisammen.',
    rect(20,16,200,56,'#fff')+rect(30,30,28,28,yellow)+rect(182,30,28,28,yellow)+line('M62 44H178',red,2,'5 5')+rect(20,88,200,56,'#fff')+rect(88,102,28,28,yellow)+rect(124,102,28,28,yellow)+yes(180,118)),
   ()=>picture('Die Rolle steckt in einem geschlossenen Beutel.',
    `<rect x="54" y="26" width="132" height="110" rx="8" fill="${sky}" stroke="${ink}" stroke-width="2"/>`+line('M54 44H186',blue,6)+loop(120,90,34,yellow)+label(120,158,'dicht zu'))
  ],
  leddunkel:[
   ()=>picture('Ein Stromkreis mit Batterie, Widerstand und LED. Die LED ist grau und dunkel.',
    circuit(resistor(118,126),ledOff)+label(108,46,'bleibt dunkel',red)),
   ()=>picture('Eine LED mit einem langen und einem kurzen Bein. Das lange Bein gehört zum Plus.',
    led(96,26)+label(66,106,'+',red,26)+label(174,104,'langes Bein')+line('M118 99L98 98',ink,1.5)+label(172,40,'falsch herum?')+label(120,150,'dann umdrehen')),
   ()=>picture('Im Stromkreis ist unten ein Kabel unterbrochen. Die Lücke ist rot eingekreist.',
    line('M96 126H180V104M192 86H222V154H144M112 154H14V126H30',steel,3)+resistor(118,126)+ledOff(186,24)+battery(30,112)+dot(128,153,13,'none',red)+label(76,60,'Lücke?',red)),
   ()=>picture('Ein Stecker wird fest in die Buchse gedrückt.',
    line('M10 84H58',red,6)+rect(58,70,46,28,red)+rect(104,78,20,12,grey)+rect(146,58,66,52,'#3d4c5b')+rect(146,77,24,14,'#fff')+arrow(66,48,46)+label(120,146,'fest hinein')),
   ()=>picture('Links die alte Batterie, durchgestrichen. Rechts eine neue mit Haken.',
    battery(22,56)+no(48,104)+arrow(98,70,34)+battery(146,56)+yes(170,112)+label(52,40,'alt')+label(178,40,'neu'))
  ],
  fadenreisst:[
   ()=>picture('Ein Faden mit vielen Schlingen und einem Knäuel in der Mitte.',
    needle(14,42,0,60)+string('M70 42C100 30 110 60 122 82')+string('M122 82c-34-22-44 30-8 24s30-44 2-34-22 46 10 42 34-32 8-38-34 20-14 28',2.5)+string('M136 96C160 116 190 104 224 120')+label(120,154,'Knäuel',red)),
   ()=>picture('Ein Arm und ein viel längerer Faden. Die Schere kürzt ihn. Er reicht jetzt von der Hand bis zum Ellenbogen.',
    shape('M56 41L112 46C120 40 130 36 136 38q3 4-6 9L154 49q5 2 2 5 4 3 0 6 2 3-4 5 0 4-5 4L122 68 56 66Z',skin)+shape('M14 54q0-17 16-17l30 3v28l-30 1q-16-1-16-15Z','#a9c4ee')+string('M14 104H156')+line('M164 104H230',red,3,'5 6')+line('M14 90v28',ink,2)+scissors(160,128,-90)+label(76,140,'so lang')),
   ()=>picture('Zwei Finger streichen den Faden von oben nach unten glatt.',
    string('M114 12V76')+string('M114 76q12 14 0 26t0 26 0 26')+`<rect x="42" y="56" width="70" height="20" rx="10" fill="${skin}" stroke="${ink}" stroke-width="2"/><rect x="116" y="56" width="62" height="20" rx="10" fill="${skin}" stroke="${ink}" stroke-width="2"/>`+arrow(160,92,46,90)+label(58,38,'glatt')),
   ()=>picture('Der Faden wird langsam aus dem Stoff gezogen.',
    rect(14,70,130,58,cloth)+string('M30 100h18M62 100h18M94 100h18')+string('M112 100C140 90 160 70 190 48')+arrow(158,100,46,-40)+label(118,42,'langsam')+label(82,154,'nicht reißen')),
   ()=>picture('Die Innenseite vom Stoff. Das kurze Ende ist vernäht, daneben beginnt ein neuer Faden mit Knoten.',
    rect(14,30,212,88,cloth)+string('M24 74h16M52 74h16M80 74h16')+string('M96 74q16-20 16 0t-16 0',2.5)+dot(140,74,6,blue,blue)+line('M146 74h16M174 74h16',blue,3)+line('M190 74C206 60 214 48 220 24',blue,3)+label(66,148,'vernäht',red)+label(172,148,'neuer Faden',blue))
  ],
  leise:[
   ()=>picture('Zwei Aufnahmen als Welle. Oben ist sie hoch, das ist gut. Unten ist sie fast nur ein Strich.',
    wave(16,46,150,24)+yes(190,46)+wave(16,112,150,3,red)+no(192,104)+label(92,150,'zu leise',red)),
   ()=>picture('Ein Kind spricht nah am Mikrofon.',
    person(62,66,blue)+mic(150,60)+arrow(196,72,24,180)+line('M88 58q10 8 0 16M98 52q16 14 0 28',green,3)+label(150,150,'näher heran')),
   ()=>picture('Ein geschlossenes Fenster und ein ausgeschalteter Lüfter.',
    rect(20,28,84,86,sky)+line('M62 28v86M20 71h84',ink,3)+label(62,146,'zu')+dot(176,72,40,'#fff')+[0,120,240].map(a=>group(`translate(176 72) rotate(${a})`,shape('M0 0q-14-14 0-34 14 20 0 34Z',grey))).join('')+label(176,146,'aus')),
   ()=>picture('Eine kurze Probe. Die Welle ist jetzt höher.',
    wave(16,72,70,4,red)+arrow(94,72,28)+wave(134,72,90,30)+label(50,130,'vorher')+label(178,130,'jetzt')),
   ()=>picture('Ein Schieberegler neben einem Mikrofon wird etwas nach rechts geschoben.',
    mic(36,50)+line('M76 82H220',steel,7)+dot(130,82,13,yellow)+arrow(142,50,38)+label(148,130,'etwas höher'))
  ],
  saegeklemmt:[
   ()=>picture('Eine Säge steckt schräg im Holz fest. Am Rand steht ein Splitter ab.',
    rect(20,92,200,40,wood)+line('M112 92v26',ink,5)+group('translate(110 106) rotate(-24)',saw())+line('M28 92l12-14 6 14',red,3)+label(172,156,'steckt fest',red)),
   ()=>picture('Die Säge wird langsam zurückgezogen.',
    rect(20,100,130,40,wood)+line('M66 100v18',ink,4)+group('translate(46 92)',saw())+arrow(150,44,46)+label(82,46,'nicht drücken')),
   ()=>picture('Das Brett ist mit einer Zwinge am Tisch festgeklemmt.',
    desk(14,104,150,54)+rect(30,82,180,20,wood)+line('M50 62H86V130H50',steel,8)+rect(42,58,18,24,steel)+rect(42,112,18,22,steel)+label(156,52,'eingespannt')+yes(196,132)),
   ()=>picture('Die Säge läuft gleichmäßig hin und her.',
    rect(20,104,200,40,wood)+line('M100 104v16',ink,4)+group('translate(56 96)',saw())+arrow(112,40,46)+arrow(98,40,46,180)+label(166,134,'wenig Druck')),
   ()=>picture('Ein Klebestreifen liegt auf der Linie. Gesägt wird mitten durch.',
    rect(20,44,200,84,wood)+rect(100,40,40,92,sky)+line('M120 30v112',red,3,'7 5')+label(56,92,'Holz')+label(184,92,'Holz')+label(120,162,'Klebeband',blue))
  ],
  slicen:[
   ()=>picture('Eine Datei kommt ins Programm.',page(20,34,70,84,'.STL',blue)+arrow(100,78,28)+monitor(142,34)+tag(158,56,.62)),
   ()=>picture('Drei Dinge zum Auswählen. Drucker, Filament und Schichthöhe.',
    ['Drucker','Filament','Schichthöhe'].map((t,i)=>rect(34,18+i*46,172,34,'#fff')+label(50,41+i*46,t,ink,16,'start')+shape(`M182 ${31+i*46}h14l-7 9Z`,ink)).join('')),
   ()=>picture('Aus einem Körper werden viele dünne Schichten.',block(16,70,56,52,yellow)+arrow(98,88,28)+[0,1,2,3,4].map(i=>shape(`M140 ${120-i*15}l14-12h66l-14 12Z`,yellow)).join('')+label(172,150,'Schichten')),
   ()=>picture('Rechts wird ein Griff nach unten gezogen. Man sieht nur die unteren Schichten.',
    [0,1].map(i=>shape(`M36 ${118-i*15}l14-12h96l-14 12Z`,yellow)).join('')+[2,3,4].map(i=>line(`M36 ${118-i*15}l14-12h96l-14 12Z`,steel,1.4,'4 4')).join('')+line('M184 32V126',steel,6)+dot(184,94,10,yellow)+arrow(212,44,48,90)+label(90,152,'Schicht für Schicht'))
  ],
  stuetzen:[
   ()=>picture('Ein Modell wie ein T. Unter den Armen ist Luft.',tee()+line('M58 74v52M182 74v52',red,3,'5 6')+label(58,146,'Luft',red)+label(182,146,'Luft',red)),
   ()=>picture('Dasselbe Modell steht auf dem Kopf. Jetzt liegt der breite Teil unten.',group('translate(240 180) rotate(180)',tee())+yes(196,64)+label(120,38,'umdrehen')+line('M30 136H210',steel,4)),
   ()=>picture('Unter den Armen vom T stehen dünne Stützen.',tee()+[46,56,66,76,164,174,184,194].map(x=>line(`M${x} 74V134`,green,2.5)).join('')+line('M30 136H210',steel,4)+label(120,160,'Stützen',green))
  ],
  duese:[
   ()=>picture('Der Faden kommt von oben in die Düse und wird dort flüssig.',nozzle(120,54)+line('M120 8V52',yellow,8)+arrow(154,12,30,90)+label(190,34,'Faden')+label(54,122,'heiß',red)+line('M74 118L102 118',red,2)),
   ()=>picture('Die Düse legt eine dünne Linie auf die Schichten darunter.',nozzle(150,8)+line('M150 88v14',yellow,6)+[0,1,2].map(i=>rect(40,130-i*10,i===2?112:160,9,yellow)).join('')+arrow(68,84,44)+label(120,160,'Linie für Linie')),
   ()=>picture('Aus der Düse kommt nichts heraus.',nozzle(82,24)+line('M82 112v24',steel,3,'4 5')+no(74,140)+label(174,74,'verstopft?',red)+arrow(160,108,30)+person(210,88)+label(196,160,'Aufsicht',green))
  ],
  svg:[
   ()=>picture('Links das Wort Mia als Text. Rechts sind die Buchstaben Formen mit Punkten am Rand.',label(48,90,'Mia',ink,34)+arrow(90,78,30)+`<text x="178" y="92" text-anchor="middle" font-size="46" fill="#fff" stroke="${blue}" stroke-width="2">Mia</text>`+[[140,92],[140,60],[176,92],[214,92],[214,70]].map(([x,y])=>rect(x-3,y-3,6,6,yellow)).join('')+label(48,138,'Text')+label(178,138,'Pfad',blue)),
   ()=>picture('Eine Datei mit der Endung SVG. Darunter steht Normales SVG.',page(80,14,80,98,'.SVG',blue)+label(120,142,'Normales SVG')+yes(196,64)),
   ()=>picture('Ein Berg in zwei Programmen. Die Breite ist beide Male 80 Millimeter.',[[14,'Inkscape'],[130,'xTool']].map(([x,t])=>rect(x,22,96,64,'#fff')+shape(`M${x+14} 76l24-42 16 24 12-14 16 32Z`,'#8fb8ee')+line(`M${x+14} 100h68M${x+14} 94v12M${x+82} 94v12`,red,2.5)+label(x+48,124,'80 mm',red)+label(x+48,152,t)).join(''))
  ],
  klinge:[
   ()=>picture('Eine Klinge schneidet Papier und Folie.',blade(70,20)+rect(20,102,92,6,'#fff')+rect(20,112,92,6,red)+label(126,109,'Papier',ink,16,'start')+label(126,129,'Folie',red,16,'start')+label(150,52,'Klinge')),
   ()=>picture('Ein Laserstrahl trifft auf Holz.',rect(50,16,40,34,'#3d4c5b')+line('M70 52V104',red,4)+grain(20,104,110,26,false)+label(180,122,'Holz')+label(150,52,'Laser',red)),
   ()=>picture('Eine Folie aus PVC unter dem Laser ist rot durchgestrichen.',rect(100,12,40,30,'#3d4c5b')+line('M120 44V96',red,4)+rect(56,98,128,20,'#fff')+label(120,114,'PVC',red)+line('M62 26L178 134M178 26L62 134',red,5)+label(120,158,'nie mit Laser',red)),
   ()=>picture('Unter dem Papier liegt eine Schneidematte.',blade(120,8)+rect(50,92,140,6,'#fff')+rect(30,100,180,16,'#8fb8ee')+rect(18,118,204,12,steel)+label(120,154,'Matte darunter',blue))
  ],
  gravieren:[
   ()=>picture('Ein Brett von der Seite. Der Laser hat nur oben eine flache Spur gebrannt.',beam(120)+shape('M24 84H100V94H140V84H216V124H24Z',wood)+line('M100 94H140',ink,4)+label(120,152,'nur oben')),
   ()=>picture('Ein Brett von der Seite. Der Laser hat es ganz durchgetrennt.',beam(120)+rect(24,84,92,40,wood)+rect(124,84,92,40,wood)+label(120,152,'ganz durch')),
   ()=>picture('Ein Holzschild. Der Pfeil ist graviert, der rote Rand wird geschnitten.',`<rect x="36" y="28" width="168" height="84" rx="16" fill="${wood}" stroke="${red}" stroke-width="4"/>`+shape('M66 62h64V48l34 22-34 22V78H66Z','#7a4a1d','#7a4a1d')+label(70,146,'graviert')+label(174,146,'Schnitt',red))
  ],
  audacity:[
   ()=>picture('Eine Tonspur. Vorn ist eine lange stille Stelle.',track()+arrow(94,18,24,90)+label(168,34,'hier geht es los')),
   ()=>picture('Der stille Anfang ist blau markiert.',track(true)+arrow(24,130,60)+label(56,158,'ziehen')),
   ()=>picture('Eine Taste mit der Aufschrift Entf.',`<rect x="76" y="34" width="88" height="70" rx="10" fill="#e8edf2" stroke="${ink}" stroke-width="3"/>`+label(120,76,'Entf',ink,24)+label(120,138,'Anfang ist weg')),
   ()=>picture('Die kürzere Tonspur beginnt gleich mit dem Ton.',rect(14,40,212,70,'#fff')+wave(18,75,130,26)+yes(182,76)+label(120,146,'anhören'))
  ],
  kamera:[
   ()=>picture('Ein iPad zeigt ein Bild. Ein gelber Rahmen liegt auf der Stelle, die scharf werden soll.',tablet(30,20,140,104)+photo(40,30,120,84)+rect(66,56,40,40,'none',yellow,4)+arrow(214,76,100,180)+label(204,58,'tippen')),
   ()=>picture('Links wackelt das iPad in der Hand. Rechts lehnt es an einem Stapel Bücher.',group('rotate(-12 58 70)',tablet(24,40,70,52))+line('M12 42l-6-8M106 100l8 8M14 104l-6 6',red,3)+no(50,120)+tablet(136,40,70,52)+[0,1,2].map(i=>rect(142+i*3,94+i*12,62,12,['#8fb8ee',yellow,wood][i])).join('')+yes(214,152)),
   ()=>picture('Neben dem gelben Rahmen ist eine Sonne. Sie wird nach oben gezogen, das Bild wird heller.',tablet(20,16,150,112)+rect(44,46,50,50,'none',yellow,4)+group('translate(122 72) scale(.7)',sun(0,0))+arrow(148,98,48,-90)+label(206,76,'heller'))
  ],
  loetstelle:[
   ()=>picture('Eine gute Lötstelle. Sie glänzt und liegt rundherum flach am Draht an.',pad()+shape('M64 110Q104 104 112 56H128Q136 104 176 110Z','#dfe7ee')+line('M100 98q8-8 10-22','#fff',4)+rect(114,20,12,38,steel)+yes(186,60)+label(120,154,'glänzt, liegt flach an')),
   ()=>picture('Eine schlechte Lötstelle. Sie sitzt als matte Kugel auf dem Draht.',pad()+shape('M92 108q-18-20-6-40 14-20 40-16 32 4 30 32-2 18-14 24Z','#8b969f')+line('M100 74l8 6m14-12l4 10m-20 14l12-4',ink,2)+rect(114,18,12,36,steel)+no(186,56)+label(120,154,'matt, wie eine Kugel')),
   ()=>picture('Eine Zange hält den Draht still, bis das Lot fest ist.',pad()+shape('M70 110Q106 104 112 66H128Q134 104 170 110Z','#dfe7ee')+rect(114,34,12,34,steel)+line('M126 44L206 24M126 52L206 60',ink,6)+label(120,154,'nicht wackeln'))
  ],
  naehmaschine:[
   ()=>picture('Eine Nähmaschine. Nadel und Nähfuß stehen oben.',sewing()+arrow(98,116,26,-90)+label(42,96,'Fuß',ink,15)+label(42,113,'hoch',ink,15)),
   ()=>picture('An der Nähmaschine stehen Zahlen. Der rote Faden folgt ihnen von der Rolle bis zur Nadel.',sewing()+string('M176 20L96 34V72H84V44L76 92',2.5)+[[134,26,1],[106,66,2],[66,44,3]].map(([x,y,n])=>dot(x,y,10,'#fff')+label(x,y+5,n,blue,14)).join('')),
   ()=>picture('Die Nadel groß. Der rote Faden geht durch das Loch unten in der Nadel.',rect(108,8,24,34,grey)+shape('M112 42h16v72l-8 22-8-22Z','#dfe7ee')+dot(120,104,4,'#fff')+string('M98 12C90 60 96 96 119 104',3)+string('M121 104C146 104 166 118 184 134',3)+arrow(182,70,42,145)+label(194,62,'Öhr'))
  ],
  material:[
   ()=>picture('Ein Stern aus Filz mit glattem Rand.',shape('M84 20l17 38 41 5-31 28 9 41-36-21-36 21 9-41-31-28 41-5Z','#c8553f')+label(186,70,'Filz')+label(186,92,'Rand glatt',ink,15)+yes(176,120)),
   ()=>picture('Ein Stück Stoff. Am Rand lösen sich Fäden.',rect(30,30,110,86,cloth)+[44,58,72,86,100].map(y=>line(`M32 ${y}h106`,'#d8bf87',1)).join('')+[36,50,64,78,92,106].map((y,i)=>string(`M140 ${y}q${10+i%2*8} 4 ${20+i%3*6} ${i%2?-5:6}`,2)).join('')+label(84,146,'Stoff')+label(196,146,'franst')),
   ()=>picture('Ein Kasten aus Karton steht von allein.',block(56,60,96,64,'#c99a5b')+line('M56 82H152',ink,1.5)+label(104,152,'Karton')+label(200,96,'steif')+yes(190,120))
  ],
  notfall:[
   ()=>picture('Ein Kind ruft laut Hilfe.',person(66,70,blue)+line('M94 58l18-8M96 70h20M94 82l18 8',red,4)+label(174,76,'Hilfe!',red,24)),
   ()=>picture('Eine rote Linie trennt das Kind vom Gerät.',person(52,66,blue)+line('M104 24V140',red,4,'9 8')+rect(142,64,72,56,'#3d4c5b')+rect(154,76,48,20,sky)+label(178,44,'Gerät')+label(52,146,'Abstand')),
   ()=>picture('Ein Telefon mit der Nummer 112.',tablet(82,10,76,132)+label(120,84,'112',red,30)),
   ()=>picture('Drei Fragen in Sprechblasen: Wo? Was? Wie viele?',[['Wo?',14,22,66],['Was?',92,54,72],['Wie viele?',116,104,108]].map(([t,x,y,w])=>shape(`M${x} ${y}h${w}v30h${-w+22}l-10 10v-10h-12Z`,'#fff')+label(x+w/2,y+21,t)).join(''))
  ],
  sicherheit:[
   ()=>picture('Ein Ausweis mit Haken. Daneben steht: angelernt?',rect(28,40,92,66,'#fff')+dot(54,64,11,sky)+line('M42 92q12-16 24 0',ink,3)+line('M78 58h30M78 70h22',steel,3)+yes(84,88)+label(180,80,'angelernt?')),
   ()=>picture('Ein Kopf mit zusammengebundenen Haaren. Daneben hängen lange Haare, das ist durchgestrichen.',dot(66,70,26,skin)+shape('M40 68q2-32 28-30 24 2 24 28-26-12-52 2Z','#976737')+dot(94,56,9,'#976737','#976737')+yes(56,126)+dot(176,70,26,skin)+shape('M150 68q2-32 28-30 24 2 24 28v44h-10V68q-20-10-32 0v44h-10Z','#976737')+no(168,124)),
   ()=>picture('Ein leerer Tisch mit Haken und ein voller Tisch.',desk(14,84,90,52)+yes(48,64)+desk(134,84,90,52)+rect(144,62,22,20,yellow)+rect(170,54,16,28,sky)+dot(202,72,10,red)+no(172,20)),
   ()=>picture('Eine große rote Taste mit der Aufschrift Stopp.',rect(70,34,100,84,yellow)+dot(120,76,32,'#c8402f')+label(120,82,'Stopp','#fff')+label(120,148,'Wo ist sie?'))
  ]
 }
})()
// who: Du oder Aufsicht. checked: false heißt, die Fachprüfung steht aus und der Vermerk ist sichtbar.
// sign steht nur bei Fehlern: woran man sie erkennt. Dazu gehört das erste Bild, danach kommt eins je Schritt.
// sources darf leer sein. Dann sagt open, dass die Quelle fehlt. excerpt: nur der Auszug in der Suche wurde gelesen.
const answers=[
 {id:'info-einfaedeln',kind:'Grundtechnik',area:'Textil',question:'Wie fädle ich einen Faden ein?',
  short:'Schneide die Spitze schräg ab und schieb sie durch das Loch in der Nadel. Mach dann einen Knoten ans andere Ende.',
  words:'einfädeln auffädeln Knoten verknoten Öhr Nadelöhr Nadel Faden Garn Nähgarn nähen',art:'einfaedeln',cover:2,
  limit:'Nadel und Schere nur mit Aufsicht. Nimm die Nadel nie in den Mund. Steck sie ins Nadelkissen, wenn du sie weglegst.',
  steps:[['Du','Nimm einen Faden, so lang wie dein Arm.'],['Du','Schneide ein Ende schräg ab.'],['Du','Steck die Spitze durch das Loch in der Nadel. Es heißt Öhr. Zieh ein kurzes Ende durch.'],['Du','Mach einen Knoten ans lange Ende.']],
  check:'Hängt am Öhr ein kurzes Ende? Bleibt der Knoten fest, wenn du leicht ziehst?',
  help:'Franst der Faden aus? Schneide die Spitze noch einmal schräg ab.',
  forSteps:['bag-10'],sources:[{publisher:'MakerHub',title:'Heft „Dein eigener Stoffbeutel“',place:'Schritt 10',guide:'bag',step:'bag-10'}],
  open:'Noch keine Quelle von außen. Die Textilwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-a1mini-farbe',kind:'Gerät',area:'Digital',question:'Wie wechsle ich die Farbe am A1 mini?',
  short:'Erst kommt der alte Faden raus. Dann hängst du die neue Rolle auf und schiebst den neuen Faden rein.',
  words:'Filament wechseln Rolle tauschen Filamentwechsel Farbwechsel andere Farbe Farbrolle Spule einlegen A1 mini',art:'a1farbe',cover:1,
  limit:'Nur, wenn du angelernt bist und gerade nichts druckt. Sonst hol eine Lehrkraft oder die Aufsicht. Die Düse wird bis zu 250 °C heiß, fass sie nicht an.',
  steps:[['Du','Tippe am Bildschirm auf „Filament“ und dann auf „Entladen“. Der Drucker heizt und schneidet den Faden ab. Zieh den Faden dann gleich heraus.'],['Du','Häng die neue Rolle so herum auf wie die alte. Schieb den Faden in den Schlauch, bis es nicht weitergeht.'],['Du','Tippe auf „Laden“. Wenn der Drucker heizt, schieb den Faden noch einmal nach.'],['Du','Schau auf die Düse. Kommt deine Farbe heraus? Tippe auf „Fertig“.']],
  check:'Hängt deine Farbe am Halter? Kam sie auch unten aus der Düse?',
  help:'Kommt keine Farbe heraus? Tippe auf „Wiederholen“ oder „Erneut versuchen“ und schieb noch einmal nach. Klemmt der Faden, hol eine Lehrkraft.',
  forSteps:['tag-9','tag-10'],sources:[
   {publisher:'Bambu Lab',title:'Erster Druck mit externer Spule · A1 mini',place:'Sicherheitshinweis, Entladen, Laden',url:'https://wiki.bambulab.com/de/a1-mini/manual/first-print-with-external-spool',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'A1 mini · Quick Start',place:'S. 8 Rollenhalter, S. 19 Rolle ohne AMS',url:'https://cdn1.bambulab.com/documentation/Quick%20Start%20Guide%20for%20A1%20mini%20Combo.pdf#page=19',accessed:'30.12.2026'}],
  open:'Bambu Lab sieht den Wechsel nur für Erwachsene vor. Ob Angelernte ihn machen dürfen, legt die Schule fest. Am Schulgerät noch nicht nachgeprüft.',checked:false},
 {id:'info-stl',kind:'Programm',area:'Digital',question:'Wie speichere ich mein Tinkercad-Modell als STL-Datei?',
  short:'Klick oben auf „Export“ und dann auf „.STL“. Diese Datei kann das Druckprogramm öffnen.',
  words:'STL Export exportieren Datei speichern herunterladen Download',art:'stl',cover:2,
  limit:'Du speicherst nur. Den Druck startet, wer am Drucker angelernt ist, sonst die Aufsicht.',
  steps:[['Du','Öffne dein Modell. Klick oben auf „Export“.'],['Du','Lass die Auswahl auf „alles“. Sonst fehlt vielleicht ein Teil.'],['Du','Klick auf „.STL“. Die Datei wird heruntergeladen.'],['Du','Such sie bei den Downloads. Gib ihr einen Namen, den du wiederfindest.']],
  check:'Endet der Dateiname auf „.stl“? Liegt die Datei dort, wo du sie suchst?',help:'Fehlt ein Teil? Klick auf eine leere Stelle und speichere noch einmal alles.',
  forSteps:['tag-7'],sources:[{publisher:'Tinkercad',title:'Exporting 3D models for 3D Printing',place:'Export, Auswahl, Dateitypen',url:'https://www.tinkercad.com/help-center/exporting-3d-models-for-3d-printing',accessed:'30.12.2026'}],
  open:'Die Hilfeseite ist englisch. Auf Deutsch können die Knöpfe anders heißen.',checked:false},
 {id:'info-schrift',kind:'Programm',area:'Digital',question:'Wie kommt Schrift auf mein Modell in Tinkercad?',
  short:'Zieh die Form „Text“ auf dein Teil und tipp dein Wort ein.',
  words:'Schrift Text Buchstaben Schriftart Name Wort beschriften',art:'schrift',cover:2,
  limit:'Nimm nur deinen Vornamen oder ein Wort. Soll es gedruckt werden, zeig es der Aufsicht.',
  steps:[['Du','Such bei den Formen nach „Text“. Zieh die Form auf dein Teil.'],['Du','Tipp rechts dein Wort ein. Dort wählst du auch die Schriftart.'],['Du','Schieb das Wort so weit hoch, dass es oben herausschaut. Dann gruppiere beides.']],
  check:'Dreh das Modell zur Seite. Ragt die Schrift überall aus der Platte?',help:'Ist die Schrift weg? Dann steckt sie im Teil. Schieb sie höher.',
  forSteps:['tag-5'],sources:[{publisher:'Tinkercad',title:'Text shape',place:'Form Text, Eingabe und Schriftart',url:'https://www.tinkercad.com/help-center/text-shape',accessed:'30.12.2026'}],
  open:'Die Hilfeseite ist englisch. Wie hoch die Schrift für unseren Drucker sein muss, ist noch nicht ausprobiert.',checked:false},
 {id:'info-freecad',kind:'Programm',area:'Digital',question:'Wann nehme ich FreeCAD statt Tinkercad?',
  short:'Wenn dein Teil genau passen muss und du die Maße später noch ändern willst.',
  words:'FreeCAD CAD Skizze Maße ändern konstruieren',art:'freecad',cover:0,
  limit:'FreeCAD ist schwerer als Tinkercad. Lass dir den Anfang von der Aufsicht zeigen.',
  steps:[['Du','In FreeCAD zeichnest du zuerst eine flache Skizze und tippst die Maße ein.'],['Du','Dann gibst du der Skizze eine Höhe. So wird ein Körper daraus.'],['Du','Passt ein Maß nicht? Ändere nur die Zahl. Der Körper ändert sich mit.']],
  check:'Brauchst du genaue Maße, die sich noch ändern? Dann FreeCAD. Steckst du nur Formen zusammen? Dann Tinkercad.',help:'Kommst du nicht weiter? Bau dein Teil erst einmal in Tinkercad.',
  forSteps:[],sources:[{publisher:'FreeCAD',title:'Basic Part Design Tutorial 019',place:'Breite von 53 auf 55 mm ändern, das ganze Modell folgt',url:'https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Basic_Part_Design_Tutorial_019.md',accessed:'30.12.2026'}],
  open:'Am Schul-PC noch nicht nachgeprüft.',checked:false},
 {id:'info-gimp',kind:'Programm',area:'Medien',question:'Wie mache ich ein Foto mit GIMP kleiner?',
  short:'Öffne das Foto, geh auf „Bild“, dann „Bild skalieren“ und tipp eine kleinere Breite ein.',
  words:'GIMP kleiner verkleinern skalieren Bildgröße Bildbearbeitung Pixel',art:'gimp',cover:2,
  limit:'Nimm nur Fotos, die du benutzen darfst. Sind Menschen darauf, frag zuerst die Aufsicht.',
  steps:[['Du','Öffne dein Foto in GIMP.'],['Du','Klick oben auf „Bild“ und dann auf „Bild skalieren“. Tipp eine kleinere Breite ein und bestätige.'],['Du','Speichere das kleine Bild unter einem neuen Namen. So bleibt das große erhalten.']],
  check:'Gibt es jetzt zwei Dateien? Ist die neue kleiner?',help:'Sieht das Foto gequetscht aus? Mach den Schritt rückgängig. Die Kette zwischen Breite und Höhe muss geschlossen sein.',
  forSteps:[],sources:[{publisher:'GIMP',title:'Benutzerhandbuch 3.0 · Bild skalieren',place:'Abschnitt 6.24',url:'https://docs.gimp.org/3.0/de/gimp-image-scale.html',accessed:'30.12.2026'}],
  open:'Am Schul-PC noch nicht nachgeprüft. Dort kann eine andere Version laufen.',checked:false},
 {id:'info-qr',kind:'Programm',area:'Alle',question:'Wie öffne ich einen QR-Code mit dem iPad?',
  short:'Öffne die Kamera, halte sie über den Code und tipp unten auf den Link.',
  words:'QR QR-Code Code scannen einscannen Link',art:'qr',cover:1,
  limit:'Scanne nur Codes, die von der Schule kommen. Will die Seite deinen Namen wissen, frag die Aufsicht.',
  steps:[['Du','Öffne auf dem iPad die App „Kamera“.'],['Du','Halte das iPad so, dass der ganze Code im Bild ist. Drück nicht auf den Auslöser.'],['Du','Unten erscheint ein Link. Tipp darauf.']],
  check:'Passt die Seite zu dem, was neben dem Code steht?',help:'Kommt kein Link? Geh etwas weiter weg und halte das iPad ruhig.',
  forSteps:[],sources:[{publisher:'Apple',title:'QR-Code mit der iPad-Kamera scannen',place:'Kamera zum Scannen verwenden',url:'https://support.apple.com/de-de/guide/ipad/ipad1be06c51/ipados',accessed:'30.12.2026'}],
  open:'Auf den Schul-iPads noch nicht nachgeprüft.',checked:false},
 {id:'info-pla',kind:'Material',area:'Digital',question:'Wofür ist PLA gut?',
  short:'PLA ist ein Kunststoff für den 3D-Drucker. Er druckt leicht und passt für fast alles, was drinnen bleibt.',
  words:'PLA Filament Kunststoff Plastik Material Rolle',art:'pla',cover:0,
  limit:'Welche Rolle in den Drucker kommt, entscheidet, wer dort angelernt ist, sonst die Aufsicht.',
  steps:[['Du','Lies das Schild auf der Rolle. Steht dort „PLA“?'],['Du','Nimm PLA für Anhänger, Figuren und Schilder, die drinnen bleiben.'],['Du','Nimm es nicht für heiße Orte. Bei etwa 57 °C wird PLA weich.']],
  check:'Bleibt dein Teil drinnen und kühl? Dann passt PLA.',help:'Liegt dein Teil oft in der Sonne? Schau bei PETG nach.',
  forSteps:[],sources:[{publisher:'Bambu Lab',title:'PLA-Anleitung',place:'Eigenschaften, Wärmeformbeständigkeit 57 °C',url:'https://wiki.bambulab.com/de/filament/pla',accessed:'30.12.2026'}],
  open:'Die Schule druckt mit PLA und PETG. Der Wert gilt für PLA von Bambu Lab, eure Rolle kann von einer anderen Firma sein.',checked:false},
 {id:'info-petg',kind:'Material',area:'Digital',question:'Wann nehme ich PETG statt PLA?',
  short:'Wenn dein Teil Stöße aushalten muss oder warm wird. Sonst reicht PLA.',
  words:'PETG Filament Kunststoff Plastik Material hitzebeständig zäh',art:'petg',cover:1,
  limit:'PETG druckt heißer und braucht andere Einstellungen. Die wählt, wer angelernt ist, sonst die Aufsicht.',
  steps:[['Du','Fällt dein Teil oft herunter? PETG hält Stöße besser aus als PLA.'],['Du','Wird es warm? PETG verträgt mehr Wärme als PLA.'],['Du','Trifft beides nicht zu? Dann nimm PLA. Das druckt leichter.']],
  check:'Kannst du sagen, warum dein Teil PETG braucht?',help:'Hängen feine Fäden am Druck? Dann ist das PETG vielleicht feucht.',
  forSteps:[],sources:[{publisher:'Bambu Lab',title:'PETG-Anleitung',place:'Schlagfestigkeit, Feuchtigkeit',url:'https://wiki.bambulab.com/de/filament/petg',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'Filament-Leitfaden mit Materialtabelle',place:'Hitzebeständigkeit, Drucktemperatur',url:'https://wiki.bambulab.com/de/general/filament-guide-material-table',accessed:'30.12.2026'}],
  open:'Die Schule druckt mit PLA und PETG. Am Schuldrucker noch nicht verglichen.',checked:false},
 {id:'info-vinyl',kind:'Material',area:'Textil',question:'Wie lege ich Bügelfolie zum Schneiden richtig hin?',
  short:'Spiegle dein Motiv. Leg die glatte, durchsichtige Seite nach unten auf die blaue Matte.',
  words:'Vinyl Vinylfolie Bügelfolie Flexfolie Folie Plotter spiegeln Schneidematte',art:'vinyl',cover:1,
  limit:'Den M1 Ultra bedient nur, wer dort angelernt ist. Sonst hol eine Lehrkraft. Vinyl kommt unter das Messer, nie unter den Laser. Dabei entsteht sehr gefährlicher Dampf. Fragen klärt die Aufsicht.',
  steps:[['Du','Spiegle dein Motiv am PC. Schrift steht dann verkehrt herum.'],['Du','Leg die Folie auf die blaue Matte. Die glatte, durchsichtige Seite liegt unten.'],['Du','Streich sie glatt. Es darf keine Blase bleiben.']],
  check:'Ist die Schrift am Bildschirm verkehrt herum? Liegt die Folie überall flach?',help:'Bleibt eine Blase? Heb die Folie an und leg sie neu auf.',
  forSteps:['vinyl-5'],sources:[{publisher:'xTool',title:'Blade Cutting on Heat Transfer Film · M1 Ultra',place:'Preparation, Mirror an object',version:'Stand 11.07.2024',url:'https://support.xtool.com/article/1569',accessed:'30.12.2026'},
   {publisher:'xTool',title:'xTool M1 Ultra Safety First',place:'Kein PVC und kein Vinyl lasern',url:'https://support.xtool.com/article/1491',accessed:'30.12.2026'}],
  open:'Mit der Folie der Schule noch nicht ausprobiert.',checked:false},
 {id:'info-waermepresse',kind:'Gerät',area:'Textil',question:'Wie kommt die Bügelfolie mit der Wärmepresse auf den Stoff?',
  short:'Folie mit der klaren Seite nach oben auflegen und pressen. Danach ziehst du die klare Folie ab.',
  words:'Wärmepresse Presse Bügelpresse Transferpresse pressen bügeln aufbügeln',art:'presse',cover:0,
  limit:'Nur, wenn du an der Presse angelernt bist. Sonst hol eine Lehrkraft. Deine Lehrkraft sagt dir, ob die Aufsicht dabei sein muss. Die Platte wird weit über 100 °C heiß, fass sie nicht an.',
  steps:[['Du','Lies auf der Packung der Folie Temperatur und Zeit. Stell beides ein und lass die Presse warm werden.'],['Du','Leg den Stoff glatt hin. Darauf kommt die Folie, die klare Seite oben. Darüber legst du Backpapier.'],['Du','Schließ die Presse. Warte genau so lange, wie es auf der Packung steht.'],['Du','Öffne die Presse. Zieh die klare Folie langsam ab, warm oder kalt, wie es die Packung sagt.']],
  check:'Liegt die Farbe überall fest auf dem Stoff? Steht keine Ecke hoch?',help:'Löst sich die Farbe mit ab? Leg die klare Folie wieder zurück und hol eine Lehrkraft.',
  forSteps:[],sources:[{publisher:'xTool',title:'Cutting and Applying Heat Transfer Vinyl',place:'Step 4: Transfer Your Design',version:'Stand 30.08.2025',url:'https://support.xtool.com/article/2454',accessed:'30.12.2026'},
   {publisher:'xTool',title:'Blade Cutting on Heat Transfer Film · M1 Ultra',place:'Apply heat pressing',version:'Stand 11.07.2024',url:'https://support.xtool.com/article/1569',accessed:'30.12.2026'}],
  open:'Welche Wärmepresse die Schule hat, ist noch nicht eingetragen. Die Anleitung von diesem Gerät fehlt deshalb, Temperatur und Zeit bleiben offen.',checked:false},
 {id:'info-acryl',kind:'Material',area:'Digital',question:'Welches Acryl kann unser Laser schneiden?',
  short:'Nur Acryl, durch das du nicht hindurchsehen kannst. Klares Acryl geht nicht.',
  words:'Acryl Acrylglas Plexiglas Plastik lasern PVC',art:'acryl',cover:0,
  limit:'Acryl fängt beim Lasern leicht Feuer. Eine eingewiesene erwachsene Person bleibt die ganze Zeit dabei. Unbekanntes Plastik kommt nie in den Laser. Die Aufsicht entscheidet.',
  steps:[['Du','Halte die Platte vor ein Buch. Kannst du die Schrift lesen? Dann geht sie nicht.'],['Du','Such den Namen vom Material auf der Packung. Steht dort „PVC“ oder gar nichts, bleibt die Platte weg.'],['Du','Zeig die Platte und die Packung einer Lehrkraft. Sie sagt Ja oder Nein.']],
  check:'Ist die Platte undurchsichtig? Steht „Acryl“ auf der Packung? Hat die Lehrkraft Ja gesagt?',help:'Du brauchst etwas Durchsichtiges? Frag, ob ein anderes Material passt.',
  forSteps:[],sources:[{publisher:'xTool',title:'What xTool M1 Ultra Can Cut, Engrave & Print',place:'Acrylic: For Opaque Only',url:'https://support.xtool.com/article/1542',accessed:'30.12.2026'},
   {publisher:'xTool',title:'xTool M1 Ultra Safety First',place:'PVC, unbekannte Stoffe, Brandgefahr bei Acryl',url:'https://support.xtool.com/article/1491',accessed:'30.12.2026'}],
  open:'An der Schule noch nicht ausprobiert. Es gilt, was xTool vorgibt.',checked:false},
 {id:'info-messschieber',kind:'Grundtechnik',area:'Digital',question:'Wie messe ich mit dem Messschieber?',
  short:'Schieb die Schenkel an dein Teil. Lies erst die ganzen Millimeter ab, dann die Zehntel.',
  words:'Messschieber Schieblehre messen Millimeter Zehntel genau Dicke',art:'messschieber',cover:1,
  limit:'Miss nur an Teilen, die still liegen und kalt sind. Ist etwas noch im Gerät, frag die Aufsicht.',
  steps:[['Du','Schieb ihn ganz zu. Steht er auf 0?'],['Du','Nimm dein Teil zwischen die Schenkel. Schieb leicht zu, drück nicht.'],['Du','Such die 0 auf dem Schieber. Links davon stehen die ganzen Millimeter. Hier sind es 24.'],['Du','Welcher Strich unten trifft genau einen Strich oben? Hier ist es der dritte nach der 0. Das sind 24,3 mm.']],
  check:'Miss noch einmal. Kommt dasselbe heraus?',help:'Hat dein Messschieber eine Anzeige? Dann lies die Zahl dort ab.',
  forSteps:['tag-12'],sources:[{publisher:'Studyflix',title:'Längenmessung als Teil der Messtechnik',place:'Wofür ein Messschieber da ist',url:'https://studyflix.de/elektrotechnik/laengenmessung-799',accessed:'30.12.2026'}],
  open:'Die frühere Quelle zum Ablesen gibt es nicht mehr. Die gelesene Seite erklärt nur, wofür das Werkzeug da ist. Lass dir das Ablesen einmal zeigen. Welche Messschieber die Schule hat, ist nicht eingetragen.',checked:false},
 {id:'info-massstab',kind:'Grundtechnik',area:'Alle',question:'Was bedeutet Maßstab 1 zu 10?',
  short:'1 cm auf dem Papier sind 10 cm in echt. Du teilst also jedes echte Maß durch 10.',
  words:'Maßstab 1:10 umrechnen',art:'massstab',cover:0,
  limit:'Schreib den Maßstab immer auf den Plan. Vor dem Sägen schaut die Aufsicht auf deine Maße.',
  steps:[['Du','Merk dir: 1 cm auf dem Papier sind 10 cm in echt.'],['Du','Miss das echte Teil. Der Tisch hier ist 120 cm breit.'],['Du','Teile durch 10. Zeichne den Tisch 12 cm breit.']],
  check:'Rechne zurück: 12 mal 10. Kommt wieder 120 heraus?',help:'Passt es nicht auf das Blatt? Nimm 1 zu 20 und teile durch 20.',
  forSteps:[],sources:[{publisher:'Studyflix',title:'Maßstab berechnen',place:'Verkleinerung und Umrechnen',url:'https://studyflix.de/mathematik-schueler/masstab-berechnen-3500',accessed:'30.12.2026'}],open:'Der Tisch ist ein ausgedachtes Beispiel. Eine Lehrkraft prüft den Eintrag noch.',checked:false},
 {id:'info-knopf',kind:'Grundtechnik',area:'Textil',question:'Wie nähe ich einen Knopf an?',
  short:'Leg beim Nähen ein Streichholz zwischen Knopf und Faden. So bleibt Platz für den Stoff.',
  words:'Knopf Knöpfe annähen Hemd Jacke Streichholz',art:'knopf',cover:1,
  limit:'Nadel und Schere nur mit Aufsicht. Steck die Nadel ins Nadelkissen, wenn du sie weglegst.',
  steps:[['Du','Nimm den Faden doppelt und mach einen Knoten ans Ende.'],['Du','Leg ein Streichholz auf den Knopf. Näh mehrmals darüber, durch ein Loch hoch und durch das andere wieder runter.'],['Du','Zieh das Streichholz heraus. Stich von unten nur durch den Stoff. Wickle den Faden unter dem Knopf ein paar Mal herum.'],['Du','Stich nach unten durch. Mach einen Knoten und schneide den Rest ab.']],
  check:'Bleibt der Knopf fest, wenn du leicht ziehst? Passt Stoff darunter?',help:'Wackelt der Knopf? Näh noch zweimal durch die Löcher.',
  forSteps:[],sources:[{publisher:'Utopia',title:'Knopf annähen',place:'Streichholz und Umwickeln',url:'https://utopia.de/ratgeber/knopf-annaehen-eine-anleitung_57896/',accessed:'30.12.2026'}],
  open:'Die Textilwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-sperrholz',kind:'Material',area:'Holz',question:'Woran erkenne ich Sperrholz?',
  short:'Schau auf die Kante. Sperrholz besteht aus mehreren dünnen Schichten.',
  words:'Sperrholz Holzplatte Schichten Brett Birke Pappel',art:'sperrholz',cover:0,
  limit:'Kanten können splittern, streich nicht mit dem Finger darüber. Sägen nur mit Aufsicht.',
  steps:[['Du','Schau auf die Kante. Siehst du mehrere Schichten?'],['Du','Die Fasern laufen in jeder Schicht anders herum. Deshalb verzieht sich die Platte weniger.'],['Du','Miss, wie dick die Platte ist. Schreib es in deinen Plan.']],
  check:'Kannst du an der Kante die Schichten zählen?',help:'Siehst du nur eine Schicht? Dann ist es ein Brett aus einem Stück.',
  forSteps:[],sources:[{publisher:'BauNetz Wissen',title:'Sperrholz',place:'Kreuzweise verleimte Lagen',url:'https://www.baunetzwissen.de/glossar/s/sperrholz-6988887',accessed:'30.12.2026'}],open:'Die Holzwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-leim',kind:'Grundtechnik',area:'Holz',question:'Wie leime ich zwei Holzteile zusammen?',
  short:'Leim dünn auf ein Teil streichen, zusammenpressen und warten.',
  words:'Leim leimen Holzleim verleimen kleben Kleber Zwinge',art:'leim',cover:2,
  limit:'Die Zwingen ziehst du mit der Aufsicht an, sie können Finger klemmen. Leim gehört nicht in die Augen.',
  steps:[['Du','Wisch den Staub ab. Das Holz muss trocken sein.'],['Du','Streich eine dünne Schicht Leim auf ein Teil. Das andere bleibt ohne.'],['Du','Leg die Teile zusammen und drück sie mit Zwingen fest.'],['Du','Wisch Leim, der herausquillt, gleich mit einem Tuch weg.']],
  check:'Sitzen die Kanten genau übereinander? Ist kein Leim mehr außen zu sehen?',help:'Rutschen die Teile? Mach die Zwinge etwas auf, schieb zurecht und zieh wieder an. Wie lange du wartest, steht auf der Leimflasche.',
  forSteps:[],sources:[{publisher:'toom',title:'Holz richtig verleimen in 6 Schritten',place:'Leim auftragen, fixieren, Reste entfernen',url:'https://toom.de/selbermachen/werkstatt-maschinen/heimwerkerpraxis/holzarbeiten/holz-verleimen/',accessed:'30.12.2026'}],
  open:'Welchen Leim die Schule benutzt, ist noch nicht eingetragen.',checked:false},
 {id:'info-schraube',kind:'Grundtechnik',area:'Holz',question:'Wie schraube ich, ohne dass das Holz reißt?',
  short:'Bohr zuerst ein dünnes Loch. Dann dreh die Schraube hinein.',
  words:'Schraube Schrauben schrauben vorbohren Bohrer bohren Schraubendreher Schraubenzieher reißt',art:'schraube',cover:1,
  limit:'Bohren nur mit Aufsicht. Spann das Holz fest und binde lange Haare zusammen.',
  steps:[['Du','Zeichne mit Bleistift ein Kreuz, wo die Schraube hin soll.'],['Du','Bohr dort ein Loch vor. Der Bohrer ist dünner als die Schraube.'],['Du','Setz die Schraube gerade auf und dreh sie hinein.'],['Du','Hör auf, wenn der Kopf glatt im Holz sitzt.']],
  check:'Fahr mit einem Lineal darüber. Bleibt es am Kopf nicht hängen? Ist kein Riss zu sehen?',help:'Geht die Schraube sehr schwer? Dreh sie heraus und frag die Aufsicht, ob das Loch größer sein muss.',
  forSteps:[],sources:[{publisher:'Bosch DIY',title:'Aufbewahrungsboxen selber bauen',place:'Vorbohren gegen Splittern',url:'https://www.bosch-diy.com/de/de/all-about-diy/aufbewahrungsboxen',accessed:'30.12.2026'}],
  open:'Welcher Bohrer zu den Schrauben der Schule passt, fehlt noch.',checked:false},
 {id:'info-schleifen',kind:'Grundtechnik',area:'Holz',question:'Wie schleife ich Holz glatt?',
  short:'Leg das Schleifpapier um einen Klotz und schleif in die Richtung der Fasern.',
  words:'Schleifen schleife geschliffen Schleifpapier Sandpapier Schmirgelpapier Körnung glatt rau',art:'schleifen',cover:1,
  limit:'Schleifstaub nicht einatmen. Die Aufsicht sagt dir, ob du Maske und Schutzbrille brauchst.',
  steps:[['Du','Leg das Schleifpapier um einen Klotz. So drückst du gleichmäßig.'],['Du','Schleif immer in die Richtung der Fasern, nie quer.'],['Du','Fang mit 80 an. Nimm danach 120 und zum Schluss 180. Je größer die Zahl, desto feiner.']],
  check:'Fühlt sich die Fläche überall gleich glatt an? Siehst du keine Kratzer quer zu den Fasern?',help:'Siehst du noch Kratzer? Geh eine Körnung zurück und schleif dort noch einmal.',
  forSteps:[],sources:[{publisher:'toom',title:'Holz schleifen',place:'Schleifklotz, Faserrichtung, Schleifstaub',url:'https://toom.de/selbermachen/werkstatt-maschinen/heimwerkerpraxis/holzarbeiten/holz-schleifen/',accessed:'30.12.2026'},
   {publisher:'Bosch DIY',title:'Der Schleif-Guide',place:'Körnung 80, 120, 180',url:'https://www.bosch-diy.com/de/de/all-about-diy/enzyklopaedie/abschleifen-guide',accessed:'30.12.2026'}],
  open:'Die Holzwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-widerstand',kind:'Material',area:'Elektro',question:'Warum braucht die LED einen Widerstand?',
  short:'Er bremst den Strom. Ohne ihn fließt zu viel, und die LED geht kaputt.',
  words:'Widerstand Vorwiderstand Ohm',art:'widerstand',cover:1,
  limit:'Nur mit Batterien bauen, nie mit der Steckdose. Zeig der Aufsicht den Aufbau, bevor du die Batterie anschließt.',
  steps:[['Du','Such das lange Bein der LED. Das gehört zum Plus.'],['Du','Setz den Widerstand in dieselbe Reihe wie die LED. Der Strom muss durch beide.'],['Du','Schließ nie eine LED direkt an die Batterie an.']],
  check:'Fahr den Weg vom Plus der Batterie mit dem Finger nach. Kommst du am Widerstand vorbei, bevor du wieder am Minus bist?',help:'Leuchtet die LED nicht? Nimm die Batterie ab und dreh die LED um.',
  forSteps:[],sources:[{publisher:'Studyflix',title:'LED Vorwiderstand berechnen',place:'Warum die LED einen Vorwiderstand braucht',url:'https://studyflix.de/elektrotechnik/led-vorwiderstand-berechnen-5552',accessed:'30.12.2026'},
   {publisher:'Elektronik-Kompendium',title:'Kennzeichnung von Leuchtdioden (LEDs)',place:'Kürzerer Anschluss gehört zu Minus',url:'https://www.elektronik-kompendium.de/sites/bau/2609041.htm',accessed:'30.12.2026'}],open:'Welcher Wert zu euren LEDs und Batterien passt, sagt die Aufsicht.',checked:false},
 {id:'info-stativ',kind:'Gerät',area:'Medien',question:'Wie stelle ich das iPad fest aufs Stativ?',
  short:'Erst steht das Stativ fest, dann kommt das iPad in die Halterung.',
  words:'Stativ Kamerastativ iPad-Stativ Halterung Dreibein wackelt',art:'stativ',cover:0,
  limit:'Halt das iPad fest, bis die Halterung zu ist. Bist du noch nicht angelernt, hol eine Lehrkraft oder die Aufsicht dazu.',
  steps:[['Du','Klapp die Beine ganz auseinander.'],['Du','Zieh zuerst die dicken Teile der Beine aus. Die dünnen nimmst du nur, wenn es höher sein muss.'],['Du','Schließ an jedem Bein alle Klemmen.'],['Du','Setz das iPad in die Halterung. Mach sie fest zu und lass erst dann los.']],
  check:'Tipp leicht an ein Bein. Bleibt alles stehen? Sitzt das iPad fest?',help:'Wackelt es? Schieb die dünnen Teile wieder ein und prüf noch einmal alle Klemmen.',
  forSteps:['greenscreen-1'],sources:[{publisher:'Manfrotto',title:'Anleitung 290-Stativ',place:'Beine aufklappen, Hebel lösen und schließen',url:'https://cdn.manfrotto.com/media/downloadable/manual/MK290LTA3-BH-MK290LTA3-3W.pdf',accessed:'30.12.2026'}],open:'Die Schule hat ein einfaches Stativ für das iPad. Die Quelle beschreibt ein Kamerastativ von Manfrotto. Die Halterung und dass die dicken Teile zuerst kommen, stehen dort nicht. Am Stativ der Schule noch nicht nachgeprüft.',checked:false},
 {id:'info-notfall',kind:'Fehler',area:'Alle',question:'Was mache ich, wenn sich jemand verletzt?',
  short:'Ruf laut nach der Aufsicht. Ist kein Erwachsener da, ruf die 112 an.',
  words:'Notfall Notruf 112 verletzt Verletzung Unfall Blut verbrannt Feuer brennt Hilfe Erste Hilfe',art:'notfall',cover:2,
  limit:'Bring dich nicht selbst in Gefahr. Sobald die Aufsicht da ist, sagt sie, was zu tun ist.',
  steps:[['Du','Ruf laut „Hilfe“ und hol die Aufsicht.'],['Du','Läuft ein Gerät noch? Bleib weg davon und fass nichts an.'],['Du','Ist kein Erwachsener da? Ruf die 112 an. Das kostet nichts.'],['Du','Sag, wo du bist, was passiert ist und wie viele verletzt sind. Leg erst auf, wenn keine Fragen mehr kommen.']],
  check:'Weiß ein Erwachsener Bescheid? Bleibt jemand bei dem verletzten Kind?',help:'Du weißt die Adresse nicht? Sag den Namen der Schule und die Stadt.',
  forSteps:[],sources:[{publisher:'Landesfeuerwehrverband Sachsen',title:'BSM 1 · Der richtige Notruf',place:'Die 5 W-Fragen',url:'https://lfv-sachsen.de/wp-content/uploads/BSM-1-Der-richtige-Notruf.pdf',accessed:'30.12.2026'}],
  open:'Der Notfallplan der Schule geht vor. Wo Telefon und Verbandskasten sind, muss die Schule noch eintragen.',checked:false},
 {id:'info-sicherheit',kind:'Grundtechnik',area:'Alle',question:'Was prüfe ich, bevor ich ein Gerät benutze?',
  short:'Bin ich angelernt, ist nichts Loses an mir, ist der Platz frei und weiß ich, wo Stopp ist?',
  words:'Sicherheit sicher Regeln Schutz Schutzbrille Gefahr gefährlich Werkstattregeln',art:'sicherheit',cover:3,
  limit:'Fehlt ein Haken, fängst du nicht an. Hol eine Lehrkraft oder die Aufsicht.',
  steps:[['Du','Bist du an diesem Gerät angelernt? Sonst hol eine Lehrkraft.'],['Du','Binde lange Haare zusammen. Leg Schal, Kordeln und Schmuck ab.'],['Du','Räum den Platz frei. Es liegt nur da, was du brauchst.'],['Du','Zeig auf die Taste oder den Schalter, mit dem du das Gerät anhältst.']],
  check:'Kannst du alle vier Fragen mit Ja beantworten?',help:'Weißt du nicht, wie das Gerät anhält? Dann lass es aus und frag.',
  forSteps:[],sources:[{publisher:'Landesunfallkasse Hamburg',title:'Einsatz von Maschinen und Geräten im Unterricht',place:'Einweisung, Haare, Schals und Schmuck',excerpt:true,url:'https://li.hamburg.de/resource/blob/655490/d1ba8627cefff686d5488652b45b1729/pdf-einsatz-maschinen-geraete-unterricht-data.pdf',accessed:'30.12.2026'}],open:'Die Quelle kommt aus Hamburg, für Sachsen muss die Schule sie abgleichen. Die Regeln der Schule für jedes Gerät gehen vor.',checked:false},
 {id:'info-druck-loest-sich',kind:'Fehler',area:'Digital',question:'Warum löst sich mein Druck von der Platte?',
  short:'Meistens ist die Druckplatte nicht sauber. Oder im Programm ist eine andere Platte eingestellt als im Drucker liegt.',
  words:'Druck Druckplatte Platte Haftung haftet klebt hält ab löst Ecke hebt hoch verbogen schief rutscht erste Schicht Brim',art:'loest',cover:0,
  sign:'Eine Ecke hebt sich hoch, oder das Teil rutscht beim Drucken weg. Sag gleich der Aufsicht Bescheid.',
  limit:'Greif nie in den laufenden Drucker. Stoppt ihn zusammen mit der Aufsicht und wartet, bis die Platte kalt ist.',
  steps:[['Du','Schau schräg auf die kalte Platte. Siehst du Fingerabdrücke oder Reste?'],['Du','Wasch die Platte mit warmem Wasser und Spülmittel. Trockne sie ab. Fass sie danach nur am Rand an.'],['Du','Schau in Bambu Studio nach der Druckplatte. Steht dort dieselbe, die im Drucker liegt?'],['Du','Druckt noch einmal. Schau bei der ersten Schicht genau hin.']],
  check:'Liegt die erste Schicht überall flach auf der Platte?',help:'Löst es sich wieder? Dann hilft ein dünner Rand um das Teil. Er heißt „Brim“. Stellt ihn zusammen mit der Aufsicht ein.',
  forSteps:['tag-10'],sources:[{publisher:'Bambu Lab',title:'Erste Schicht haftet nicht: Ursachen und Lösungen',place:'Plattentyp, Platte waschen',url:'https://wiki.bambulab.com/de/knowledge-sharing/first-layer-not-sticking',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'Häufige Probleme mit der Druckqualität und deren Lösungen',place:'Modellverzug, Ablösung oder Kollaps',url:'https://wiki.bambulab.com/de/knowledge-sharing/common-print-quality-problem',accessed:'30.12.2026'}],
  open:'Am Schuldrucker noch nicht ausprobiert.',checked:false},
 {id:'info-faeden-am-druck',kind:'Fehler',area:'Digital',question:'Warum hängen feine Fäden an meinem Druck?',
  short:'Meistens ist der Kunststoff feucht. Er zieht Wasser aus der Luft, wenn die Rolle lange offen liegt.',
  words:'Fäden Druck Härchen Haare Spinnweben Spinnennetz Stringing feucht trocknen Filament',art:'faeden',cover:0,
  sign:'Zwischen zwei Stellen hängen dünne Haare wie bei einem Spinnennetz.',
  limit:'Zupf Fäden erst ab, wenn der Druck kalt ist und neben dem Drucker liegt. Das Trocknen stellt ihr zusammen mit der Aufsicht ein.',
  steps:[['Du','Frag nach, wie lange die Rolle schon offen liegt. Offene Rollen werden feucht.'],['Du','Trocknet die Rolle. Am H2D geht das im AMS 2 Pro.'],['Du','Druckst du mehrere Teile? Schieb sie in Bambu Studio näher zusammen.'],['Du','Pack die Rolle nach dem Drucken wieder dicht ein.']],
  check:'Druck dasselbe Teil noch einmal. Sind es weniger Fäden?',help:'Bleiben viele Fäden? Dann ist vielleicht die Düse zu heiß eingestellt. Schaut zusammen mit der Aufsicht nach.',
  forSteps:['tag-10','tag-11'],sources:[{publisher:'Bambu Lab',title:'Häufige Probleme mit der Druckqualität und deren Lösungen',place:'Fädenziehen und Nachlaufen',url:'https://wiki.bambulab.com/de/knowledge-sharing/common-print-quality-problem',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'Empfehlungen zur Filamenttrocknung',place:'Übersicht, Trocknen mit AMS 2 Pro',url:'https://wiki.bambulab.com/de/filament-acc/filament/dry-filament',accessed:'30.12.2026'}],
  open:'Am Schuldrucker noch nicht ausprobiert.',checked:false},
 {id:'info-led-dunkel',kind:'Fehler',area:'Elektro',question:'Warum leuchtet meine LED nicht?',
  short:'Oft steckt die LED falsch herum, oder der Strom kommt an einer Stelle nicht weiter.',
  words:'LED Licht Lampe leuchtet dunkel aus geht nicht an kaputt Batterie leer Polung falsch herum Stromkreis',art:'leddunkel',cover:0,
  sign:'Alles ist angeschlossen, aber die LED bleibt dunkel.',
  limit:'Nur mit Batterien, nie mit der Steckdose. Wird etwas warm, nimm sofort die Batterie ab und ruf die Aufsicht.',
  steps:[['Du','Nimm die Batterie ab. Schau auf die Beine der LED. Das lange Bein gehört zum Plus. Dreh sie um, wenn es falsch ist.'],['Du','Fahr den Weg mit dem Finger nach, vom Plus bis zurück zum Minus. Ist irgendwo eine Lücke?'],['Du','Drück jeden Stecker fest. Schließ die Batterie wieder an.'],['Du','Bleibt es dunkel? Nimm eine andere Batterie, danach eine andere LED.']],
  check:'Leuchtet die LED jetzt? Weißt du, was der Fehler war?',help:'Immer noch dunkel? Zeig der Aufsicht den Aufbau. Lass den Widerstand immer drin.',
  forSteps:['light-3','light-4'],sources:[{publisher:'Elektronik-Kompendium',title:'Kennzeichnung von Leuchtdioden (LEDs)',place:'Kürzerer Anschluss gehört zu Minus',url:'https://www.elektronik-kompendium.de/sites/bau/2609041.htm',accessed:'30.12.2026'}],
  open:'Die Quelle nennt die Polung. Die Reihenfolge beim Suchen prüft die Elektrowerkstatt noch.',checked:false},
 {id:'info-faden-reisst',kind:'Fehler',area:'Textil',question:'Warum reißt mein Faden oder verheddert sich?',
  short:'Meistens ist der Faden zu lang oder er hat sich beim Nähen eingedreht.',
  words:'Faden reißt gerissen verheddert verknotet Knäuel Schlingen Garn verdreht Naht Handnähen',art:'fadenreisst',cover:0,
  sign:'Der Faden macht Schlingen, ist ein Knäuel geworden oder mitten beim Nähen gerissen.',
  limit:'Nadel und Schere nur mit Aufsicht. Eine abgebrochene Nadel gibst du sofort ab.',
  steps:[['Du','Miss den Faden von der Hand bis zum Ellenbogen. Ist er länger? Schneid ihn kürzer.'],['Du','Halt den Faden oben fest. Streich ihn mit den Fingern zehnmal nach unten glatt.'],['Du','Zieh den Faden langsam durch den Stoff. Reiß nicht daran.'],['Du','Ist er gerissen? Vernäh das kurze Ende innen. Fang daneben mit einem neuen Faden an.']],
  check:'Gleitet der Faden durch den Stoff, ohne Schlingen zu machen?',help:'Zieh nicht am Knoten, er wird nur fester. Lockere ihn mit der Nadelspitze. Geht er nicht auf, schneid ihn heraus und vernäh beide Enden.',
  forSteps:['bag-10','bag-11','bag-12'],sources:[{publisher:'Pumora',title:'Hilfe, mein Faden verknotet sich ständig!',place:'Fadenlänge, Ausstreichen, langsam ziehen',url:'https://pumora.de/hilfe-mein-faden-verknotet-sich-staendig/',accessed:'30.12.2026'}],
  open:'Die Textilwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-aufnahme-leise',kind:'Fehler',area:'Audio',question:'Warum rauscht meine Aufnahme oder ist zu leise?',
  short:'Meistens bist du zu weit weg vom Mikrofon. Dann hört man den Raum lauter als dich.',
  words:'Aufnahme rauscht Rauschen leise zu leise Mikrofon Mikro Ton hört man nicht brummt Pegel',art:'leise',cover:0,
  sign:'Du hörst Rauschen oder dich kaum. Im Programm ist die Welle fast nur ein Strich.',
  limit:'Stell den Kopfhörer erst leise und dann lauter. Nimm nur Stimmen auf, die einverstanden sind, und frag vorher die Aufsicht.',
  steps:[['Du','Geh näher an das Mikrofon heran.'],['Du','Hör in den Raum. Mach Fenster und Tür zu. Schalte aus, was brummt.'],['Du','Nimm einen Satz zur Probe auf. Ist die Welle höher?'],['Du','Noch zu flach? Zieh im Programm den Regler mit dem Mikrofon etwas höher.']],
  check:'Verstehst du beim Abhören jedes Wort?',help:'Stößt die Welle oben und unten an den Rand? Dann ist es zu laut. Geh ein Stück zurück.',
  forSteps:['audio-3','audio-4'],sources:[{publisher:'Audacity',title:'Recording your voice with a microphone',place:'Probeaufnahme, Pegel',url:'https://support.audacityteam.org/basics/recording-your-voice-and-microphone',accessed:'30.12.2026'},
   {publisher:'Audacity',title:'Setting recording and playback levels',place:'Regler mit dem Mikrofon-Symbol',url:'https://support.audacityteam.org/basics/recording-your-voice-and-microphone/setting-recording-levels-and-playback-levels',accessed:'30.12.2026'}],
  open:'Die Seiten nennen Probeaufnahme und Regler. Dass du näher heran sollst, stand nur in einem Suchauszug. Am Schul-PC noch nicht nachgeprüft.',checked:false},
 {id:'info-saege-klemmt',kind:'Fehler',area:'Holz',question:'Warum klemmt meine Säge?',
  short:'Meistens drückst du zu fest, die Säge steht schief oder das Holz wackelt.',
  words:'Säge klemmt steckt fest sägen Handsäge Holz splittert Splitter ausgefranst schief',art:'saegeklemmt',cover:0,
  sign:'Die Säge bleibt im Holz stecken. Oder am Rand splittert das Holz ab.',
  limit:'Sägen nur mit Aufsicht. Die Hand, die das Holz hält, bleibt weg vom Sägeblatt.',
  steps:[['Du','Hör auf zu drücken. Zieh die Säge langsam und gerade zurück.'],['Du','Wackelt das Holz? Spann es fest ein.'],['Du','Säg langsam und gleichmäßig. Drück am Anfang nur wenig.'],['Du','Splittert es? Kleb Klebeband auf die Linie und säg mitten hindurch.']],
  check:'Läuft die Säge leicht hin und her? Bleibt der Schnitt auf der Linie?',help:'Geht es trotzdem schwer? Dann ist das Sägeblatt vielleicht stumpf. Zeig es der Aufsicht.',
  forSteps:[],sources:[{publisher:'toom',title:'Richtig Holz sägen',place:'Handsäge: Wie sägt man richtig? Klebeband bei der Stichsäge',url:'https://toom.de/selbermachen/werkstatt-maschinen/heimwerkerpraxis/holzarbeiten/richtig-saegen/',accessed:'30.12.2026'}],
  open:'Den Trick mit dem Klebeband nennt die Quelle für die Stichsäge. Für die Handsäge prüft ihn die Holzwerkstatt noch.',checked:false},
 {id:'info-slicen',kind:'Programm',area:'Digital',question:'Was macht Bambu Studio mit meiner Datei?',
  short:'Es teilt dein Modell in dünne Schichten. Das heißt Slicen. Der Drucker legt die Schichten danach übereinander.',
  words:'slicen Slicer Bambu Studio Schichten Druckvorschau Schichthöhe Druck vorbereiten',art:'slicen',cover:2,
  limit:'Du bereitest nur vor. Den Druck startest du zusammen mit der Aufsicht.',
  steps:[['Du','Klick oben auf das Symbol „Hinzufügen“ und such deine Datei aus.'],['Du','Wähl den Drucker, das Filament und die Schichthöhe. Meistens passt 0,20 mm.'],['Du','Klick oben rechts auf „Platte slicen“. Jetzt siehst du die Schichten.'],['Du','Zieh rechts den Griff nach unten und nach oben. So schaust du in dein Teil hinein.']],
  check:'Besteht dein Teil jetzt aus Linien? Siehst du, wie lange der Druck dauert?',help:'Ist dein Teil viel zu groß oder zu klein? Prüf die Maße in Tinkercad und speichere neu.',
  forSteps:['tag-6','tag-8'],sources:[{publisher:'Bambu Lab',title:'Bambu Studio Schnellstartanleitung',place:'Modell hinzufügen, Voreinstellungen, Druckplatte slicen',url:'https://wiki.bambulab.com/de/software/bambu-studio/studio-quick-start',accessed:'30.12.2026'}],
  open:'Bambu Lab schreibt einmal „Slice“ und einmal „Platte slicen“. Am Schul-PC noch nicht nachgeprüft.',checked:false},
 {id:'info-stuetzen',kind:'Programm',area:'Digital',question:'Wann braucht mein Modell Stützen?',
  short:'Wenn ein Teil in der Luft hängt. Der Drucker kann nicht in die Luft drucken.',
  words:'Stützen Stütze Stützstruktur Support Überhang Druck hängt durch in der Luft durchhängen',art:'stuetzen',cover:2,
  limit:'Schau zuerst nur am PC nach. Stützen am fertigen Druck brichst du zusammen mit der Aufsicht ab. Die Reste sind spitz.',
  steps:[['Du','Schau dein Modell von der Seite an. Ragt etwas weit heraus und darunter ist nichts?'],['Du','Dreh das Modell. Oft liegt der breite Teil dann unten, und du brauchst keine Stützen.'],['Du','Geht das nicht? Schalte in Bambu Studio die Stützen ein. Nach dem Druck kommen sie weg.']],
  check:'Steht in der Vorschau unter jedem Teil etwas, das es hält?',help:'Bist du unsicher? Zeig der Aufsicht die Stelle in der Vorschau.',
  forSteps:['tag-8'],sources:[{publisher:'Bambu Lab',title:'Stützen',place:'Warum Stützen',url:'https://wiki.bambulab.com/de/software/bambu-studio/support',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'Häufige Probleme mit der Druckqualität und deren Lösungen',place:'Schlechte Überhangqualität',url:'https://wiki.bambulab.com/de/knowledge-sharing/common-print-quality-problem',accessed:'30.12.2026'}],
  open:'Ab welcher Schräge es Stützen braucht, ist am Schuldrucker noch nicht ausprobiert.',checked:false},
 {id:'info-duese',kind:'Gerät',area:'Digital',question:'Was macht die Düse am 3D-Drucker?',
  short:'Sie macht den Kunststoff flüssig und legt ihn als dünne Linie ab.',
  words:'Düse Hotend heiß verstopft Druckkopf',art:'duese',cover:1,
  limit:'Die Düse wird über 200 °C heiß. Fass sie nicht an. An der Düse arbeitet nur, wer angelernt ist. Sonst hol eine Lehrkraft oder die Aufsicht.',
  steps:[['Du','Oben kommt der feste Faden hinein. In der heißen Düse wird er weich.'],['Du','Unten kommt eine dünne Linie heraus. Viele Linien ergeben eine Schicht.'],['Du','Kommt nichts mehr heraus? Dann ist die Düse vielleicht verstopft. Ruf die Aufsicht.']],
  check:'Kannst du am Drucker die Düse zeigen, ohne sie zu berühren?',help:'Du findest sie nicht? Sie sitzt ganz unten am Druckkopf, dort, wo der Kunststoff herauskommt.',
  forSteps:['tag-10'],sources:[{publisher:'Bambu Lab',title:'Häufige Probleme mit der Druckqualität und deren Lösungen',place:'Düsenverstopfung, 220 °C für PLA',url:'https://wiki.bambulab.com/de/knowledge-sharing/common-print-quality-problem',accessed:'30.12.2026'},
   {publisher:'Bambu Lab',title:'A1/A1 mini Düsen-/Hotend-Entstopfungsverfahren',place:'Ursachen für eine Verstopfung',url:'https://wiki.bambulab.com/de/a1-mini/troubleshooting/nozzle-clog',accessed:'30.12.2026'}],
  open:'Am Schuldrucker noch nicht nachgeprüft.',checked:false},
 {id:'info-svg',kind:'Programm',area:'Digital',question:'Wie speichere ich aus Inkscape für den xTool?',
  short:'Mach Schrift zuerst zu einem Pfad. Speichere dann als „Normales SVG“.',
  words:'SVG Inkscape Vektor Pfad speichern Datei xTool Zeichnung',art:'svg',cover:1,
  limit:'Du speicherst nur. Den xTool startest du zusammen mit der Aufsicht.',
  steps:[['Du','Hast du Schrift? Klick sie an. Geh auf „Pfad“ und dann auf „Objekt in Pfad umwandeln“.'],['Du','Geh auf „Datei“ und „Speichern unter“. Wähl unten „Normales SVG“.'],['Du','Öffne die Datei in xTool Studio. Vergleich die Breite mit der in Inkscape.']],
  check:'Sieht das Motiv in beiden Programmen gleich aus? Ist es gleich breit?',help:'Fehlt die Schrift? Dann war sie noch kein Pfad. Geh in Inkscape zurück zu Schritt 1.',
  forSteps:['vinyl-5','woodsign-5'],sources:[{publisher:'xTool',title:'How to Pre-Edit Texts for a Better Engraving Effect',place:'Object to Path, SVG',url:'https://support.xtool.com/article/978',accessed:'30.12.2026'},
   {publisher:'xTool',title:'Converting a DXF file to SVG in Inkscape',place:'Plain SVG',url:'https://support.xtool.com/article/645',accessed:'30.12.2026'},
   {publisher:'Inkscape',title:'Deutsche Übersetzung, Version 1.4',place:'Namen der Menüpunkte',url:'https://gitlab.com/inkscape/inkscape/-/blob/INKSCAPE_1_4/po/de.po',accessed:'30.12.2026'}],
  open:'xTool beschreibt den Weg noch für das ältere Programm Creative Space. In xTool Studio am Schul-PC nicht nachgeprüft.',checked:false},
 {id:'info-klinge',kind:'Gerät',area:'Digital',question:'Nehme ich am xTool die Klinge oder den Laser?',
  short:'Dünnes und Weiches schneidet die Klinge, zum Beispiel Papier und Folie. Für Holz nimmst du den Laser.',
  words:'Klinge Messer Laser xTool schneiden Papier Folie Karton Plotter Schneideplotter Schneidematte',art:'klinge',cover:0,
  limit:'Am xTool arbeitet nur, wer angelernt ist, zusammen mit der Aufsicht. Sonst hol eine Lehrkraft.',
  steps:[['Du','Papier, Aufkleberfolie, Bügelfolie und Filz schneidet die Klinge.'],['Du','Sperrholz und Karton gehen mit dem Laser.'],['Du','Folie aus PVC kommt nie unter den Laser. Steht nichts auf der Packung, frag nach.'],['Du','Schneidest du mit der Klinge? Dann gehört die Schneidematte darunter.']],
  check:'Weißt du genau, aus welchem Material dein Stück ist?',help:'Passt es in keine Zeile? Schaut zusammen in die Materialliste von xTool.',
  forSteps:['vinyl-5','woodsign-5'],sources:[{publisher:'xTool',title:'What xTool M1 Ultra Can Cut, Engrave & Print',place:'Materialliste',url:'https://support.xtool.com/article/1542',accessed:'30.12.2026'},
   {publisher:'xTool',title:'(xTool Studio) Process Materials with the Fine-point Blade',place:'Schneidematte auflegen',url:'https://support.xtool.com/article/3128',accessed:'30.12.2026'},
   {publisher:'xTool',title:'Difference Between Laser Cut & Blade Cut',place:'Papier und Holz',url:'https://support.xtool.com/article/543',accessed:'30.12.2026'}],
  open:'In der Liste von xTool ist Papier auch mit dem Laser erlaubt, auf einer älteren Seite warnt xTool davor. Deshalb steht hier die Klinge.',checked:false},
 {id:'info-gravieren',kind:'Gerät',area:'Digital',question:'Was ist der Unterschied zwischen Gravieren und Schneiden?',
  short:'Beim Gravieren brennt der Laser nur die Oberfläche an. Beim Schneiden geht er ganz durch.',
  words:'gravieren Gravur Laser lasern schneiden einbrennen xTool',art:'gravieren',cover:2,
  limit:'Am Laser arbeitet nur, wer angelernt ist, zusammen mit der Aufsicht. Sonst hol eine Lehrkraft. Der Deckel bleibt beim Lasern zu.',
  steps:[['Du','Gravieren: Schrift und Bilder werden dunkel. Das Holz bleibt ganz.'],['Du','Schneiden: Der Laser trennt das Teil aus der Platte.'],['Du','Überleg vorher für jede Linie, ob sie graviert oder geschnitten wird.']],
  check:'Kannst du in deinem Entwurf jede Linie zeigen, die geschnitten wird?',help:'Bist du unsicher? Fahr mit dem Finger um das Teil. Was du am Ende in der Hand hältst, hat außen den Schnitt.',
  forSteps:['woodsign-5'],sources:[{publisher:'xTool',title:'What xTool M1 Ultra Can Cut, Engrave & Print',place:'Spalten Laser Engraving und Laser Cutting',url:'https://support.xtool.com/article/1542',accessed:'30.12.2026'},
   {publisher:'xTool',title:'xTool M1 Ultra Safety First',place:'Deckel geschlossen, nie allein lassen',url:'https://support.xtool.com/article/1491',accessed:'30.12.2026'}],
  open:'Am Schulgerät noch nicht ausprobiert.',checked:false},
 {id:'info-audacity-anfang',kind:'Programm',area:'Audio',question:'Wie schneide ich in Audacity den Anfang weg?',
  short:'Markier den Anfang mit der Maus und drück die Taste „Entf“.',
  words:'Audacity schneiden wegschneiden kürzen löschen Anfang Tonspur Aufnahme schneiden',art:'audacity',cover:1,
  limit:'Schneid nur in einer Kopie. So bleibt deine erste Aufnahme heil. Findest du sie nicht, frag die Aufsicht.',
  steps:[['Du','Hör dir den Anfang an. Schau, wo die Welle losgeht.'],['Du','Zieh mit gedrückter Maustaste vom Anfang bis zu dieser Stelle.'],['Du','Drück auf der Tastatur „Entf“. Das markierte Stück ist weg.'],['Du','Hör noch einmal. Passt es, geh auf „Datei“ und „Audio exportieren“.']],
  check:'Beginnt die Aufnahme gleich mit deinem Ton?',help:'Zu viel weg? Drück „Strg“ und „Z“. Dann ist das Stück wieder da.',
  forSteps:['audio-4'],sources:[{publisher:'Audacity',title:'Deutsche Übersetzung, Version 3.7',place:'Auswahlwerkzeug, Löschen, Rückgängig, Audio exportieren',url:'https://github.com/audacity/audacity/blob/Audacity-3.7.0/locale/de.po',accessed:'30.12.2026'}],
  open:'Belegt sind die deutschen Namen der Befehle. Der ganze Ablauf ist am Schul-PC noch nicht nachgeprüft.',checked:false},
 {id:'info-kamera',kind:'Gerät',area:'Medien',question:'Wie wird mein Bild mit dem iPad scharf und ruhig?',
  short:'Tipp auf die Stelle, die scharf sein soll. Lehn das iPad irgendwo an.',
  words:'Kamera scharf unscharf verwackelt wackelt filmen fotografieren Foto dunkel hell Fokus iPad',art:'kamera',cover:0,
  limit:'Film nur Menschen, die einverstanden sind. Bist du am iPad noch nicht angelernt, hol eine Lehrkraft oder die Aufsicht.',
  steps:[['Du','Tipp im Bild auf die Stelle, die scharf sein soll. Ein gelber Rahmen erscheint.'],['Du','Stell das iPad auf ein Stativ oder lehn es an einen Stapel Bücher.'],['Du','Ist das Bild zu dunkel? Zieh das Symbol neben dem Rahmen nach oben.']],
  check:'Mach ein Foto zur Probe und zieh es groß. Sind die Kanten klar?',help:'Wird es immer wieder unscharf? Halt den Finger auf die Stelle, bis „AE/AF-Sperre“ erscheint.',
  forSteps:['video-2','video-3'],sources:[{publisher:'Apple',title:'Erweiterte Kameraeinstellungen auf dem iPad ändern',place:'Fokus und Belichtung anpassen',url:'https://support.apple.com/de-de/guide/ipad/ipad8a07fe4a/ipados',accessed:'30.12.2026'}],
  open:'Auf den Schul-iPads noch nicht nachgeprüft.',checked:false},
 {id:'info-loetstelle',kind:'Grundtechnik',area:'Elektro',question:'Woran erkenne ich eine gute Lötstelle?',
  short:'Sie ist glatt, glänzt und liegt rundherum am Draht an.',
  words:'löten Lötstelle Lötkolben Lötzinn kalte Lötstelle Wackelkontakt',art:'loetstelle',cover:0,
  limit:'Löten nur mit Aufsicht und Schutzbrille. Der Lötkolben ist sehr heiß. Wasch dir danach die Hände.',
  steps:[['Du','Gut: Das Lot ist glatt und umschließt den Draht rundherum.'],['Du','Schlecht: Das Lot ist matt und krümelig oder sitzt als Kugel darauf. Das heißt „kalte Lötstelle“.'],['Du','Halt den Draht still, bis das Lot fest ist. Wackelt er, wird die Stelle schlecht.']],
  check:'Wackle leicht am kalten Draht. Bewegt sich nichts?',help:'Ist die Stelle schlecht? Mach sie mit der Aufsicht noch einmal heiß und lass sie in Ruhe fest werden.',
  forSteps:[],sources:[{publisher:'ELV',title:'Löttechnik',place:'Lötqualität, Erstarren ohne Erschütterung',url:'https://media.elv.com/file/1993_02_22_loettechnik.pdf',accessed:'30.12.2026'}],
  open:'Lot ohne Blei glänzt oft weniger. Welches die Schule benutzt, ist nicht eingetragen.',checked:false},
 {id:'info-naehmaschine',kind:'Gerät',area:'Textil',question:'Wie kommt der Oberfaden in die Nähmaschine?',
  short:'Stell Nähfuß und Nadel hoch. Folge dann den Zahlen auf der Maschine, von der Rolle bis zur Nadel.',
  words:'Nähmaschine Oberfaden einfädeln Maschine nähen Garnrolle Nähfuß',art:'naehmaschine',cover:1,
  limit:'Schalte die Maschine aus, bevor der Faden in die Nadel kommt. An der Maschine arbeitet nur, wer angelernt ist. Sonst hol eine Lehrkraft oder die Aufsicht.',
  steps:[['Du','Stell den Nähfuß hoch. Dreh die Nadel ganz nach oben.'],['Du','Führ den Faden von der Rolle an den Zahlen entlang. Lass keine Stelle aus.'],['Du','Zum Schluss kommt der Faden durch das Öhr. Zieh ein langes Ende durch.']],
  check:'Lässt sich der Faden mit wenig Kraft durchziehen? Liegt er in jeder Führung?',help:'Reißt der Faden oder macht er unten Schlingen? Zieh ihn heraus und fädle von vorn ein.',
  forSteps:[],sources:[{publisher:'Brother',title:'Wie fädelt man den Faden an der Maschine ein?',place:'Nähfuß und Nadel heben, ausschalten, Reihenfolge',url:'https://support.brother.com/g/b/faqend.aspx?c=de&lang=de&prod=hf_inova60seeuk&faqid=faqh00000463_014',accessed:'30.12.2026'}],
  open:'Das Modell der Schule fehlt noch. Die Quelle gilt für die Brother Innov-is A60SE, der Weg vom Faden kann bei eurer anders sein.',checked:false},
 {id:'info-material',kind:'Material',area:'Alle',question:'Nehme ich Filz, Stoff oder Karton?',
  short:'Filz hat glatte Kanten. Stoff ist weich und beweglich. Karton steht von allein.',
  words:'Filz Stoff Karton Pappe Material Baumwolle basteln franst aus',art:'material',cover:0,
  limit:'Frag die Aufsicht, was du nehmen darfst. Schneid zuerst ein kleines Probestück.',
  steps:[['Du','Filz: gut für Motive zum Aufnähen. Der Rand franst nicht aus.'],['Du','Stoff: gut für Beutel und Kleidung. Der Rand franst aus, deshalb wird er umgenäht.'],['Du','Karton: gut für Schachteln und Modelle. Er wird weich, wenn er nass wird.']],
  check:'Knick dein Probestück und zieh am Rand. Macht es, was du brauchst?',help:'Passt keins? Schau, woraus ein ähnliches Ding gemacht ist.',
  forSteps:['bag-3','bag-7'],sources:[{publisher:'Snaply Magazin',title:'Hänge-Utensilo aus Filz nähen',place:'Filz franst nicht aus',url:'https://magazin.snaply.de/diy-anleitung-haenge-utensilo-aus-filz/',accessed:'30.12.2026'}],
  open:'Die Quelle beschreibt nur Filz. Stoff und Karton prüfen die Werkstätten noch.',checked:false},
 {id:'info-gruener-rand',kind:'Fehler',area:'Medien',question:'Warum ist mein Rand grün?',
  short:'Vom Tuch fällt grünes Licht auf dich. Geh ein Stück weiter davon weg.',
  words:'grün grüner Rand Strich Greenscreen Fotobox Kante Haare Schultern Tuch Falten Flecken',art:'gruenrand',cover:0,
  sign:'Um deine Haare und Schultern läuft ein grüner Strich.',
  limit:'Lampen und das Tuch oben hängt nur die Aufsicht um.',
  steps:[['Du','Geh einen großen Schritt vom Tuch weg. Mindestens 1 m soll frei sein.'],['Du','Tipp in der Fotobox auf „Einstellen“ und dann im Bild auf das Tuch.'],['Du','Schieb „Wie viel Grün wegfällt“ ein kleines Stück nach rechts.']],
  check:'Mach ein neues Foto. Ist der Strich um deine Haare weg?',help:'Siehst du grüne Flecken neben dir? Zieh das Tuch glatt. In den Falten liegt Schatten.',
  forSteps:['greenscreen-4','greenscreen-5','greenscreen-6'],sources:[{publisher:'Elgato',title:'Was ist Chroma Key? Wie verwendet man es in OBS Studio?',place:'Abstand mindestens 1 m, grüner Rand, Falten, Ähnlichkeit',url:'https://www.elgato.com/eu/de/explorer/products/green-screens/what-is-chroma-key/',accessed:'30.12.2026'}],
  open:'Mit dem Tuch und den Lampen der Schule noch nicht ausprobiert.',checked:false},
 {id:'info-stueck-fehlt',kind:'Fehler',area:'Medien',question:'Warum fehlt ein Stück von mir?',
  short:'An der Stelle ist etwas grün. Die Fotobox hält es für das Tuch.',
  words:'fehlt weg verschwunden Loch durchsichtig unsichtbar Greenscreen Fotobox Pullover Kleidung Bauch Arm grün',art:'stueckfehlt',cover:0,
  sign:'Durch deinen Pullover oder deine Hand siehst du den Hintergrund.',
  limit:'Zum Umziehen gehst du aus dem Bild. Passt nichts, frag die Aufsicht.',
  steps:[['Du','Schau dir die Stelle an. Ist dort etwas grün, auch dunkelgrün oder blaugrün?'],['Du','Zieh etwas in einer anderen Farbe darüber oder leg das grüne Ding weg.'],['Du','Schieb „Wie viel Grün wegfällt“ ein kleines Stück nach links.']],
  check:'Bist du im Bild wieder ganz zu sehen?',help:'Fehlt immer noch etwas? Tipp auf „Einstellen“ und dann im Bild noch einmal auf das Tuch.',
  forSteps:['greenscreen-4','greenscreen-5','greenscreen-6'],sources:[{publisher:'Elgato',title:'Was ist Chroma Key? Wie verwendet man es in OBS Studio?',place:'Kleidung in Grün, Olivgrün oder Blaugrün, Ähnlichkeit',url:'https://www.elgato.com/eu/de/explorer/products/green-screens/what-is-chroma-key/',accessed:'30.12.2026'}],
  open:'Mit dem Tuch der Schule noch nicht ausprobiert.',checked:false},
 {id:'info-greenscreen',kind:'Grundtechnik',area:'Medien',question:'Wie funktioniert ein Greenscreen?',
  short:'Das Programm sucht alles Grüne im Bild und setzt dort ein anderes Bild ein.',
  words:'Greenscreen Green Screen grünes Tuch Hintergrund tauschen Trick Filmtrick Chroma Key',art:'greenscreen',cover:2,
  limit:'Fotografiert wird nur, wer Ja gesagt hat. Die Aufsicht ist dabei.',
  steps:[['Du','Du stehst vor einem grünen Tuch. Die Kamera sieht dich und viel Grün.'],['Du','Das Programm nimmt alles weg, was so grün ist wie das Tuch.'],['Du','In die Lücke kommt ein anderes Bild. Jetzt stehst du am Berg.']],
  check:'Halt in der Fotobox ein grünes Blatt vor deinen Bauch. Was passiert?',help:'Das Blatt bleibt zu sehen? Sein Grün ist anders als das vom Tuch.',
  forSteps:['greenscreen-5'],sources:[{publisher:'Apple',title:'Den Hintergrund eines Clips in iMovie ändern',place:'Grüne Farbe entfernen, Farbe im Clip antippen',url:'https://support.apple.com/de-de/102308',accessed:'30.12.2026'},
   {publisher:'Elgato',title:'Was ist Chroma Key? Wie verwendet man es in OBS Studio?',place:'Wie der Hintergrund ersetzt wird',url:'https://www.elgato.com/eu/de/explorer/products/green-screens/what-is-chroma-key/',accessed:'30.12.2026'}],
  open:'Die Medienwerkstatt prüft den Eintrag noch.',checked:false},
 {id:'info-foto-sichern',kind:'Programm',area:'Medien',question:'Wie behalte ich mein Foto aus der Fotobox?',
  short:'Sicher es, bevor du die Fotobox schließt. Danach ist es weg.',
  words:'Foto sichern speichern behalten Fotobox gelöscht weg wo ist mein Foto Bild sichern',art:'fotosichern',cover:0,
  limit:'Ein gemeinsames iPad benutzen auch andere. Frag die Aufsicht, wohin dein Foto soll, und lösch es danach vom iPad.',
  steps:[['Du','Tipp unter deinem Foto auf „Sichern“.'],['Du','Eine Liste geht auf. Wähl „Bild sichern“.'],['Du','Öffne auf dem iPad die App „Fotos“.']],
  check:'Liegt dein Bild in der App „Fotos“ ganz hinten?',help:'Foto schon weggetippt? Tipp in der Fotobox oben auf „Fotos“. Dort liegen alle, bis du sie schließt.',
  forSteps:['greenscreen-6'],sources:[{publisher:'MakerHub',title:'Heft „Dein Foto vor dem Greenscreen“',place:'Schritt 6',guide:'greenscreen',step:'greenscreen-6'}],
  open:'Die Liste mit „Bild sichern“ kommt vom iPad. Am Schul-iPad noch nicht nachgeprüft.',checked:false}
]
