'use strict'
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../web'),read=f=>fs.readFileSync(path.join(root,f),'utf8')
const ctx=vm.createContext({window:{addEventListener(){}},navigator:{userAgent:'build'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})})
for(const [,f]of read('index.html').matchAll(/<script src="([\w.-]+)"/g)){
 let s=read(f)
 if(f==='app.js')s=s.replace(/^theme\(document[^]*?let archiveList=/m,'let archiveList=').split('reindex();buildIndexes();boot();')[0]
 vm.runInContext(s,ctx,{filename:f})
}
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',ctx))
vm.runInContext('reindex();buildIndexes()',ctx)
const {ids43,actors43,cast43,keys,data,times44,merged47,sources42,refs42,families,missing,episodes47,links,bios,photos}=get('({ids43,actors43,cast43,keys,data,times44,merged47,sources42,refs42,families,missing:[...missingFace44],episodes47,links:Object.fromEntries(forItem44),bios,photos})')
function webp(f){
 const buf=fs.readFileSync(path.join(root,f+'.webp'))
 assert(buf.length>100&&buf.toString('ascii',0,4)==='RIFF'&&buf.toString('ascii',8,12)==='WEBP',f)
}
for(const k of keys){webp('img/'+k);webp('thumb/'+k)}
for(const [id,actor]of Object.entries(actors43))if(!missing.includes(id))webp('actors/'+id)
for(const [id,roles] of Object.entries(cast43)){
 assert(bios[id])
 for(const [actor,work,key,role] of roles){
  assert((!actor||actors43[actor])&&/^[0-8]+$/.test(work),id)
  assert(key?keys.includes(key):/آواز|صدا/.test(role),id+' '+key)
 }
}
const vital=[]
for(const id of ids43){
 assert(data[id][1]&&data[id][2]&&keys.includes('face'+id)&&links[id]?.length,id)
 for(const k of refs42[id]||[])assert(sources42[k],id+' '+k)
 if(links[id].every(j=>/^(زادروز|تولد |مرگ یا سقوط|درگذشت یا سقوط|مرگ نخست |زاده شدن)/.test(times44[j].n)))vital.push(id)
}
for(const [name,rows]of families)for(const id of rows.flat(2))assert(bios[id],name)
for(const [k,e]of times44.entries()){
 if(k in merged47)continue
 if(e.source)assert(sources42[e.source],e.source)
 assert(e.n&&e.ids.every(i=>data[i]&&links[i].includes(k)),k)
}
for(const e of episodes47)assert(e.ids.every(i=>data[i]),e.title)
assert.deepEqual(get("['آراگورن 2','آراگورن ۲','آراگورن II','Aragorn 2','استرایدر'].map(q=>matches(clean(q))[0])"),[21,21,21,21,21])
assert.equal(times44[793].source,'F5');assert.equal(times44[796].source,'F6')
assert.equal(episodes47.length,24);assert.equal(ids43.length,608)
console.log({people:ids43.length,images:keys.length,actors:Object.keys(actors43).length,events:times44.length-Object.keys(merged47).length,vital,missing})
assert.deepEqual(vital,[])
