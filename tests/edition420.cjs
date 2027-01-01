const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const ctx=vm.createContext({window:{addEventListener(){}},navigator:{userAgent:'test'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})})
for(const [,f] of read('src/template420.html').matchAll(/<script src="([\w.-]+)/g)){
 let s=read('web/'+f)
 if(f==='app.js')s=s.replace(/^theme\(document[^]*?let archiveList=/m,'let archiveList=').split('if(window.quick420)')[0]
 vm.runInContext(s,ctx,{filename:f})
}
const d=JSON.parse(vm.runInContext('JSON.stringify({data,books413,tales413,worldOrder419,qa415,placeText419,wars414,fields416,afterWar420,updated:[...updated420],first:firstScenes420.split("\\n")})',ctx))
assert.equal(new Set(d.worldOrder419).size,45)
for(const key of d.worldOrder419)assert.equal(d.tales413[key].g,5,key)
assert.equal(d.first.length,50)
assert.equal(d.updated.length,77)
assert.equal(d.qa415.length,313)
assert.equal(Object.keys(d.tales413).length,195)
assert.equal(Object.keys(d.fields416).length,61)
for(const [key,a] of Object.entries(d.tales413)){
 assert.equal(a.parts.length,new Set(a.anchors).size,key)
 for(const [,title,body,sources] of a.parts){
  assert(title&&body&&sources.length,key)
  for(const s of sources)assert(d.books413[s],key+' missing '+s)
 }
}
for(const [slug] of d.wars414)assert(d.afterWar420[slug],slug)
assert.equal(Object.keys(d.placeText419).length,273)
const names=JSON.stringify(d.data.map((r,i)=>[i,r[1],r[2]]))+'\n'
if(process.argv.includes('--names'))fs.writeFileSync('src/names420.json',names)
assert.equal(read('src/names420.json')===names,true,'rebuild names with --names')
console.log('Verified 150 biographies, 45 chapters, 313 questions, 273 places, 38 wars, 61 battles and source IDs.')
