const Model=(()=>{
 const text=v=>typeof v==='string'&&v.trim().length>0
 const id=v=>text(v)&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$/.test(v)
 const list=(a,test)=>Array.isArray(a)&&a.every(test)
 const unique=a=>new Set(a.map(x=>x.id)).size===a.length
 const workshops=['Digital','Textil','Elektro','Holz','Audio','Medien']
 // A reserved ID remains a draft even when imported metadata says otherwise.
 const reserved=x=>/^(3DP|AMS)-/i.test(String(x?.id).trim())
 const restricted=x=>reserved(x)||!!(x?.locked||x?.original||x?.page)
 function visible(item,role){
  return !!item&&(role==='Lehrkraft'||role==='Maker'&&!restricted(item)&&item.status==='published')
 }
 function validate(item){
  if(restricted(item)&&(item.status!=='draft'||item.locked!==true))throw Error('Fachentwurf gesperrt')
  if(!id(item.id)||!workshops.includes(item.work)||![item.title,item.topic,item.type,item.source].every(text)||
   !['draft','published','returned','submitted'].includes(item.status)||!Number.isSafeInteger(item.revision)||item.revision<1||
   !list(item.prerequisites,text)||item.sample!==null&&!id(item.sample)||'minutes' in item||
   (item.type==='Guide'?(!list(item.steps,s=>id(s.id)&&text(s.title)&&text(s.text)&&text(s.check)&&list(s.cards,id))||!item.steps.length||!unique(item.steps)):!text(item.body)))
    throw Error('Inhalt ungültig')
  return item
 }
 function migrate(x){
  const guide=Array.isArray(x.steps)
  const item={topic:x.work==='Digital'?'3D-Druck':x.work,revision:1,prerequisites:[],sample:null,status:'draft',...x}
  if(restricted(x))Object.assign(item,{status:'draft',locked:true})
  item.source=x.source||'Lokaler Entwurf'
  if(guide){
   item.type='Guide'
   item.steps=x.steps.map((s,i)=>typeof s==='string'?{id:x.id+'-'+(i+1),title:s,text:s,check:'Was zeigt dein Zwischenergebnis?',cards:[]}:s)
  }
  return validate(item)
 }
 return {migrate,validate,unique,workshops,id,reserved,restricted,visible}
})()
if(typeof module!=='undefined')module.exports=Model
