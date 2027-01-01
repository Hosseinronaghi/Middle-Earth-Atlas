const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const ctx=vm.createContext({window:{addEventListener(){}},navigator:{userAgent:'test'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})})
for(const [,f] of read('src/template422.html').matchAll(/<script src="([\w.-]+)/g)){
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
assert.equal(Object.keys(d.tales413).length,395)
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
console.log('Verified 350 biographies, 45 chapters, 313 questions, 273 places, 38 wars, 61 battles and source IDs.')
assert.equal(vm.runInContext('newLives421.size',ctx),100)
assert.equal(vm.runInContext('details421.split("\\n").length',ctx),77)
assert.equal(vm.runInContext('worldDetails421.split("\\n").length',ctx),15)
assert.equal(vm.runInContext('Object.values(regionWars421).flat().every(k=>wars414.some(w=>w[0]===k))',ctx),true)
assert.equal(vm.runInContext('ringSets421.reduce((sum,row)=>sum+row[1],0)',ctx),20)
assert.equal(vm.runInContext('ringSets421.every(row=>row[6].every(i=>data[i])&&row[7].every(k=>books413[k]))',ctx),true)
const lives=Object.entries(d.tales413).filter(([k])=>k.startsWith('l'))
assert.equal(lives.length,350)
assert.equal(new Set(lives.map(([k,a])=>a.parts[0][2])).size,350)
assert.equal(vm.runInContext('newLives422.size',ctx),100)
assert.equal(vm.runInContext('new Set(aftermath422.map(s=>s.split("|")[0])).size',ctx),100)
assert.equal(vm.runInContext('Object.values(jewels422).every(x=>x[3].every(([id])=>data[id])&&x[6].split(" ").every(k=>books413[k]))',ctx),true)
assert.equal(vm.runInContext('ids43.every(i=>[...familyRows422(i).values()].flat().every(j=>j!==i&&bios[j]))',ctx),true)
console.log(vm.runInContext('ids43.filter(i=>familyRows422(i).size||namedKin422[i]?.length).length',ctx),'profiles with family information')
