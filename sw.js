const cacheName='workshop-public-v60'
const files=['./fotobox/fotobox.css', './fotobox/fotobox.js', './fotobox/holzhaus.jpg', './fotobox/index.html', './fotobox/kamin.jpg', './fotobox/szenen.js', './fotobox/tafel.css', './fotobox/tafel.html', './fotobox/weihnachtszimmer.jpg', './art/Audio.webp', './art/base.jpg', './art/berg.jpg', './art/berg.svg', './art/contact.svg', './art/cup.svg', './art/Digital.webp', './art/Elektro.webp', './art/fill.webp', './art/flats.svg', './art/fotopruefen.jpg', './art/fotowahl.jpg', './art/frames.svg', './art/gap.svg', './art/gear.webp', './art/grain.svg', './art/h2ergebnis.jpg', './art/h2farben.jpg', './art/h2fehler.jpg', './art/h2gruppe.jpg', './art/holder0.webp', './art/holder1.webp', './art/holder2.webp', './art/holder3.webp', './art/holder4.webp', './art/holder5.webp', './art/Holz.webp', './art/innen2.jpg', './art/key0.webp', './art/key1.webp', './art/key2.webp', './art/key3.webp', './art/key4.webp', './art/key5.webp', './art/layers.jpg', './art/layers.webp', './art/Medien.webp', './art/model.jpg', './art/pass.svg', './art/patterns.svg', './art/pfeil.jpg', './art/pfeil.svg', './art/plate.svg', './art/rain.svg', './art/reach.svg', './art/samples.svg', './art/seat.svg', './art/sequence.svg', './art/settings.jpg', './art/signal.svg', './art/size.svg', './art/soundscape.svg', './art/space.svg', './art/staerke.jpg', './art/steps.svg', './art/strands.svg', './art/stuetzen.jpg', './art/support.svg', './art/switches.svg', './art/Textil.webp', './art/threads.svg', './art/turn.svg', './art/wall.webp', './art/warp.svg', './art/weave.svg', './art/clip.svg', './art/fold.svg', './art/lamps.svg', './art/span.svg', './art/stamp.svg', './art/tents.svg', './art/tops.svg', './art/tube.svg', './phase.css', './step-art.js','./pass.js','./manuals.js', './covers.js', './workbench.js', './lessons.js', './illustrations.js'].concat(['./','./ui.css','./manual.css','./assembly.svg','./icons.js','./actions.js', './answer-data.js', './answers.js', './app.js', './context.js','./routes.js','./leaf.js','./guide.js','./model.js','./content.js','./author.js','./search.js', './storage.js','./builds.js','./studio.js','./lab.js','./catalog.js','./starters.js','./academy.js','./print.js','./naming.js','./icon-180.png', './icon-192.png', './icon-512.png', './icon.svg','./manifest.webmanifest'])
const privateUrls=['card-art.js','card-page.js','cards.js','review-notes.js','editorial.js','evidence.js','Kartenset_3D-Druck_v2.pdf'].map(f=>new URL(f,self.registration.scope).href)
const urls=files.map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:"reload"}))))))
self.addEventListener('fetch',event=>{
 const {request}=event
 const key=request.url.split('#')[0]
 if(request.method!=='GET')return
 // Bypass the browser's HTTP cache as well. A disconnected restart gets
 // no editorial payload, even when an older response is still on disk.
 if(privateUrls.includes(key)){
  event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>new Response('',{
   status:key.endsWith('.js')?200:503,headers:{'Cache-Control':'no-store','Content-Type':'text/javascript'}
  })))
  return
 }
 if(!urls.includes(key))return
 event.respondWith(fetch(request).catch(async()=> (await caches.open(cacheName)).match(key)))
})
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(
 keys.filter(k=>/^workshop-public-v\d+$/.test(k)&&k!==cacheName).map(k=>caches.delete(k))
))))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('message',event=>{if(event.data==='claim')event.waitUntil(self.clients.claim())})
