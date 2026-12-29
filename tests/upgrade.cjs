const {chromium}=require('playwright'),assert=require('assert'),path=require('path')
let stage=Number(process.argv[2]||40),url=process.env.SITE||'file://'+path.resolve(__dirname,'../web/index.html')
async function run(b,width){
 const mobile=width<800,p=await b.newPage({viewport:{width,height:mobile?845:900},hasTouch:mobile,isMobile:mobile}),errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000)
 const check=async()=>{await p.waitForTimeout(80);assert.deepEqual(errors,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('main').innerText.length>6),p.url()+' width '+width)}
 const go=async s=>{await p.goto(url+'#'+s);await check()}
 const click=async s=>{let l=p.locator(s).first();await(mobile?l.tap():l.click());await check()}
 const js=fn=>p.evaluate(fn)
 await go('home');await click('#mode');await go('archive');await p.fill('#q','گندالف');await check();assert(await js(()=>archiveList.length>7))
 await click('.archive.card button');await click('#inside .subjects a');await check();await click('.strip button');await p.keyboard.press('Escape');await check()
 await go('people');await p.fill('#q','فینرود');await check();await go('places');await check()
  await go('item/98');assert(await js(()=>Object.keys(collection).length>100));await click('.strip button');assert(await js(()=>document.querySelector('.credit')?.innerText.includes('px')));await p.keyboard.press('Escape');await go('archive');await click('#filters button:nth-child(2)');assert(await js(()=>archiveList.length>0&&archiveList.every(k=>verified[k]==='تصویرگری')))

  await go('atlas');assert(await js(()=>charts.length===12&&data.filter(d=>d[0]==='مکان').length>=250))
 for(let i=0;i<12;i++){await go('atlas/'+i+',-1');assert(await js(()=>document.querySelectorAll('.mark').length>=10));await click('[data-x="1"]');await click('[data-x="0"]')}
 await click('#lang');await click('#mapShade');await click('#expand');await click('#expand');await p.fill('#geo','Valinor');await click('.geolist a');assert(await js(()=>document.querySelector('.focus a').href.endsWith('/62')))

  await go('atlas/0,0,0');assert(await js(()=>trips.length>=20&&trips.every(t=>t.steps.every(([i])=>charts[t.map].points.some(p=>p[0]===i)))))
 await p.selectOption('#overlay','1');assert(await js(()=>!!document.querySelector('.altRoute')));await click('#play');await click('#play');await click('.steps a:last-child');assert(p.url().endsWith(',1'))
 for(const [m,t] of await js(()=>trips.map((x,i)=>[x.map,i]))){await go('atlas/'+m+','+t+',0');assert(await js(()=>document.querySelectorAll('.waypoints a').length>=3))}

  await go('item/21');assert(await js(()=>data.filter(d=>d[0]==='شخصیت').length>=500&&document.querySelector('.dossier a[href*="wikipedia"]')&&data[689][2]==='Eru'));await go('people');await p.fill('#q','Goldberry');await click('#results h3 a');assert(await js(()=>document.querySelector('.entryTitle').innerText.includes('گلدبری')));await go('compare');await click('#addperson');await click('#addperson');await p.selectOption('#c4','9');await check();assert(await js(()=>document.querySelectorAll('.duo select').length===4))

  await go('tree');assert(await js(()=>families.length>=25&&families.every(([n,rows],j)=>!!kinChart(j,-1,rows)&&rows.flat(2).every(i=>data[i][0]==='شخصیت'))));await click('#treeIn');await click('#fitTree');await click('#kin a');await go('tree/25');await click('.branch a');await check()

  await go('world');assert(await js(()=>Object.keys(battles).length>=50&&Object.values(battles).every(b=>data[b[1]][0]==='مکان')));await go('item/71');await click('.relic a');await go('item/573');await click('.battle a[href*="atlas"]')

  await go('time');assert(await js(()=>events4.length>=300));await p.fill('#when','3019');await p.selectOption('#eventKind','نبرد');await check();assert(await js(()=>document.querySelectorAll('#chron article').length>5));await go('books');await click('summary');await click('details .link');await go('stories');await p.selectOption('#sequence',{index:1});await click('summary');await click('details[open] .watched');assert(await js(()=>watched.size===1))

  await go('item/21');await click('.save');await go('home');assert(await js(()=>!!document.querySelector('#forget')));await go('settings');let snap=await js(()=>archivePrefs());await p.evaluate(()=>restoreAtlas('{}'));assert(await js(()=>$('feedback').innerText.length>0));await p.setInputFiles('#backup',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(snap)});await p.waitForTimeout(300);await p.waitForSelector('#exportData');await check();assert(await js(()=>saved.has('i21')&&watched.size===1))

 // upgrades
 console.log('PASS',stage,width,mobile?'touch':'desktop');await p.close()
}
;(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});try{await Promise.all((process.env.WIDTHS||'360,1366').split(',').map(w=>run(b,+w)))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
