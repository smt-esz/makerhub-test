// Gemalte Hintergründe nach Jahreszeit, übernommen aus der Fotobox der Schule (smt-esz/greenscreen_fotobox).
// scene() steht in fotobox.js und legt ein Bild mit Namen, Farbverlauf und Zeichnung an.
const R=Math.random;
function dot(x,X,Y,r,col){x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
function snow(x,n){for(let i=0;i<n;i++)dot(x,R()*1920,R()*1080,1+R()*5,'#fff')}
function tree(x,X,Y,h,col){x.fillStyle=col;for(let k=0;k<3;k++){const t=Y-h+k*h*.25,w=h*(.2+k*.08);x.beginPath();x.moveTo(X,t);x.lineTo(X+w,t+h*.45);x.lineTo(X-w,t+h*.45);x.fill()}x.fillStyle='#4a2c17';x.fillRect(X-h*.04,Y-h*.06,h*.08,h*.1)}
function sun(x,X,Y){x.shadowColor='#ffe066';x.shadowBlur=90;dot(x,X,Y,120,'#ffe066');x.shadowBlur=0}
function hill(x,Y,col){x.fillStyle=col;x.beginPath();x.moveTo(0,1080);for(let X=0;X<=1920;X+=40)x.lineTo(X,Y+Math.sin(X/260+Y)*55);x.lineTo(1920,1080);x.fill()}
function bits(x,n,cols,min,max,top,h){for(let i=0;i<n;i++){x.save();x.translate(R()*1920,top+R()*h);x.rotate(R()*6);x.fillStyle=cols[i%cols.length];const w=min+R()*(max-min);x.beginPath();x.ellipse(0,0,w,w*.55,0,0,7);x.fill();x.restore()}}
function bunting(x,Y){const cols=['#e63946','#ffbe0b','#3a86ff','#fb5607'];x.strokeStyle='#555';x.lineWidth=5;x.beginPath();x.moveTo(0,Y);x.quadraticCurveTo(960,Y+190,1920,Y);x.stroke();for(let k=0;k<20;k++){const t=(k+.5)/20,X=t*1920,y=Y+380*t*(1-t);x.fillStyle=cols[k%4];x.beginPath();x.moveTo(X-40,y);x.lineTo(X+40,y);x.lineTo(X,y+95);x.fill()}}
const SEASONS={
'Weihnachten':()=>{scene('Winternacht','#0b1d3a','#35548c',x=>{snow(x,350);x.fillStyle='#fff';x.fillRect(0,960,1920,120)});
 scene('Schneewald','#8fb8de','#e8f1f8',x=>{x.fillStyle='#fff';x.fillRect(0,850,1920,230);for(let i=0;i<14;i++)tree(x,i*145+R()*60,880+R()*120,250+R()*300,'#1f5c40');snow(x,200)});
 scene('Bunte Lichter','#7a0c16','#b3202c',x=>{const cols=['#ffd166','#fff3b0','#7bd389','#8ecae6'];for(let i=0;i<110;i++){x.globalAlpha=.15+R()*.4;dot(x,R()*1920,R()*1080,15+R()*60,cols[i%4])}x.globalAlpha=1});
 scene('Lichterketten','#0f3d2e','#1b6147',x=>{x.strokeStyle='#222';x.lineWidth=4;for(let row=0;row<3;row++){const Y=90+row*330;x.beginPath();x.moveTo(0,Y);for(let X=0;X<=1920;X+=60)x.lineTo(X,Y+Math.sin(X/150+row)*50);x.stroke();for(let X=30;X<1920;X+=120){const y=Y+Math.sin(X/150+row)*50+22,col=['#ff4d4d','#ffd23f','#4dd2ff','#ff7ad9'][(X/120|0)%4];x.shadowColor=col;x.shadowBlur=35;dot(x,X,y,18,col);x.shadowBlur=0}}});
 scene('Rot-weiße Streifen','#c1121f','#c1121f',x=>{x.fillStyle='#f4f1e8';for(let X=-1100;X<1920;X+=220){x.beginPath();x.moveTo(X,1080);x.lineTo(X+110,1080);x.lineTo(X+1190,0);x.lineTo(X+1080,0);x.fill()}});
},
'Frühling und Ostern':()=>{
 scene('Frühlingswiese','#a9d6f5','#f3fbff',x=>{sun(x,1600,220);hill(x,800,'#8cc66d');hill(x,920,'#5fa84a');bits(x,260,['#fff','#ffd6e7','#ffe45e','#c8a2ff'],6,16,880,200)});
 scene('Pastellfarben','#ffe3ec','#fff6d6',x=>{bits(x,140,['#ffafcc','#bde0fe','#ffd166','#cdb4db'],20,55,0,1080)})},
'Sommerfest':()=>{
 scene('Sommerwiese mit Wimpeln','#4cb4f0','#cdefff',x=>{sun(x,320,230);bunting(x,40);hill(x,880,'#6ab04c')});
 scene('Strand','#58c1ee','#d6f3ff',x=>{sun(x,1580,220);x.fillStyle='#1481ba';x.fillRect(0,640,1920,200);hill(x,850,'#f2d492')});
 scene('Sommerabend','#2b1b54','#f2704e',x=>{bunting(x,30);bunting(x,200);bits(x,90,['#ffd166','#fff3b0'],5,14,0,900)})},
'Einschulung':()=>{
 scene('Schultafel','#22483a','#2f5d4c',x=>{x.strokeStyle='#8a5a32';x.lineWidth=60;x.strokeRect(0,0,1920,1080);bunting(x,60);x.fillStyle='#e8f0ea';x.font='bold 100px sans-serif';x.fillText('ABC',140,420);x.fillText('123',1560,420)});
 scene('Konfetti','#fff4d6','#ffe0a3',x=>{bunting(x,40);bits(x,220,['#e63946','#ffbe0b','#3a86ff','#8ac926'],8,22,260,820)})},
'Herbst und Erntedank':()=>{
 scene('Herbsthügel','#f6c177','#fbe8c8',x=>{hill(x,780,'#b5651d');hill(x,910,'#7f4f24');bits(x,200,['#d1495b','#edae49','#9c6615','#e36414'],14,34,0,1080)});
 scene('Holzwand mit Laub','#5a3418','#8a5528',x=>{x.fillStyle='#3d220f';for(let X=0;X<1920;X+=160)x.fillRect(X,0,6,1080);bits(x,90,['#d1495b','#edae49','#e36414'],20,45,0,260)})},
'Für jeden Tag':()=>{
 scene('Sonnige Wiese','#6fbdf0','#e4f6ff',x=>{sun(x,1650,190);hill(x,760,'#7cc35a');hill(x,900,'#4f9a3c')});
 scene('Berge','#7fa7d9','#f4e1c6',x=>{const peak=(X,Y,w,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(X-w,1080);x.lineTo(X,Y);x.lineTo(X+w,1080);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(X,Y);const k=150/(1080-Y);x.lineTo(X+w*k,Y+150);x.lineTo(X,Y+115);x.lineTo(X-w*k,Y+150);x.fill()};peak(380,330,700,'#6d7f99');peak(1500,280,760,'#5d6e88');peak(960,430,640,'#46566e');hill(x,930,'#3f7d45')});
 scene('Weltraum','#05010f','#1d0b3a',x=>{snow(x,500);x.shadowColor='#ff9f5a';x.shadowBlur=60;dot(x,1500,300,170,'#e07a3f');x.shadowBlur=0;x.strokeStyle='#f6d6a8';x.lineWidth=18;x.beginPath();x.ellipse(1500,300,300,60,-.35,0,7);x.stroke();dot(x,300,820,90,'#6ec6d9')});
 scene('Regenbogen','#3b1c6e','#ff9ecb',x=>{['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'].forEach((col,k)=>{x.strokeStyle=col;x.lineWidth=45;x.beginPath();x.arc(960,1150,900-k*45,Math.PI,0);x.stroke()});dot(x,260,230,120,'#fff4c2');bits(x,120,['#fff','#fff3b0'],3,10,0,600);hill(x,890,'#6a4c93');hill(x,970,'#4a2f7a')});
 scene('Unter Wasser','#1aa6c9','#04243f',x=>{bits(x,40,['#ff9f1c','#ffbf69','#ff595e'],25,55,150,650);x.strokeStyle='#ffffff99';x.lineWidth=4;for(let i=0;i<90;i++){x.beginPath();x.arc(R()*1920,R()*1080,6+R()*22,0,7);x.stroke()}hill(x,960,'#c9a45c')})},
}
// Diese drei Fotos hat Google Gemini erstellt. Die Dateien sind unverändert, damit der Herkunftsnachweis darin bleibt.
const PHOTOS={'Weihnachten':[['weihnachtszimmer.jpg','Weihnachtszimmer'],['holzhaus.jpg','Holzhaus im Schnee'],['kamin.jpg','Kaminzimmer']]}
// Passendes Thema je Monat, Januar zuerst.
const MONTHS=[5,5,1,1,1,2,2,3,4,4,5,0].map(i=>Object.keys(SEASONS)[i])
