"""Test all character galleries and ring navigation from the offline build."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'web/index.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None)
    tab=browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    tab.on('pageerror',lambda err:errors.append(str(err)))
    tab.goto(base+'#rings')
    ids=tab.evaluate('ids43')
    assert len(ids)==613
    assert tab.evaluate('ringSets421.reduce((n,r)=>n+r[1],0)')==20
    for slug in ['three','seven','nine','one','other','vilya','narya','nenya','thror','lesser','barahir','saruman']:
        tab.evaluate("s=>{history.replaceState(null,'','#rings/'+s);route()}",slug)
        assert tab.locator('main h1').count() and 'undefined' not in tab.locator('main').inner_text(),slug
    for start in range(0,len(ids),32):
        failures=tab.evaluate("""ids=>ids.filter(id=>{
            history.replaceState(null,'','#item/'+id);route()
            const b=main.querySelector('.actions421 .open48'),g=main.querySelector('.gallery47')
            if(!b||!g||b.closest('details:not([open])'))return true
            b.click()
            if(!g.open||g.hidden||g.closest('details:not([open])')||!g.querySelector('img'))return true
            b.click()
            return g.open||!g.hidden
        })""",ids[start:start+32])
        if failures:errors.append(failures)
        print(start,failures,flush=True)
    tab.goto(base+'#item/139')
    tab.locator('.open48').click()
    tab.wait_for_function("document.querySelector('.gallery47 img')?.naturalWidth>0")
    browser.close()
    assert not errors,errors[:10]
