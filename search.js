// Gemeinsame Suche über Hefte, Ideen, Versuche und Papierübungen. Fachkarten
// kommen aus cardResults() und nur, wenn die Rolle sie lesen darf.
const searchFilters={Alle:'Alles',Antworten:'Kurze Antworten',Hefte:'Hefte',Ideen:'Ideen',Versuche:'Versuche',Wissen:'Wissen'}
const cardFilters=['Mission','Anleitung','Hilfe']
// Wörter, die im Heft oder in der Aufgabe selbst nicht vorkommen, nach denen Kinder aber suchen.
const childWords={
 key:'Schlüssel Anhänger Schlüsselring 3D-Drucker drucken Plastik Kunststoff Tinkercad Geschenk Loch Ring messen Lineal',
 holder:'Kartenständer Handyhalter Halterung Ständer Tinkercad 3D-Programm Spielkarten',
 vinyl:'Aufkleber Sticker T-Shirt Folie bügeln Plotter spiegeln Stoff',
 woodsign:'Schild Türschild Pfeil Laser Holz sägen',
 bag:'Tasche Beutel Rucksack Turnbeutel nähen sticken Nadel Faden Garn Schere schneiden Filz Stoff Geschenk',
 bridge:'Brücke falten stabil Turm Gewicht',
 audio:'Podcast Mikrofon Ton Musik Radio aufnehmen Stimme Audacity schneiden Hörspiel',
 video:'Film filmen Video Kamera Trickfilm YouTube Handy schneiden Stop-Motion',
 greenscreen:'Fotobox Foto Fotos fotografieren Greenscreen Green Screen Selfie grün Tuch Hintergrund Bild Kamera Weihnachten',
 light:'Strom Licht Lampe LED Batterie Schalter Kabel löten blinken',
 'start-0':'Strom Schalter Batterie',
 'start-1':'Ampel LED Licht blinken',
 'start-2':'Tasche Mäppchen Federmäppchen Stifte nähen Stoff',
 'start-3':'weben flechten stricken',
 'start-4':'Stempel',
 'start-5':'Zelt falten',
 'start-6':'Holz Baum',
 'start-7':'Möbel Stuhl Puppenhaus bauen',
 'start-8':'Regen Musik Geräusch Hörspiel',
 'start-10':'Trickfilm Daumenkino Comic zeichnen malen',
 'start-11':'Zeichnen malen Foto fotografieren',
 'idee-D01':'Stiftebecher Stiftehalter basteln',
 'idee-M01':'Trickfilm Stop-Motion Figuren basteln',
 'idee-H01':'Brücke bauen',
 'idee-E01':'Strom Licht LED blinken',
 kreisel:'Kreisel drehen',
 'challenge-0':'leicht wiegen Gewicht',
 'challenge-3':'Stützen',
 'challenge-4':'kaputt Fehler Fäden Haare misslungen löst ab klebt',
 'challenge-5':'hoch basteln falten',
 'challenge-6':'Hörspiel Musik Geschichte erzählen',
 'modell-0':'Spielzeug drehen',
 'modell-1':'Puzzle Tangram',
 'modell-2':'Labyrinth Murmelbahn',
 'modell-3':'Drachen Lesezeichen Buch',
 'modell-5':'Würfel',
 'modell-6':'Dose Schachtel Kiste Versteck',
 'modell-8':'Schatten Tier',
 'modell-9':'Zahnräder',
 'modell-10':'Tier Figur Spielzeug',
 'modell-11':'Name Türschild Geschenk',
 A01:'Echo Hall laut leise',
 T01:'Wasser nass Fleck saugen',
 M01:'Licht Schatten Foto',
 H01:'Holz Baum',
 E01:'Strom leiten Lampe',
 D05:'Plastik Rolle Farbe glänzend Filament',
 D07:'Fehler Loch Lücke',
 T02:'Naht nähen Stiche Nähmaschine',
 H02:'Laser lasern Gravur Holz',
 'papier-1':'Infill Füllung innen hohl',
 'papier-2':'Layer height Schichthöhe Lagenhöhe dünn dick',
 'papier-3':'Bohrung',
 'pass-a1mini':'Führerschein Gerät Drucker 3D-Drucker Bedienung einfarbig',
 'pass-h2d':'Führerschein Gerät Drucker 3D-Drucker Bedienung AMS bunt mehrfarbig',
 'pass-m1ultra':'Führerschein Gerät Laser Lasercutter Cutter Schneideplotter Plotter gravieren Klinge Messer Bedienung Studio',
 'papier-4':'löst ab hält klebt Ecke hebt Druckplatte',
 'papier-5':'passt klemmt wackelt'
}
// Zusätzliche Wörter für Fachkarten. Sie gelten nur für Karten, die die Rolle lesen darf.
const cardWords={
 '3DP-04':'steht wackelt umfallen','3DP-12':'löst ab hält klebt','3DP-13':'Ecke hebt verbogen','3DP-14':'Fäden Haare Lücke',
 '3DP-18':'bunt Farbe','3DP-09':'zwei Düsen links rechts','3DP-24':'Tür Klappe offen','3DP-22':'hängt Stützen','3DP-10':'erste Schicht','3DP-20':'passt klemmt','AMS-01':'Rolle hängt Knoten Filament'
}
const fillers=new Set('ich du er sie es wir man mir mich dir dich sich der die das den dem des ein eine einen einem einer eines und oder mit ohne von vom zu zum zur im in am an um auf aus fur bei wie was wo wer warum wenn dass ist sind war hat habe haben will mochte mocht wurde kann konnen darf soll muss nicht kein keine nur mal bitte mein meine meinen dein deine eigene eigenen selber selbst mache machen macht machst etwas gibt geht da immer uberall dauernd standig schon jetzt einfach hilfe bleibt wird'.split(' '))
// Umlaute, Ersatzschreibung und Großschreibung fallen zusammen.
function fold(value){
 return value.toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/([aou])e/g,'$1')
}
function words(value){return fold(value).split(/[^a-z0-9]+/).filter(Boolean)}
// Grobe Wortstämme genügen hier. „genäht“, „nähen“ und „Naht“ landen beieinander.
function stem(word){
 if(/\d/.test(word))return word
 let w=/^ge.{3,}(t|en)$/.test(word)?word.slice(2):word
 for(const end of ['ern','en','er','em','es','st','e','n','s','t'])
  if(w.endsWith(end)&&w.length-end.length>=3){w=w.slice(0,-end.length);break}
 return w
}
// Vertauschte, fehlende, doppelte oder falsche Buchstaben zählen je einen Schritt.
function distance(a,b){
 const d=Array.from({length:a.length+1},(_,i)=>[i])
 for(let j=0;j<=b.length;j++)d[0][j]=j
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1))
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)
 }
 return d[a.length][b.length]
}
// Gleicher Wortstamm, andere Sache. „Klinge“ meint das Messer und nicht das Klingen.
// „Licht“ steckt nicht in „gefährlich“, „gesperrt“ nicht in „Sperrholz“ oder „Sperre“.
const unlike={licht:/lich(e|er|es|en)?$/,lichter:/lich(e|er|es|en)?$/,gesperrt:/^sperr(holz|e)/,klinge:/^klingt?(en)?$|^klingel/,klingen:/^klingt?$|^klingel/,knoten:/^verknot/}
function wordHit(term,word){
 if(term===word)return 1
 if(/\d/.test(term)||unlike[term]?.test(word))return 0
 if(term.length>=3&&word.startsWith(term))return .9
 if(term.length>=3&&stem(term)===stem(word))return .9
 // Zusammengesetzte Wörter in beide Richtungen, „Schlüsselanhänger“ und „Stofftasche“.
 const root=stem(term)
 if(root.length>=4&&(word.startsWith(root)||stem(word).endsWith(root)))return .7
 return word.length>=5&&term.length>word.length&&term.includes(word)?.6:0
}
function near(term,word){
 if(/\d/.test(term+word)||term.length<5||word.length<5)return 0
 // Zwei Fehler nur in sehr langen Wörtern. Sonst wird aus „Schleifen“ schon „schneiden“.
 const room=term.length>=12?2:1
 return Math.abs(term.length-word.length)<=room&&distance(term,word)<=room?.5:0
}
function searchTerms(){return words(query).filter(w=>!fillers.has(w))}
function searchEntries(){
 const label=area=>area==='Alle'?'Alle Werkstätten':W.find(w=>w[0]===area)[1]
 const picture=name=>name?figureImage(name):''
 return [
  ...guides.filter(g=>covers[g.id]).map(g=>({id:g.id,type:'Hefte',kind:'Heft · '+kindLabel(g),area:g.work,title:g.title,text:g.goal,
   more:[g.formerly||'',g.kit,...g.steps.flatMap(s=>[s.title,s.text,s.check])].join(' '),picture:coverPicture(g),open:`openGuide('${g.id}')`})),
  ...shortIdeas(true).map(x=>({id:x.id,type:'Ideen',kind:'Kurze Idee · '+kinds[x.kind],area:x.area,title:x.title,text:x.goal,more:x.check||'',picture:picture(x.picture),open:`showTask('ideen','${x.id}')`})),
  ...puzzles.map(([title,area,goal,test,hint,kind,,former],i)=>({id:'challenge-'+i,type:'Ideen',kind:'Challenge · '+kinds[kind],area,also:i===6?'Medien':'',title,text:goal,more:test+' '+former,picture:i===6?picture('soundscape'):'',open:`showTask('challenges','challenge-${i}')`})),
  ...candidates.map(([title,goal,test],i)=>({id:'modell-'+i,type:'Ideen',kind:'Modell für den 3D-Druck · ungeprüft',area:'Digital',title,text:goal,more:test+' 3D-Druck drucken',picture:'',open:`showTask('modelIdeas','modell-${i}')`})),
  ...licenses.map(l=>({id:'pass-'+l.id,type:'Wissen',kind:'Geräteführerschein',area:'Digital',title:'Gerät kennenlernen · '+l.name,text:l.lead,more:l.kind+' Führerschein '+l.parts.map(p=>p[2]).join(' ')+' '+l.uses.map(u=>u[0]).join(' '),picture:machine(l,false),open:`openPass('${l.id}')`})),
  ...boards.map(([area,id,title],i)=>({id,type:'Versuche',kind:'Versuch',area,title,text:setup(id).question,more:setup(id).task+' '+setup(id).variable,picture:missionPicture(id),open:`showTrial('${id}')`})),
  ...specimens.map(([id,title],i)=>({id,type:'Versuche',kind:'Versuch an der Musterwand',area:specimenArea(id),title,text:setup(id).question,more:setup(id).task+' '+setup(id).variable,picture:missionPicture(id),open:`board(${i})`})).filter(x=>!boards.some(b=>b[1]===x.id)),
  ...exercises.concat(paperChecks).map(([img,title,body,task],i)=>({id:'papier-'+i,type:'Wissen',kind:'Übung mit Papier',area:'Digital',title,text:task,more:body,picture:picture(img),open:`showPaper(${i})`})),
  ...answers.map(a=>({id:a.id,type:'Antworten',kind:'Kurze Antwort · '+a.kind,area:a.area,title:a.question,text:a.short,words:a.words,
   more:[...a.steps.map(s=>s[1]),a.check,a.help].join(' '),picture:answerPicture(a),open:`openAnswer('${a.id}')`}))
 ].map(x=>({...x,place:label(x.area)}))
}
// Wörter, die im Heft etwas anderes meinen. Der Knopf im Stromkreisheft ist einer am Bildschirm.
const otherSense={light:['knopf','knopfe']}
function score(entry,terms,compare){
 if(terms.some(t=>otherSense[entry.id]?.includes(t)))return {sum:0}
 const top=words(entry.title),extra=words(entry.words||childWords[entry.id]||''),place=words(entry.place+' '+entry.kind),rest=words(entry.text+' '+entry.more)
 const answer=entry.type==='Antworten',plain=t=>/^(drucker|drucken|holz|papier|licht)$/.test(t)
 let sum=0,weak=false,known=answer,named=false
 for(const term of terms){
  const best=(list,weight,min=0)=>Math.max(0,...list.map(w=>{const hit=compare(term,w);return hit>min?hit*weight:0}))
  // „Holz“ oder „Drucker“ allein ist noch keine Frage. Erst ein zweites Wort macht die Antwort eindeutig.
  // Eine Antwort trifft direkt, wenn das Wort selbst ihr Stichwort ist. „Holz“ meint noch nicht „Holzleim“.
  const exact=answer&&!plain(term)&&extra.some(w=>w===term||stem(w)===stem(term)),key=best(extra,answer&&!exact?5:answer?8:6),about=Math.max(best(top,answer?4:8),key)
  if(!about)known=false
  if(exact||answer&&compare===near&&key)named=true
  const value=Math.max(about,best(place,3),compare===near?0:best(rest,1,.8))
  if(!value)return {sum:0}
  if(value<=1)weak=true
  sum+=value
 }
 return {sum:sum/terms.length,weak,direct:known&&named}
}
// Abkürzungen meinen nur sich selbst. „PLA“ ist kein Anfang von „planen“.
const shortForms=new Set('pla stl svg led qr abs tpu ams pdf nfc usb'.split(' '))
const paleWords=new Set('wechseln wechsel tauschen austauschen speichern offnen starten einstellen andern benutzen bedienen finden suchen nehmen holen programm studio richtig falsch neu gut'.split(' '))
function same(term,word){return term===word?1:0}
// Ein einzelnes Wort bekommt eine direkte Antwort oben, ein Satz höchstens zwei. Danach kommen zwei
// andere Treffer, dann die übrigen Antworten. So bleiben auch die Hefte im Blick.
function answersFirst(list){
 const top=list.filter(x=>x.direct).slice(0,searchTerms().length>1?2:1),direct=list.filter(x=>x.direct&&!top.includes(x)),others=list.filter(x=>!x.direct)
 return [...top.map(x=>({...x,first:true})),...others.slice(0,2),...direct,...others.slice(2)]
}
function matchingAnswers(terms){
 const rows=searchEntries().filter(x=>x.type==='Antworten')
 for(const compare of [wordHit,near]){
  const all=rows.map(x=>({...x,...score(x,terms,compare)})).filter(x=>x.sum),clear=all.filter(x=>!x.weak)
  const hits=(clear.length?clear:all).sort((a,b)=>b.sum-a.sum)
  if(hits.length)return hits.map(x=>answers.find(a=>a.id===x.id))
 }
 return []
}
function findEntries(){
 const terms=searchTerms(),entries=searchEntries().filter(x=>filter==='Alle'||x.type===filter)
 if(!terms.length)return query.trim()||filter==='Alle'?[]:entries
 const rank=(list,compare)=>{
  const strict=list.every(t=>shortForms.has(t))?same:compare
  const hits=entries.map(x=>({...x,...score(x,list,strict),guess:compare===near})).filter(x=>x.sum)
  // Beiläufige Treffer im Fließtext nur zeigen, wenn nichts Besseres da ist. Eine direkte Antwort
  // zählt dabei nicht mit, sonst fehlte unter „Knoten“ das Heft, in dem der Knoten vorkommt.
  const direct=hits.some(x=>x.direct)
  const others=hits.filter(x=>!x.direct&&!(direct&&x.weak&&x.type==='Antworten')),clear=others.filter(x=>!x.weak)
  return [...hits.filter(x=>x.direct),...(clear.length?clear:others)].sort((a,b)=>b.sum-a.sum)
 }
 for(const compare of [wordHit,near]){
  const all=rank(terms,compare)
  if(all.length)return answersFirst(all)
 }
 // Passt nicht jedes Wort, zählt das, was passt.
 if(terms.length>1){
  // Allerweltswörter zählen erst, wenn das eigentliche Wort nichts findet.
  for(const part of [terms.filter(t=>!paleWords.has(t)),terms.filter(t=>paleWords.has(t))]){
   const single=part.map(t=>rank([t],wordHit)).filter(list=>list.length&&!list[0].weak)
   if(single.length)return answersFirst([...new Map(single.flat().map(x=>[x.id,{...x,direct:false,part:true}])).values()])
  }
 }
 return []
}
function foundTile(x){
 return `<button class="tile found" data-id="${x.id}" data-click="${x.open}">${x.picture||figureImage(x.area==='Digital'?'layers':x.area==='Alle'?'gear':x.area)}<span class="num">${x.kind}</span><strong>${esc(x.title)}</strong><span>${x.place}</span></button>`
}
function directTile(x){
 return `<button class="tile found directAnswer" data-id="${x.id}" data-click="${x.open}">${x.picture}<span class="num">${x.kind}</span><strong>${esc(x.title)}</strong><p>${esc(x.text)}</p><span class="more">Schritte ansehen →</span></button>`
}
function showResults(){
 $('#reading').innerHTML=searchResults()
 $('#results').innerHTML=cardResults(readableCards())
}
// Ungenaue Treffer sagen, was sie sind.
function hitNote(found){
 const all=key=>found.length&&found.every(x=>x[key])
 const text=!query.trim()?'':all('guess')?'So geschrieben gibt es das Wort hier nicht. Meinst du das?':all('part')?'Nicht alle deine Wörter kommen hier vor.':all('weak')?'Dein Wort kommt hier nur nebenbei vor.':''
 return text&&`<p class="muted hitNote">${text}</p>`
}
function searchResults(){
 const found=findEntries(),here=x=>work==='Alle'||[x.area,x.also].includes(work)||x.area==='Alle'
 const direct=found.filter(x=>x.first),others=found.filter(x=>!x.first)
 const near=others.filter(here),far=others.filter(x=>!here(x))
 const cards=readableCards(),asking=query.trim()||filter!=='Alle'
 const total=found.length+cards.length
 const grid=list=>`<div class="grid foundList">${list.map(foundTile).join('')}</div>`
 if(!asking)return answerStart()+libraryExamples()
 if(!total)return `<div class="empty" role="status"><h2>${query.trim()?`Zu „${esc(query.trim())}“ gibt es hier noch nichts`:'Hier gibt es noch nichts'}</h2>
 <p>Probiere ein kürzeres Wort. Oder such dir etwas aus, das es schon gibt.</p>
 <div class="row"><button class="primary" data-click="go('Projects')">Alle Hefte ansehen →</button>
 ${query.trim()?'<button data-click="projectFromSearch()">Als eigene Idee festhalten</button>':''}
 <a href="#search" data-click="clearSearch()">Suche leeren</a></div></div>`
 return `<h2 role="status">${total===1?'Ein Treffer':total+' Treffer'}${query.trim()?` für „${esc(query.trim())}“`:''}</h2>
 ${hitNote(found)}
 ${direct.length?`<div class="directAnswers">${direct.map(directTile).join('')}</div>${others.length?'<h3>Mehr dazu</h3>':''}`:''}
 ${near.length?grid(near):''}${far.length?`${near.length||work!=='Alle'?'<h3 class="elsewhere">In anderen Werkstätten</h3>':''}${grid(far)}`:''}`
}
function clearSearch(){
 query=''
 filter='Alle'
 rememberSearch()
 render()
 $('#search').focus()
}
function libraryPage(){
 const filters={...searchFilters,...(role==='Lehrkraft'||store.cards.some(canReadCard)?Object.fromEntries(cardFilters.map(f=>[f,'Karten · '+f])):{})}
 return heading(names.Library,'Was suchst du?','Tipp ein Wort ein. Zuerst kommen kurze Antworten, danach Hefte, Ideen, Versuche und Übungen.')+`
 <input class="search" type="search" aria-label="Alles durchsuchen" id="search" placeholder="z. B. Anhänger, nähen, Strom" value="${esc(query)}">
 <div class="pillrow">${Object.entries(filters).map(([id,text])=>`<button class="${filter===id?'active':''}" aria-pressed="${filter===id}" data-click="setFilter('${id}')">${text}</button>`).join('')}</div>
 ${role==='Lehrkraft'&&!canonical.size?'<p class="notice">'+editorialStatus()+'</p>':''}
 <div id="reading">${searchResults()}</div><div id="results">${cardResults(readableCards())}</div>${role==='Maker'?libraryHelp():''}`
}
function showTrial(id){
 if(work!=='Alle'&&boards.find(b=>b[1]===id)[0]!==work)work='Alle'
 go('Lab')
 const target=$('#versuch-'+id)
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'center'})
}
function projectFromSearch(){newProject(query.trim())}
function setFilter(id){
 filter=id
 rememberSearch()
 render()
 document.querySelector('.pillrow .active').focus()
}
