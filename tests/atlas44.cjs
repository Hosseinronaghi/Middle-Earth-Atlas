// Set SITE to a local HTTPS or loopback directory ending in a slash.
const pw=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const engine=process.argv[2]||'chromium',site=process.env.SITE||'http://localhost:8104/'
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{})
 try{
 const c=await browser.newContext(),p=await c.newPage(),errors=[]
 p.setDefaultTimeout(15000);p.on('pageerror',e=>{console.log(e.message.slice(0,184));errors.push(e.message)})
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.goto(site);await p.waitForSelector('.editions44')
 const audit=await p.evaluate(()=>{
 const stats={entries:data.length,people:ids43.length,images:keys.length,stills:Object.keys(credits43).length,actors:Object.keys(actors43).length,cast:Object.keys(cast43).length,faces:atlasKeys.length,lands:placeIds44.length,noArea:placeIds44.filter(i=>!zones44[i]),histories:Object.keys(landbook43).length,tree:families.length,missingRelations:ids43.filter(i=>!edges43[i]),timeline:times44.length,life:ids43.filter(i=>!forItem44.has(i)),season3:Object.keys(cast43).filter(i=>cast43[i].some(r=>r[1].includes('8'))).length}
 const bad=[]
 for(let i=0;i<data.length;i++){try{
  const result=card(i,true)+entry43(i)+dossier(i)+panelPhotos(i)
  if(result.includes('undefined')||result.includes('[object Object]'))bad.push([i,result.match(/.{0,40}(?:undefined|\[object Object\]).{0,35}/)?.[0]])
 }catch(e){bad.push([i,e.message.slice(0,80)])}}
 return {stats,bad:bad.slice(0,7),total:bad.length}
 })
 console.log(JSON.stringify(audit))
 const go=async h=>{await p.evaluate(v=>{location.hash=v;route()},h);await p.waitForTimeout(95)}
 if(engine==='chromium'){
 const session=await c.newCDPSession(p)
 await session.send('Page.enable');console.log(await session.send('Page.getInstallabilityErrors'))
 }
 for(const width of [360,768,1440,320]){
  await p.setViewportSize({width,height:850})
  for(const h of ['home','item/96','item/0','item/1019','people','actors','actors/jason','item/451','compare/96,1018,1012,1014','time/3,3019','time/i1','time/e1','network/1015','tree/48','settings','saved','atlas/0,-1']){
   await go(h)
   const issue=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,main.innerText.length])
   assert(issue[0]<=1&&issue[1]>=5,'layout '+width+' '+h+' '+issue)
   if(engine==='chromium'&&process.env.SCREEN&&((width===360&&['home','time/3,3019','item/96'].includes(h))||(width===1440&&h==='home')))await p.screenshot({path:process.env.SCREEN+'/'+width+h.replace('/','_')+'.png'})
  }
  console.log('width',width)
 }
 assert.deepEqual(errors,[])
 assert.equal(audit.total,0);assert.deepEqual(audit.stats.life,[]);assert.deepEqual(audit.stats.noArea,[]);assert.deepEqual(audit.stats.missingRelations,[])
 assert(await p.evaluate(()=>placeIds44.every(i=>forItem44.has(i))&&reigns44.every(r=>r[3]!==undefined&&r[1]<=r[2])))
 await go('compare/96,1')
 assert.equal(await p.locator('#c1').inputValue(),'96')
 assert(await p.evaluate(()=>state43(166,'ta')==='زنده'&&bios[1][4]===bios[202][4]&&duration43(14)==='۲۵۳ سال'&&duration43(28)==='۱۲۰ سال'))
 await go('people')
 assert(await p.evaluate(()=>{refined43={tv:'8',era:'sa'};return accepts43(36)&&accepts43(232)&&!accepts43(10)}))
 await go('time/3,3019')
 assert((await p.locator('#watch44').innerText()).includes('فرمانروایان'))
 await go('settings')
 await p.waitForSelector('#basic44:not(:disabled)')
 await p.click('#basic44');await p.click('#pause44');await p.waitForFunction(()=>document.getElementById('offlineResult').innerText.includes('متوقف'))
 console.log('pause passed')
 await go('item/96')
 await p.waitForFunction(()=>!!document.querySelector('.faceCover img')?.naturalWidth)
 if(engine==='webkit'&&process.env.ATLAS_TEST_SERVER_PID){process.kill(+process.env.ATLAS_TEST_SERVER_PID,'SIGTERM');await p.waitForTimeout(450)}else await c.setOffline(true)
 await p.reload({waitUntil:'domcontentloaded'})
 await p.waitForSelector('.portrayals43')
 await p.waitForFunction(()=>!!document.querySelector('.faceCover img')?.naturalWidth)
 console.log(engine,'PASS')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(-810));process.exitCode=1})
