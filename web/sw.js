'use strict'
importScripts('./assets.js')
const base=self.registration.scope,prefix='middle-earth-'+base+'-'
const inventory=new Map(FILES.map((s,i)=>[s,META[i]]))
const essential=FILES.filter(f=>!f.includes('/')||['img/48r.webp','thumb/48r.webp','thumb/51l.webp','thumb/52h.webp','thumb/face0.webp','thumb/face1.webp','thumb/face2.webp','thumb/face10.webp','thumb/0r.webp','thumb/1r.webp','thumb/3r.webp','actors/0.12.webp','actors/6.0.webp'].includes(f))
for(const f of FILES)if(/^thumb\/face(689|112|98|99|100|101|121|730|3|2|113|114|115|151|116|117|120|119|158|118|202|39|5|4|6|34|7|0|1|22|16|18|9|13|10|24|25|26|11|23|8|12|21|27|28|32|29|30|31|950)\.webp$/.test(f)&&!essential.includes(f))essential.push(f)
const standard=FILES.filter(f=>!f.startsWith('img/')||essential.includes(f))
// Originals of the dossier portraits and the referenced screen stills can be kept without downloading the map archive.
const portraits47=FILES.filter(f=>f.startsWith('cinema/')||essential.includes(f)||/^(?:actors\/|(?:thumb|img)\/(?:face\d+|card49_|portrait46_|poster48_|scene4(10|7|8)_|cinema4(10|7|8)_|zb\d+_|fatty45|gaffer45|orophin45|art45|film\d+|ep46_|\d+[lrh]\.webp))/.test(f))
const large48=FILES.filter(f=>f.startsWith('cinema/')||f.startsWith("actors/")||/^img\/(portrait46_|poster48_|scene4(10|7|8)_|cinema4(10|7|8)_|card49_|fatty45|face(1030|39|950|19|38|42|1022|132|232|35|151|202|40|185|248|1021|1023|37|208|252|376|816|41|140|141|161|165|264|266|352|363|823|862|1014|1028|18|142|150|158|162|173|207|228|263|269|298|322|323|333|22|23|27|28|113|115|166|121|29|30|25|26|36|233|234|235|237|170|201|691|692|707|714|743|745|746|747|864|14|15|16|17|31|32|33|34|112|114|116|117|118|119|120|43|10|24|21|11|9|5|4|6|20|100|145|167|8|13|12|7|128|130|139|152|131|169|36|230|209|210|1029|759|260|886|287|288|321|959)\.)/.test(f))
const locate=s=>new URL(s,base).href, pathOf=u=>u.slice(base.length).split('?')[0]
const marker=locate('.atlas-inventory')
const bytes=l=>l.reduce((s,f)=>s+inventory.get(f)[1],0)
let job=null
async function put(c,f){
 const url=locate(f),res=await fetch(url,{cache:'no-cache',credentials:'same-origin'})
 if(!res.ok||res.redirected||res.status!==200)throw Error(f)
 const b=await res.clone().arrayBuffer()
 const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)
 if(sha!==inventory.get(f)[0])throw Error(f)
 await c.put(url,res)
}
async function fill(list,run={}){
 const c=await caches.open(CACHE),saved=new Set((await c.keys()).map(r=>pathOf(r.url)))
 const pending=list.filter(f=>!saved.has(f))
 let loaded=list.length-pending.length,total=list.length,progress=bytes(list)-bytes(pending),size=bytes(list)
 const send=more=>run.port?.postMessage({loaded,total,progress,size,...more})
 send({})
 for(let n=0;n<pending.length;n+=6){
  if(run.stop){send({stopped:true});return}
  const batch=pending.slice(n,n+6)
  const result=await Promise.allSettled(batch.map(f=>put(c,f)))
  for(let i=0;i<batch.length;i++)if(result[i].status==='fulfilled'){loaded++;progress+=inventory.get(batch[i])[1]}
  if(result.some(x=>x.status==='rejected'))throw Error('offline')
  send({})
 }
 send({done:true})
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 await fill(essential)
 await c.put(marker,new Response(JSON.stringify(Object.fromEntries(inventory))))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 for(const k of await caches.keys()){
  if(!k.startsWith(prefix)||k===CACHE)continue
  const old=await caches.open(k)
  const meta=await old.match(marker),previous=meta?await meta.json():{}
  // Reuse only matching downloaded images. Avoid copying every file on initial installation.
  const urls=(await old.keys()).map(x=>pathOf(x.url)).filter(f=>inventory.has(f)&&!essential.includes(f)&&f.includes('/'))
  for(let n=0;n<urls.length;n+=10)await Promise.all(urls.slice(n,n+10).map(async f=>{
    const url=locate(f),r=await old.match(url)
    if(!r)return
    let hash=previous[f]?.[0]
    if(!hash)hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)
    if(hash===inventory.get(f)[0])await c.put(url,r)
  }))
  await caches.delete(k)
 }
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 const port=e.ports[0]
 if(e.data?.image48){
  const f=e.data.image48
  if(!inventory.has(f)||!f.startsWith('img/'))return
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE)
    const original=await c.match(locate(f)),preview=await c.match(locate(f.replace('img/','thumb/')))
    port?.postMessage({original:!!original,preview:!!preview})
  })())
  return
 }
 if(e.data==='pause'){if(job)job.stop=true;return}
 if(e.data==='sizes')return e.waitUntil((async()=>{
  const c=await caches.open(CACHE),saved=new Set((await c.keys()).map(r=>pathOf(r.url)))
  port?.postMessage({stats:[essential,standard,FILES,portraits47,large48].map(a=>[bytes(a),bytes(a.filter(f=>!saved.has(f)))])})
 })())
 if(e.data==='purge46'){
  if(job){port?.postMessage({busy:true});return}
  job={port}
  e.waitUntil((async()=>{
   const cache=await caches.open(CACHE),keep=new Set(essential)
   const files=(await cache.keys()).filter(r=>inventory.has(pathOf(r.url))&&!keep.has(pathOf(r.url)))
   for(let n=0;n<files.length;n+=32)await Promise.all(files.slice(n,n+32).map(r=>cache.delete(r)))
   port?.postMessage({done:true})
  })().catch(()=>port?.postMessage({error:true})).finally(()=>job=null))
  return
 }
 if(!['full','base','portraits','large'].includes(e.data))return
 if(job){port?.postMessage({busy:true});return}
 job={port}
 e.waitUntil(fill(e.data==='large'?large48:e.data==='base'?standard:e.data==='portraits'?portraits47:FILES,job).catch(()=>port?.postMessage({error:true})).finally(()=>job=null))
})
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(base))return
 const f=r.mode==='navigate'&&new URL(r.url).pathname.endsWith('/')?'index.html':pathOf(r.url)
 if(!inventory.has(f))return
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),key=locate(f)
  let res=await c.match(key)
  if(res)return res
  try{await put(c,f);res=await c.match(key);if(res)return res}catch{}
  if(f.endsWith('.webp')){
   const other=f.startsWith('img/')?f.replace(/^img\//,'thumb/'):f.replace(/^thumb\//,'img/')
   const preview=await c.match(locate(other))
   const fallback=preview||await c.match(locate('icon.svg'))
   if(!fallback)return Response.error()
   const headers=new Headers(fallback.headers)
   headers.set('X-Atlas-Image',preview?'preview':'absent')
   headers.set('Cache-Control','no-store')
   return new Response(fallback.body,{headers,status:200})
  }
  return fetch(r)
 })())
})
