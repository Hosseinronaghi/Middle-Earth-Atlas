const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const ctx=vm.createContext({window:{addEventListener(){}},navigator:{userAgent:'test'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})})
for(const [,f] of read('src/template424.html').matchAll(/<script src="([\w.-]+)/g)){
 let s=read('web/'+f)
 if(f==='navigation424.js')continue
 if(f==='app.js')s=s.replace(/^theme\(document[^]*?let archiveList=/m,'let archiveList=').split('atlasRoute=routes424()')[0]
 vm.runInContext(s,ctx,{filename:f})
}
process.stdout.write(vm.runInContext("JSON.stringify({sections,entries:data.map(d=>d.slice(0,5)),ages:timeNames44,ethics:directions423,thoughts:thoughts423.map(r=>r[0]),wars:wars414.map(w=>[w[0],w[2]]),films:films411.map(f=>[f.key,f.fa||f.title||f.name]),journeys:tours411.map(r=>[r.id,r.name]),tales413,lives418,books413,terms418,sets:[[...newLives421],[...newLives422],[...newLives423]]})",ctx))
