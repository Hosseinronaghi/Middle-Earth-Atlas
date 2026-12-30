const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm')
const source=n=>fs.readFileSync('web/'+n+'.js','utf8')
const {a,b,ws}=vm.runInNewContext(source('tales413')+'\n'+source('library414')+'\n'+source('wars414')+'\n;({a:tales413,b:books413,ws:wars414})',{data:Array.from({length:1031},()=>['','name']),features:{}})
assert.equal(Object.keys(a).length,70)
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
assert.equal(lives,50);assert.equal(worlds,20)
for(let i=1;i<=20;i++)assert.ok(a['w'+i])
assert.equal(new Set(ws.map(w=>w[0])).size,ws.length)
assert.ok(ws.some(w=>w[0]==='rohirrim'&&w[8].includes(988)&&w[8].includes(989)))
for(const i of [86,...Array.from({length:12},(_,i)=>564+i),...Array.from({length:45},(_,i)=>960+i)])assert.ok(ws.some(w=>w[8].includes(i)),i)
for(const w of ws)assert.ok(w[9].split(' ').every(k=>b[k]))
console.log({lives,worlds,words,wars:ws.length})
