const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'../web')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']})
 try{
 const page=await browser.newPage({viewport:{width:390,height:850},hasTouch:true,isMobile:true})
 const errors=[]
 page.on("console",m=>console.log(m.text()))
 page.on('pageerror',e=>errors.push(e.message))
 const site=process.env.SITE||'http://localhost:8104/'
 await page.goto(site)
 await page.evaluate(async()=>{await navigator.serviceWorker.ready}); await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
 await page.goto(site+'#settings')
 await page.click('#download')
 await page.waitForFunction(()=>document.querySelector('#offlineResult').innerText.includes('نسخهٔ کامل'),null,{timeout:210000})
 const stats=await page.evaluate(async()=>{
  let cache=await caches.open((await caches.keys())[0])
  let files=await cache.keys();console.log(await caches.keys(),await navigator.storage.estimate(),files.length)
  let invalid=[]
  for(let n=0;n<files.length;n+=10)await Promise.all(files.slice(n,n+10).map(async r=>{if(!r.url.endsWith('.webp'))return;try{let img=await createImageBitmap(await (await cache.match(r)).blob());img.close()}catch(e){invalid.push(r.url)}}))
  return [files.length,files.filter(r=>r.url.endsWith('.webp')).length,invalid]
 })
 console.log('Cached files and decoded images',stats); assert.equal(stats[1],2*fs.readdirSync(root+'/img').length+fs.readdirSync(root+'/actors').length);assert.equal(stats[2].length,0)
 await page.goto(site);await page.context().setOffline(true)
 await page.reload()
 await page.locator('.journeys a').first().tap()
 await page.waitForSelector('#terrain')
 await page.goto(site+'#archive')
 await page.locator('.archive button').first().tap()
 await page.waitForFunction(()=>document.querySelector('dialog img')?.naturalWidth>0)
 console.log('Offline reload, map and gallery PASS')
 const consistency=await page.evaluate(()=>{
  let bad=[]
  data.forEach((d,i)=>{if(!d[1]||!d[2]||!d[4]||!byId(i).every(k=>photos[k]))bad.push(i);card(i)})
  quotes.forEach(([s,n,f,e,source],j)=>{if(!stories[s]||(!data[n]&&n!==-1)||!f||!e||!sources[source])bad.push('q'+j);quote(j)})
  for(let t of trips)for(let [i] of t.steps)if(!charts[t.map].points.some(p=>p[0]===i))bad.push(t.name)
  return {bad,records:data.length,photos:keys.length,characters:data.filter(d=>d[0]==='شخصیت').length,places:data.filter(d=>d[0]==='مکان').length,quotes:quotes.length,families:families.length,maps:charts.length,trips:trips.length}
 })
 console.log(consistency);assert.deepEqual(consistency.bad,[]);assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
