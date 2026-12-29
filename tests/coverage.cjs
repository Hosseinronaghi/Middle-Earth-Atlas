const {chromium}=require('playwright'),path=require('path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..'),url='file://'+root+'/web/index.html'
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']})
 try{
 for (const width of [360,1366]){
 const p=await browser.newPage({viewport:{width,height:860},hasTouch:width<600,isMobile:width<600})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 assert(await p.evaluate(()=>[...document.fonts].every(f=>f.status==='loaded')))
 const summary=await p.evaluate(()=>{
 let bad=[]
 const markup=document.createElement('template')
 for (const [i,d] of data.entries()){
  detail(i)
  if(main.querySelector('h1')?.innerText!==d[1]||/undefined|NaN/.test(main.textContent))bad.push(i)
  if(d[0]==='شخصیت'&&!main.querySelector('.dossier a[href*="wikipedia.org"]'))bad.push('wiki'+i)
  for(let a of main.querySelectorAll('a[href^="#item/"]'))if(!data[Number(a.hash.split('/')[1])])bad.push(a.hash)
  for(let image of main.querySelectorAll('img'))if(!photos[image.src.split('/').pop().split('.')[0]])bad.push(image.src)
  if(main.scrollWidth>main.clientWidth+1)bad.push('overflow '+i)
 }
 for(const k of keys){
  markup.innerHTML=review(k)
  if(!markup.content.querySelector('img[alt]')||!markup.content.querySelector('.subjects a')||/NaN|undefined/.test(markup.content.textContent))bad.push(k)
 }
 for(let j=0;j<families.length;j++){
  features.tree[3](String(j));if(!document.querySelector('#kin')||document.querySelectorAll('#kin a').length!==new Set(families[j][1].flat(2)).size)bad.push('tree '+j)
 }
 if(new Set(events4.filter(e=>e.cat==='نبرد').map(e=>e.i)).size!==Object.keys(battles).length)bad.push('battle')
 return {records:data.length,gallery:keys.length,families:families.length,errors:bad}
 })
 assert.deepEqual(summary.errors,[])
 await p.goto(url+'#atlas/0,-1')
 await p.locator('[data-x="0"]').click()
 for(const id of [51,443,51]){
 const m=p.locator('.mark[href="#atlas/0,-1,0,'+id+'"]')
 if(width<600)await m.tap();else await m.click()
 await p.waitForSelector('.focus a[href="#item/'+id+'"]')
 }
 await p.goto(url+'#atlas/1,14,4')
 assert.equal(await p.locator('.waypoints .here b').textContent(),'۵')
 await p.goto(url+'#atlas/3,24,0')
 await p.locator('#play').click()
 await p.waitForSelector('.focus a[href="#item/443"]')
 await p.locator('#play').click()
 await p.locator('#expand').click()
 await p.locator('.steps a').last().click()
 await p.waitForSelector('.fullmap .focus a[href="#item/620"]')
 await p.keyboard.press('Escape')
 await p.waitForSelector('.fullmap',{state:'detached'})
 assert.deepEqual(errors,[])
 console.log('PASS Chromium',width,JSON.stringify(summary),'pin hits, repeated stop, autoplay, full map')
 await p.close()
 if(!require('fs').existsSync(root+'/guide/index.html'))continue
 const off=await browser.newPage({javaScriptEnabled:false,viewport:{width,height:820}})
 for(const key of ['index','entry-21','map-6','gallery-2','people','entry-689','age-3','quotes-7']){
  await off.goto('file://'+root+'/guide/'+key+'.html')
  assert.equal(await off.locator('h1').count(),1)
  assert.equal(await off.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,key)
  if(key==='index')assert.equal(await off.locator('.tiles a b').first().isVisible(),true)
 }
 console.log('PASS static reading sample, JavaScript disabled',width)
 await off.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
