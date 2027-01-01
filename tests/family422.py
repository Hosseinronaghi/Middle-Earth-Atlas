"""Family panel checks on the bundled Atlas. Set ATLAS_CHROME to a local Chromium executable."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'web/index.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None,args=['--disable-dev-shm-usage'])
    errors=[]
    def open_tab(width):
        tab=browser.new_page(viewport={'width':width,'height':844})
        tab.on('pageerror',lambda e: errors.append(str(e)))
        tab.goto(base+'#item/1',wait_until='domcontentloaded')
        return tab
    p=open_tab(390)
    ids=p.evaluate('ids43')
    assert len(set(ids))==613
    assert p.locator('.family422 dt').all_inner_texts()[:4]==['پدر','مادر','همسر','فرزندان']
    assert p.locator('.family422 dd').first.inner_text()=='ائارندیل'
    assert p.locator('.family422 dd').nth(1).inner_text()=='الوینگ'
    p.locator('.family422 a[href="#item/165"]').click()
    p.wait_for_selector('.family422 a[href="#item/1"]')
    p.go_back()
    p.wait_for_selector('.family422 a[href="#item/165"]')
    p.evaluate('spoilers=true;unlocked="";route()')
    assert not p.locator('.family422').count()
    p.locator('button',has_text='نمایش جزئیات همین شخصیت').first.click()
    p.wait_for_selector('.family422')
    p.close()
    populated=0
    for start in range(0,len(ids),50):
        p=open_tab(360)
        report=p.evaluate("""ids=>ids.map(id=>{
            history.replaceState(null,'','#item/'+id);route()
            const box=main.querySelector('.family422'), shown=box?.getClientRects().length
            if(!shown||box.closest('details')||main.querySelectorAll('.family422').length!==1)return [id,'hidden']
            const destinations=[...box.querySelectorAll('a[href^="#item/"]')].map(a=>+a.hash.split('/')[1])
            const expected=[...bios[id][2], ...bios[id][3], ...mates42[id]||[], ...sibs42[id]||[], ...(adaptKin42[id]||[]).map(r=>r[0])]
            if(expected.some(i=>!destinations.includes(i)))return [id,'incomplete']
            if(destinations.some(i=>!ids43.includes(i)||i===id)||new Set(destinations).size!==destinations.length)return [id,'bad link']
            if(document.body.scrollWidth>innerWidth+1||box.scrollWidth>box.clientWidth+1)return [id,'overflow']
            return destinations.length>0
        })""",ids[start:start+50])
        errors.extend(x for x in report if isinstance(x,list))
        populated+=report.count(True)
        print(start,populated,errors[:5],flush=True)
        p.close()
    for width in [320,412,768,1366]:
        p=open_tab(width)
        for i in [0,1,2,9,10,21,24,35,36,37,126,139,330,1030]:
            p.evaluate('id=>{history.replaceState(null,"","#item/"+id);route()}',i)
            assert p.evaluate('document.body.scrollWidth<=innerWidth+1'),(width,i)
            assert p.locator('.family422').is_visible(),(width,i)
            if i==24:assert p.locator('.family422 dt',has_text='فرزندان').locator('..').locator('dd a').count()==13
            if i==1030:assert 'پدر در فیلم' in p.locator('.family422').inner_text()
            if i==36:assert 'همسر در سریال' in p.locator('.family422').inner_text()
        p.close()
    browser.close()
    assert not errors,errors[:10]
    print('Profiles checked',len(ids),'With family links',populated)
