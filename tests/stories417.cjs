const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const text=f=>fs.readFileSync('web/'+f+'.js','utf8')
const scripts=['tales413','library414','wars414','edition415','lore416','atlas416','lore417','atlas417'].map(text).concat(text('atlas415').split('function exportReader415')[0])
const {a,b,ws,sides415,places415,eventNotes415,qa415,fields416,scenes416,geography416,newLives416}=vm.runInNewContext(scripts.join('\n;')+'\n;({a:tales413,b:books413,ws:wars414,sides415,places415,eventNotes415,qa415,fields416,scenes416,geography416,newLives416})',{data:Array.from({length:1031},()=>['','name']),features:{},milestones:[],window:{addEventListener(){}}})
const count=x=>Object.keys(x).length
assert.equal(count(a),103)
assert.equal(count(scenes416),50)
assert.equal(count(newLives416),15)
assert.equal(count(geography416),40)
assert.equal(count(places415),231)
assert.equal(count(fields416),61)
assert.equal(count(eventNotes415),61)
assert.equal(count(sides415),38)
assert.equal(qa415.length,221)
let words=0
for(const [k,v]of Object.entries(a)){
 assert.equal(new Set(v.anchors).size,v.parts.length,k)
 if(k.startsWith('l')){
  assert(v.coreCount>=4&&v.parts.slice(0,v.coreCount).every((p,j)=>!v.origins[j]))
  assert(v.readAlong.every(n=>a[n]&&n!==k))
  assert(Object.entries(a).some(([key,c])=>key.startsWith('w')&&c.ids.includes(+k.slice(1))))
  if(v.pre416)assert(v.pre416.every(anchor=>v.anchors.includes(anchor)))
  assert(v.parts.slice(0,v.coreCount).some(p=>p[0]===1),k)
  assert(v.parts.slice(0,v.coreCount).filter(p=>!p[0]).reduce((n,p)=>n+p[2].trim().split(/\s+/).length,0)>=250,k)
  assert(v.before417.every(z=>v.anchors.includes(z)))
  words+=v.parts.slice(0,v.coreCount).reduce((sum,p)=>sum+p[2].split(/\s+/).length,0)
 }else {assert(v.term417[0]&&v.term417[1],k);assert(new Set(v.parts.map(p=>p[3].join())).size>1,k)}
 for(const [kind,h,p,refs] of v.parts)assert(h&&p&&refs.length&&refs.every(r=>b[r]),k)
}
for(const [i,[teams,start,middle,end,refs,adj]]of Object.entries(fields416)){
 assert(teams.length===2&&teams.every(t=>t[0]&&t[1].length))
 assert(start&&middle&&end&&refs.every(r=>b[r])&&adj.every(j=>Number.isInteger(j)&&j>=0&&j<1034))
 for(const [,members] of teams)for(const [id,role] of members)assert(role&&(id===null||Number.isInteger(id)&&eventNotes415[i][1].includes(id)))
}
for(const f of ['book413','app','atlas414','atlas415','atlas416','wars414'])new vm.Script(text(f))
console.log('73 lives:',words,'dedicated words including questions. 30 chapters, 61 fields, 159 new place essays. OK')
