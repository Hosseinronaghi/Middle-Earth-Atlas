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
assert.equal(episodes47.length,24);assert.equal(ids43.length,613)
console.log({people:ids43.length,images:keys.length,actors:Object.keys(actors43).length,events:times44.length-Object.keys(merged47).length,vital,missing})
assert.deepEqual(vital,[])
assert.equal(get('Object.keys(scholarship48).length'),72)
assert(ids43.every(i=>links[i].length>=2))
assert.deepEqual(get('[1026,1027,1028].map(i=>[isScreen42(i),!!edges43[i],roles43(i).length>0])'),Array(3).fill([true,true,true]))
assert.equal(get("times44.filter(e=>e.a===1&&matchesYear48(e,501,'')).length"),3)
assert.equal(get('times44.some(e=>e.year===9999)'),false)
assert.equal(get('times44.some(e=>e.a===5?e.year||!e.works48.length:!sources42[e.source])'),false)
assert.equal(get('Object.entries(evidence48).every(([k,[n]])=>credits43[k].every(([,r])=>r[1].includes(String(n))))'),true)
assert.equal(get("Object.values(scholarship48).every(([src])=>sources42[src])"),true)
assert.equal(get('Array.from({length:8},(_,i)=>i+523).concat([1005,1006,1007,1008,1009,1010]).every(i=>forItem44.has(i))'),true)
assert.equal(get("episodes47.some(e=>e.s===2&&e.j===1&&e.ids.includes(1023))"),true)
console.log('Atlas 4.12 chronology and attribution checks passed')
assert.equal(data.length,1031)
assert(data.every((_,i)=>links[i]?.length))
assert.equal(get('times44.filter(e=>e.episode48).length'),24)
assert.equal(get("times44.filter(e=>e.a===3&&e.kind48==='range'&&matchesYear48(e,300,'')).length"),2)
assert.equal(get('Object.keys(timeContext49).length'),59)
assert.equal(times44[1565].source,'D4')
assert.equal(get('isScreen42(1029)'),false)
assert.equal(get('Object.keys(chronology410).length'),30)
assert.equal(get('Object.keys(chronology410).every(i=>historicalLinks410[i]&&scholarship48[i]&&timeContext49[i])'),true)
assert.equal(get('portraits410.length'),16)
assert.equal(get('episodes47.every(e=>e.frames.length&&e.frames.every(([i,w,n,k])=>cast43[i].some(r=>r[2]===k&&r[0])))'),true)
assert.equal(get('episodes47.every(({s,j},n)=>episodeCode410(clean("فصل "+asFa(s+1)+" قسمت "+asFa(j+1)))===n+1)'),true)
assert.equal(get('times44[815].source'),"TS410")
assert.equal(get('times44[815].day46'),317)
assert.equal(get('merged47[822]'),886)
assert.equal(get('times44[130].ids.includes(100)&&times44[1536].ids.includes(100)'),true)
assert.equal(get('times44.some(e=>e.ids.includes(805)&&e.year===830&&e.end48===913&&e.kind48==="range")'),true)
console.log('4.12 episode frames, references, chronology and date precision OK')

assert.equal(get('tours411.length'),51)
assert.equal(get('tours411.flatMap(r=>r.stations).length'),294)
assert.equal(get('new Set(tours411.flatMap(r=>r.stations.map(s=>s.key))).size'),294)
for(const r of get('tours411')){
 webp('img/'+r.art);webp('thumb/'+r.art)
 assert(r.src.length&&r.src.every(k=>sources42[k]),r.name)
 assert(r.ev.length&&r.ev.every(k=>times44[k].tours411.includes(r.id)),r.name)
 assert(r.party.every(n=>ids43.includes(n)),r.name)
 assert(r.steps.every(([n])=>get('charts['+r.map+'].points.some(p=>p[0]==='+n+')')),r.name)
}
assert.equal(get('Object.keys(studies411).every(i=>scholarship48[i]&&historicalLinks410[i]&&timeContext49[i])'),true)
assert.equal(get('films411.length'),18)
assert.equal(get('credits411.length'),24)
for(let n=0;n<16;n++)webp('cinema/p'+n)
for(let n=0;n<24;n++)webp('cinema/e'+n)
assert(ids43.every(n=>data[n][4].length>=25))
console.log('51 journeys, 294 stops, 18 productions, 24 episodes and 613 profiles verified')
assert.equal(get('Object.keys(briefs412).length'),111)
assert(ids43.every(i=>data[i][4].length>=35))
assert.deepEqual(get('tours411[0].ev'),[762,790,771])
assert(get('times44[1060].present410.includes(113)&&forItem44.get(113).includes(1060)'))
assert(get('tours411[36].stations.every((s,k)=>s.party.includes(150)===(k>=4))'))
for(const r of get('tours411')){
 assert.deepEqual(r.ev,r.stations.flatMap(s=>s.ev))
 for(const s of r.stations){
  webp('thumb/'+s.art)
  assert(s.src.length&&s.src.every(k=>sources42[k]))
  assert(s.party.every(i=>bios[i]))
 }
}
for(const [k,t,u] of get('Object.values(stills412).flat()')){webp('cinema/'+k);assert(t&&u)}
assert(get('films411.every(f=>Object.values(f.cast).every(n=>talents412.some(t=>t[0]===n)))'))
assert(get("!validShelf411({'film-unknown':1})&&!validShelf411({'film-hunt':3})&&validShelf411({'best-0':10,'journey-0':0,'film-rings':1,'episode-1':3})"))
console.log('4.12 station art, sources, progress schema, history and credits passed')
