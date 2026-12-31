const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm')
const source=n=>fs.readFileSync('web/'+n+'.js','utf8')
const {a,b,ws,campaigns415,sides415,places415,eventNotes415,qa415}=vm.runInNewContext(source('tales413')+'\n'+source('library414')+'\n'+source('wars414')+'\n'+source('edition415')+'\n'+source('atlas415').replace('edit416()','').replace('edit417()','').split('function exportReader415')[0]+'\n;({a:tales413,b:books413,ws:wars414,campaigns415,sides415,places415,eventNotes415,qa415})',{data:Array.from({length:1031},()=>['','name']),features:{},milestones:[]})
assert.equal(Object.keys(a).length,80)
let lives=0,worlds=0,words=0
for(const [k,v]of Object.entries(a)){
 assert.ok(v.name&&v.parts.length>=5)
 for(const [,h,p,rs]of v.parts)assert.ok(h&&p&&rs.length&&rs.every(r=>b[r]),k)
 if(/^l\d+$/.test(k)){
  const i=+k.slice(1)
  lives++
  assert.ok(v.readAlong.every(x=>a[x]&&x!==k),k)
  assert.ok(Object.entries(a).some(([w,z])=>w[0]==='w'&&z.ids.includes(i)),k)
  assert.ok(fs.existsSync('web/img/face'+i+'.webp'))
  if(![98,99,101,689,730].includes(i))assert.ok(fs.existsSync('web/img/story'+i+'.webp'))
  words+=v.parts.reduce((n,p)=>n+p[2].split(/\s+/).length,0)
 }else{assert.ok(v.path.length>=3);worlds++}
}
assert.equal(lives,50);assert.equal(worlds,30)
for(let i=1;i<=30;i++)assert.ok(a['w'+i])
assert.equal(new Set(ws.map(w=>w[0])).size,ws.length)
assert.ok(ws.some(w=>w[0]==='rohirrim'&&w[8].includes(988)&&w[8].includes(989)))
for(const i of [86,...Array.from({length:12},(_,i)=>564+i),...Array.from({length:45},(_,i)=>960+i)])assert.ok(ws.some(w=>w[8].includes(i)),i)
for(const w of ws)assert.ok(w[9].split(' ').every(k=>b[k]))
console.log({lives,worlds,words,wars:Object.keys(campaigns415).length})

assert.equal(qa415.length,198)
assert.equal(Object.keys(campaigns415).length,38)
assert.equal(Object.keys(eventNotes415).length,61)
assert.equal(Object.keys(places415).length,32)
for(const k in a){
 const v=a[k]
 assert.equal(new Set(v.anchors).size,v.parts.length,k)
 if(k.startsWith('l'))assert.ok(v.coreCount>4&&v.parts.slice(0,v.coreCount).every((_,i)=>!v.origins[i]))
}
for(const [k,parts] of Object.entries(campaigns415)){
 assert.equal(sides415[k].length,2)
 assert.ok(parts.length>=2 && parts.every(([h,p])=>h&&p))
}
for(const [, [k,ids,p]]of Object.entries(eventNotes415))assert.ok(sides415[k]&&p&&ids.length)
for(const f of ['atlas415','wars414','book413','app','atlas414','edition415'])new vm.Script(source(f))
