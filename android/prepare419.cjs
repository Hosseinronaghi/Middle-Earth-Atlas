const es=require('esbuild'),fs=require('fs')
{
 const dir=process.argv[2],orig='../web/'
 fs.mkdirSync(dir,{recursive:true})
 for(let f of fs.readdirSync(orig)){
  if(fs.statSync(orig+f).isDirectory()||['_headers','sw.js','assets.js','review.html','README.txt'].includes(f))continue
  if(!/\.(html|js|css)$/.test(f)){fs.copyFileSync(orig+f,dir+'/'+f);continue}
  let s=fs.readFileSync(orig+f,'utf8')
  if(/\.(js|css)$/.test(f)&&!f.startsWith('atlas-419-'))continue
  if(f==='index.html')s=s.replace('<script defer src="atlas-', '<script defer src="polyfill413.js"></script><script defer src="compat.js"></script><script defer src="atlas-')
  if(f==='index.html')s=s.replace('اطلس مستقل هواداری','اطلس کامل اندروید')
  if(f.endsWith('.js'))s=es.transformSync(s,{charset:'utf8',target:'chrome61',legalComments:'inline'}).code
  fs.writeFileSync(dir+'/'+f,s)
 }
 fs.copyFileSync('node_modules/core-js-bundle/minified.js',dir+'/polyfill413.js')
 fs.copyFileSync('node_modules/core-js-bundle/LICENSE',dir+'/core-js-LICENSE.txt')
 fs.copyFileSync('compat.js',dir+'/compat.js')
}

for(const folder of ['img','thumb','cinema','actors']){
 fs.cpSync('../web/'+folder,process.argv[2]+'/'+folder,{recursive:true})
}
