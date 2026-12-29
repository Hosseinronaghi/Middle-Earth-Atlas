// Exercises the packaged assets with a WebView-like client and no network.
// The Android runtime and Activity lifecycle require a physical device or AVD.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),assert=require('assert')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']})
try{
let p=await b.newPage({viewport:{width:393,height:852},hasTouch:true,isMobile:true,userAgent:'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36 Chrome/140.0.0.0 Mobile Safari/537.36 AtlasLocal/4'})
p.setDefaultTimeout(10000)
const errors=[],root=path.resolve(process.argv[2])
p.on('pageerror',e=>errors.push(e.message))
await p.route('**/*',async r=>{
 const url=new URL(r.request().url())
 const file=path.resolve(root,'.'+url.pathname)
 if(url.origin!=='https://atlas.invalid'||!file.startsWith(root+'/')||!fs.existsSync(file)){errors.push(url.href);await r.abort();return}
 await r.fulfill({path:file})
})
await p.goto('https://atlas.invalid/index.html')
await p.locator('.journeys a').first().tap()
await p.waitForSelector('.mark')
await p.locator('.steps a').last().tap()
await p.waitForURL('**/index.html#atlas/0,0,1')
await p.goBack();await p.waitForURL('**/index.html#atlas/0,0,0')
await p.locator('#menu').tap()
await p.locator('nav a[href="#archive"]').tap()
await p.locator('.archive.card button').first().tap()
await p.waitForFunction(()=>document.querySelector('dialog img')?.naturalWidth>0)
await p.keyboard.press('Escape')
await p.locator('.save').first().tap()
await p.reload()
await p.locator('#saved').tap()
await p.waitForSelector('.archive.card')
assert.equal(await p.evaluate(()=>navigator.serviceWorker.controller===null),true)
assert.deepEqual(errors,[])
console.log('PASS extracted APK assets in Chromium at 393x852 with local request interception. Android runtime not exercised.')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
