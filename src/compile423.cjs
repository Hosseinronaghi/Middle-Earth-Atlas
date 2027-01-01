const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const ctx=vm.createContext({window:{addEventListener(){}},navigator:{userAgent:'test'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})})
for(const [,f] of read('src/template423.html').matchAll(/<script src="([\w.-]+)/g)){
 let s=read('web/'+f)
 if(f==='app.js')s=s.replace(/^theme\(document[^]*?let archiveList=/m,'let archiveList=').split('if(window.quick420)')[0]
 vm.runInContext(s,ctx,{filename:f})
}
process.stdout.write(vm.runInContext("JSON.stringify({tales413,lives418,books413,terms418,sets:[[...newLives421],[...newLives422],[...newLives423]]})",ctx))
