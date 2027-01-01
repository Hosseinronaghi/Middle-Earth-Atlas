"""Check the real 4.22 DOM in bounded batches to release detached DOM and image memory."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'web/index.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None,args=['--disable-dev-shm-usage'])
    ctx=browser.new_context(viewport={'width':390,'height':844})
    errors=[]
    def openpage():
        p=ctx.new_page()
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.goto(base+'#home',wait_until='domcontentloaded')
        return p
    page=openpage()
    paths=page.evaluate("""()=>{
     if(profiles419.length!==77||Object.keys(tales413).length!==395||clusters419.length!==6||new Set(worldOrder419).size!==45)throw Error('catalog')
     for(const [k,a] of Object.entries(tales413)){
      if(a.parts.length!==a.anchors.length||a.parts.some(p=>!p[2]||!p[3].every(x=>books413[x])))throw Error('source '+k)
     }
     return [...Object.keys(sections),...ids43.concat(placeIds44,Object.keys(fields416)).map(i=>'item/'+i),...wars414.map(w=>'wars/'+w[0]),...worldOrder419.map(k=>'cosmos/'+k),...films411.map(f=>'cinema/'+f.key),...tours411.map(r=>'journeys/'+r.id),'time/e772','people/full','stories/screen']
    }""")
    page.close()
    for j in range(0,len(paths),50):
        page=openpage()
        errors.extend(page.evaluate("""paths=>{
         const errors=[]
         for(const path of paths){
          try{
           history.replaceState(null,'','#'+path);route()
           const q=s=>main.querySelector(s),id=path.split('/')[1]
           if(!main.textContent.trim()||document.body.scrollWidth>innerWidth+1)errors.push([path,'layout'])
           if(path.startsWith('item/')){
            if(tales413['l'+id]&&(!q('#tr-p0')||!q('.contents418')))errors.push([path,'life'])
            if(fields416[id]&&!main.textContent.includes('مسیر نبرد را تغییر'))errors.push([path,'battle'])
            if(placeText419[id]&&!q('.pad>p'))errors.push([path,'lead'])
            if(main.querySelectorAll('.contents418 button').length&&[...main.querySelectorAll('.contents418 button')].filter(e=>e.textContent==='توانایی‌ها').length>1)errors.push([path,'duplicate'])
           }
           if(path.startsWith('wars/')&&!main.textContent.includes(war419[id].split('|')[0]))errors.push([path,'war'])
           if(path.startsWith('journeys/')&&!q('.trip419'))errors.push([path,'trip'])
           if(path==='cosmos'&&main.querySelectorAll('.course419 .tr-tile').length!==45)errors.push([path,'topics'])
          }catch(e){errors.push([path,String(e)])}
         }
         return errors
        }""",paths[j:j+50]))
        page.close()
        print(min(j+50,len(paths)),len(errors),str(errors[:4]),flush=True)
    assert not errors,errors[:15]
    browser.close()
