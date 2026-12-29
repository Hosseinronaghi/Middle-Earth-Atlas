const {chromium}=require('playwright'),assert=require('assert'),path=require('path')
let stage=Number(process.argv[2]||30),url=process.env.SITE||'file://'+path.resolve(__dirname,'../web/index.html')
async function run(browser,w){
 const mobile=w<800,ctx=await browser.newContext({viewport:{width:w,height:mobile?810:900},isMobile:mobile,hasTouch:mobile}),p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.setDefaultTimeout(3600)
 const click=async s=>{let el=p.locator(s).first();await (mobile?el.tap():el.click())}
 const check=async()=>{await p.waitForTimeout(55);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('main').innerText.length>8),p.url()+' overflow '+w);assert.deepEqual(errors,[])}
 const go=async k=>{await p.goto(url+'#'+k);await check()}
 const count=async s=>p.locator(s).count()
 await go('home');await click('#mode');await go('people');assert.equal(await count('#results article'),24);await click('#loadMore');assert.equal(await count('#results article'),48)
 for(let [k,v] of [['people','Fingolfin'],['people','فینگولفین'],['places','Pelargir'],['places','پلارگیر']]){await go(k);await p.fill('#q',v);await check();assert(await count('#results article')>=1);await click('.pad h3 a');await check()}
 await go('people/shared');await check();await go('stories');await click('summary');await check()
 if(stage>=22){await go("compare");await click(".picks a:nth-child(3)");await check();await p.selectOption("#c2","9");await check();assert.equal(await count(".duo img"),7);assert.equal(await count(".portraitBtn img"),2);await click(".duo button");await p.keyboard.press("Escape")}
 if(stage>=23){await go("tree");for(let i=0;i<12;i++){await go("tree/"+i);assert(await count(".branch")>=3);await click(".branch a");await check();assert(await count(".node.chosen")>0)}}
 if(stage>=24){
 await go("time");assert(await count(".timeline article")>=30)
 for(let i=0;i<6;i++){await go("atlas/"+i+",-1");assert(await count(".mark")>=10);await click("[data-x='1']");await click("[data-x='0']");await click(".mark");await check();await p.selectOption("#journey",String(i));await check();await click(".steps a:last-child");await check();assert(p.url().endsWith(",1"))}
 }
 if(stage>=25){await go("world");for(let b of await p.locator("#filters button").all()){await b.click();await check();assert(await count("#results article")>0)}}
 if(stage>=26){
 await go("quotes");assert.equal(await p.evaluate(()=>quotes.length),100)
 await p.fill("#q","فرودو");await check();assert(await count(".quote")>0)
 await go("archive");assert(await p.evaluate(()=>Object.keys(photos).length>=1500))
 await p.selectOption("#work","دو برج");await click(".archive.card button");await p.keyboard.press("ArrowLeft");await check();await p.keyboard.press("Escape");await p.selectOption("#work","")
 }
 if(stage>=30){
  await go("home");await click("#menu");await click("nav a[href='#settings']");await check()
  await p.selectOption("#textScale","1.32");await click("#guard");await go("atlas");await click("[data-action=unlock]");await check()
  await go("people");await p.fill("#q","Mithrandir");assert.equal(await count(".spoiler"),1)
  await click(".save");await go("saved");await click("[data-action=unlock]");await check()
  await go("settings");await click("#guard");await go("saved");assert.equal(await count(".card"),1);await click(".save")
  await go("road");await check();await go("item/0");await check();await p.reload();assert.equal(await p.evaluate(()=>fontScale),1.32)
  await go("search/Elendil");await check()
  await go("archive");await click(".archive.card .save");await go("saved");await click(".archive.card button");await p.keyboard.press("Escape");await check()
  await go("quotes");await click(".quote .save");await go("saved");assert.equal(await count(".quote"),1)
  await go("settings");await p.selectOption("#textScale","1")
  for(let j=0;j<6;j++){await go('atlas/'+j+',-1');await check()}
 }
 // stages
 await go('archive');await click('.archive.card button');await check();await click('#box .icon:last-child');await p.keyboard.press('Escape')
 await ctx.close();console.log('PASS',stage,w,mobile?'touch':'desktop')
}
;(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});try{await Promise.all((process.env.WIDTHS||'360,412,1366').split(',').map(w=>run(b,+w)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
