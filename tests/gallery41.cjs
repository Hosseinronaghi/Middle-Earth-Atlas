const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']})
 try{
 const p=await b.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,offline:true})
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('file://'+path.resolve(process.argv[2]||'web','index.html')+'#home')
 await p.locator('.faceIntro').tap()
 await p.locator('#origin').waitFor()
 const count=async n=>assert.equal(await p.evaluate(()=>archiveList.length),n)
 await count(593)
 const select=async name=>p.locator('#filters').getByRole('button',{name,exact:true}).click()
 await select('برداشت از کتاب');await count(586)
 await select('برداشت از اقتباس');await count(7)
 await select('همه');await count(2506)
 await p.selectOption('#origin','اطلس ۴.۱ · هوش مصنوعی');await count(593)
 await p.fill('#q','Celebrian');await count(1)
 await p.fill('#q','');await p.selectOption('#origin','')
 await select('تصویرسازی اطلس');await p.selectOption('#work','دو برج')
 assert(await p.evaluate(()=>archiveList.length>0&&archiveList.every(k=>photos[k][0]==='دو برج')))
 await select('تصویرسازی اطلس');await count(593)
 await p.locator('.faceCard>button').first().tap()
 await p.locator('dialog img').evaluate(el=>{
   for(let [name,x] of [['touchstart',50],['touchend',190]]){
    let pt=new Touch({identifier:0,target:el,clientX:x,clientY:100})
    el.dispatchEvent(new TouchEvent(name,{bubbles:true,touches:name==='touchstart'?[pt]:[],changedTouches:[pt]}))
   }
 })
 assert.equal(await p.evaluate(()=>at),1)
 await p.keyboard.press('Escape')
 const stats=await p.evaluate(()=>{
 let errors=[],n=0
 for(let j=0;j<atlasKeys.length;j+=4){
  let ids=atlasKeys.slice(j,j+4).map(k=>atlasFaces[k])
  if(ids.length===1)ids.push(0)
  compareFour(ids.join(','))
  let pic=Array.from(main.querySelectorAll('.portraitBtn img'),im=>im.getAttribute('src'))
  if(ids.some((i,z)=>pic[z]!=='thumb/face'+i+'.webp'))errors.push(ids)
  n++
 }
 return [n,errors]
 })
 assert.deepEqual(stats,[149,[]]);assert.deepEqual(errors,[])
 console.log('PASS 593 characters in 149 compared groups, 586 literary and 7 adaptation-only illustrations, swipe, source selector and film filter.')
 }finally{await b.close()}
})().catch(e=>{console.log(e);process.exitCode=1})
