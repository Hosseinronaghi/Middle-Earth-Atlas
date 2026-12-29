const {chromium}=require('playwright'),assert=require('assert/strict'),path=require('path')
const file='file://'+path.resolve(process.argv[2]||'web','index.html');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']})
try{
for(let width of [360,1280,320]){
 const p=await browser.newPage({viewport:{width,height:815},isMobile:width<600,hasTouch:width<600,offline:true})
 const errors=[],failed=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>{if(!r.failure().errorText.includes('ABORTED'))failed.push(r.url())})
 p.setDefaultTimeout(6000)
 async function go(page){await p.goto(file+'#'+page);await p.waitForTimeout(100);assert.deepEqual(errors,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page+' overflow')}
 await go('item/209')
 assert.equal(await p.locator('.faceCover img').count(),1)
 await p.locator('.faceCover button').first().click()
 assert((await p.locator('dialog').innerText()).includes('هوش مصنوعی'))
 await p.locator('[aria-label="بعدی"]').click()
 assert((await p.locator('dialog img').getAttribute('src')).includes('za208_0'))
 await p.keyboard.press('Escape')
 await go('compare/209,210,134,269')
 assert.equal(await p.locator('.portraitBtn').count(),4)
 assert.equal(await p.locator('.matrix img[src*="zb42_0"]').count(),1)
 if(process.env.SNAP)await p.screenshot({path:'/tmp/compare'+width+'.jpg'})
 await p.locator('.portraitBtn').first().click();await p.keyboard.press('Escape')
 await go('archive/portraits')
 assert.equal(await p.evaluate(()=>archiveList.length),593)
 await p.locator('#loadMore').click();assert.equal(await p.locator('#results article').count(),48)
 await p.fill('#q','Erendis');assert.equal(await p.locator('#results .card').count(),1)
 await p.locator('.faceCard .save').click()
 assert(await p.evaluate(()=>saved.has('pface209')))
 await p.fill('#q','');await p.locator('.faceCard>button').first().click()
 assert.equal(await p.evaluate(()=>slides.length),593)
 await p.keyboard.press('ArrowRight')
 assert.equal(await p.evaluate(()=>at),592)
 await p.keyboard.press('Escape')
 await go('archive')
 if(process.env.SNAP)await p.screenshot({path:'/tmp/gallery'+width+'.jpg'})
 await p.getByRole('button',{name:'۶۰۰ تصویر نسخهٔ ۳',exact:true}).click();assert.equal(await p.evaluate(()=>archiveList.length),600)
 await go('compare/113,114')
 assert.equal(await p.locator('.portraitBtn img').count(),2)
 await go('tree/0,134');assert(await p.locator('img[src*="face134."]').count())
 await go('people')
 if(process.env.SNAP)await p.screenshot({path:'/tmp/people'+width+'.jpg'})
 const audit=await p.evaluate(()=>{
 let people=data.flatMap((r,i)=>r[0]==='شخصیت'?[i]:[]),bad=[]
 for(const i of people){
 let k=byId(i)[0]
 if(k!=='face'+i || photoIndex[i][0]!==k || !mediaTerms[k].includes(clean(data[i][2]))||!primaryRow(i).includes(k+'.webp')||catalogInfo[k][0]!==i||!validKey('p'+k))bad.push(i)
 }
 return {people:people.length,photos:keys.length,portraits:new Set(atlasKeys).size,problems:bad}
 })
 assert.deepEqual(audit,{people:593,photos:2506,portraits:593,problems:[]})
 await go('settings')
 await p.evaluate(()=>restoreAtlas(JSON.stringify({format:'atlas-4',saved:['i209','p0r','q1'],watched:[1],recent:[134],size:1.16,protect:false,theme:'dark',auto:false})))
 await p.waitForFunction(()=>typeof desk43==='object'&&typeof route==='function'&&document.getElementById('backup')&&saved.has('i209'))
 const backup=await p.evaluate(()=>JSON.parse(archivePrefs()))
 assert.deepEqual(backup.saved,['i209','p0r','q1']);assert.deepEqual(backup.recent,[134]);assert.equal(backup.theme,'dark')
 await p.evaluate(()=>{saved.clear();savePref('saved',[])})
 assert.deepEqual(errors,[]);if(!process.env.PARTIAL)assert.deepEqual(failed,[])
 console.log('PASS',width,JSON.stringify(audit),'gallery, search, modal, comparison, tree, bookmark, legacy backup',failed.length)
 await p.close()
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
