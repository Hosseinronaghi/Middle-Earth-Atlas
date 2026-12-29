// Read the same files, in the same order, as the WebView. No network required.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../web'),read=f=>fs.readFileSync(path.join(root,f),'utf8')
const globals={window:{addEventListener(){}},navigator:{userAgent:'build'},document:{addEventListener(){},documentElement:{style:{setProperty(){}}},getElementById(){return {addEventListener(){}}}},matchMedia:()=>({matches:false})}
const ctx=vm.createContext(globals)
for(const [,f] of read('index.html').matchAll(/<script src="([\w.-]+)"/g)){
 let s=read(f)
 if(f==='app.js')s=s.replace(/^theme\(document[^]*?let archiveList=/m,'let archiveList=').split('reindex();buildIndexes();boot();')[0]
 vm.runInContext(s,ctx,{filename:f})
}
const result=vm.runInContext(`reindex();buildIndexes(); JSON.stringify({shots:Object.fromEntries(Object.keys(bios).map(i=>[i,[0,1,2].map(j=>screenKey(+i,j))])),notes42,kin42,screens42,data,photos,photoIndex,profiles:data.map((d,i)=>byId(i)),catalogInfo,topics,verified,artist,essays,gear,bios,wiki,battles,relics,charts,trips,tripParty,quotes,sources,ages,events4,readings,families,sections,stories,milestones,cast,aliases,bookNames:data.map((d,i)=>bookOf(i)),mapSvg:charts.map((c,i)=>relief(i))})`,ctx)
process.stdout.write(result)
