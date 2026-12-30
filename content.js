for(const g of guides)Object.assign(g,Model.migrate(g))

// The originals and all editorial dependencies must load together. Offline
// sessions preserve saved drafts for a later online restart without showing them.
const records=Object.create(null)
const canonical=new Map()
if(window.baseCards&&window.extras&&window.auditNotes&&typeof topicsById!=='undefined'&&typeof cardArt==='function'&&typeof readingPage==='function'&&typeof editorialBase==='function'){
 try{
  const base=editorialBase()
  if(base.length!==25||!Model.unique(base))throw Error('Kartenregister unvollständig')
  for(const c of base){
   records[c.id]=recordFor(c)
   canonical.set(c.id,c)
  }
 }catch(e){canonical.clear();console.warn('Fachredaktion nicht verfügbar',e)}
}
const canReadCard=c=>Model.visible(c,role)&&(!Model.reserved(c)||canonical.has(c.id))
const cardVersion=c=>canonical.has(c.id)?records[c.id].version+(c.revision>1?' · Lehrkraft R'+c.revision+' separat':''):'R'+(c.revision||1)
function initCards(){
const storedCards=store.cards.map(c=>{
 try{return Model.migrate(c)}catch{return {...c,status:'draft',locked:true,review:'Altdaten prüfen'}}
})
function restoreDraft(base){
 const saved=storedCards.filter(c=>c.id===base.id).sort((a,b)=>b.revision-a.revision)
 const prior=saved.shift()
 // Keep duplicate records out of search, without dropping local edits.
 for(const copy of saved)(store.history??=[]).push({kind:'Karte',data:copy,date:today()})
 if(!prior)return {...base}
 const fields=['title','body','check','source','revision','work','type','editedOn']
 const changes=Object.fromEntries(fields.filter(k=>Object.hasOwn(prior,k)).map(k=>[k,prior[k]]))
 try{
  const candidate=Model.migrate({...base,...changes})
  if(candidate.revision>1)return candidate
  if(['title','body','check'].some(k=>candidate[k]!==base[k])){
   (store.history??=[]).push({kind:'Karte',data:prior,date:today()})
  }
 }catch{(store.history??=[]).push({kind:'Karte',data:prior,date:today()})}
 return {...base}
}
store.cards=[...Array.from(canonical.values(),restoreDraft),...storedCards.filter(c=>!canonical.has(c.id))]

}
function originalPanel(base){
 if(!base?.page)return ''
 const pdf=records[base.id].claims[0].refs[0]
 return `<details class="noprint"><summary>Originaltext · PDF-Seite ${base.page} · v2</summary>
 <p>${pdf.publisher} · ${pdf.title} · Abruf ${pdf.accessed} · Ungeprüfte Vorlage, keine Betriebsanweisung.</p>
 <p style="white-space:pre-line">${esc(base.original)}</p><p><b>Originalseite ansehen</b> · Öffne im Projektordner die Datei ${pdf.url.split('#')[0]}, Seite ${base.page}. Sie wird nicht mit der Anwendung ausgeliefert.</p></details>`
}
function teacherPanel(c){
 if(c.revision<=1)return ''
 return `<details class="noprint"><summary>Lehrkraft · R${c.revision} · Beleg offen</summary>
 <p>Lokale Änderung · ${esc(c.editedOn||'Datum offen')} · nicht im Redaktionsdruck</p>
 <h3>${esc(c.title)}</h3><p>${esc(c.body)}</p><p>${esc(c.check)}</p>
 <p>Quellenangabe der Bearbeitung · ${esc(c.source)}. Titel, URL, Fundstelle, Abruf und Version ungeprüft. Eigener Fachentscheid und örtliche Prüfung offen.</p></details>`
}
