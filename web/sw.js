importScripts('./assets.js')
const extras=FILES.filter(f=>f.startsWith('img/')),core=FILES.filter(f=>!f.startsWith('img/'))
async function fill(list,port){
 const c=await caches.open(CACHE)
 for(let i=0;i<list.length;i+=8){
  const batch=list.slice(i,i+8)
  await Promise.all(batch.map(async f=>{if(!await c.match(f))await c.add(new Request(new URL(f,self.registration.scope),{cache:'reload'}))}))
  port?.postMessage({loaded:i+batch.length,total:list.length})
 }
}
self.addEventListener('install',e=>e.waitUntil(fill(core).then(()=>self.skipWaiting())))
self.addEventListener('message',e=>{if(e.data==='full')e.waitUntil(fill(extras,e.ports[0]).catch(()=>e.ports[0].postMessage({error:true})))})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith('middle-earth-'+self.registration.scope+'-')&&k!==CACHE)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const cache=await caches.open(CACHE),url=new URL(e.request.url)
 let key=e.request.mode==='navigate'&&url.pathname.endsWith('/')?'./index.html':e.request
 const found=await cache.match(key,{ignoreSearch:true})
 if(found)return found
 try{
 let res=await fetch(e.request)
 if(res.ok&&url.pathname.includes('/img/'))await cache.put(key,res.clone()).catch(()=>{})
 return res
 }catch(err){
 if(url.pathname.includes('/img/'))return await cache.match(url.href.replace('/img/','/thumb/'))||Response.error()
 throw err
 }
 })())
})
