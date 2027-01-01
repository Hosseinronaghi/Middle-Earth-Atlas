"""Run with python -m playwright install chromium, then python tests/reading423.py."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base = (Path(__file__).resolve().parents[1] / 'web/index.html').as_uri()
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None)
    p = browser.new_page(viewport={'width':385,'height':820})
    p.set_default_timeout(22000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(base+'#home')
    p.locator('#q').fill('گندالف')
    assert p.locator('#instant a').first.get_attribute('href')=='#item/2'
    p.locator('#instant a').first.click()
    p.wait_for_selector('.contents418')
    assert p.locator('.part45 .body47[hidden]').count()==0
    assert p.locator('.contents418').count()==1
    p.locator('.contents418 summary').click()
    p.locator('.contents418 button',has_text='چرا گندالف برگشت').click()
    p.wait_for_timeout(300)
    assert 60<=p.locator('#tr-p6').bounding_box()['y']<=210
    p.locator('#tr-p6 .save414').click()
    assert p.locator('#tr-p6 .save414').get_attribute('aria-pressed')=='true'
    p.locator('.pad p .term418',has_text='مایار').first.click()
    p.wait_for_selector('dialog.preview418[open]')
    p.keyboard.press('Escape')
    p.wait_for_selector('.preview418',state='detached')
    p.locator('#tr-p0 .term418').first.click()
    p.wait_for_selector('dialog.preview418[open]')
    y=p.evaluate('window.scrollY')
    p.locator('.preview418 a').click()
    p.wait_for_function('location.hash!=="#item/2" && !document.querySelector(".preview418")')
    p.wait_for_timeout(300)
    p.go_back()
    p.wait_for_selector('#tr-p6 .save414[aria-pressed=true]')
    p.wait_for_timeout(450)
    assert abs(p.evaluate('window.scrollY')-y)<8, (y,p.evaluate('window.scrollY'))
    print('search, story, bookmark, glossary and return passed',flush=True)
    for width in [320,385,768,1366]:
        p.set_viewport_size({'width':width,'height':820})
        for route in ['home','people','explore','cosmos','cosmos/w27','item/2','item/35','item/44','wars/rohirrim','item/572','time/e772','downloads','search','cosmos/w21','tree','compare','cinema','rings','rings/three','rings/other','rings/narya','rings/barahir','rings/nine','rings/thror','item/139','item/6','item/1030']:
            p.evaluate('(s)=>{history.replaceState(null,"","#"+s);route()}',route)
            p.evaluate('document.fonts.ready')
            assert p.evaluate('document.body.scrollWidth<=innerWidth+1'),(route,width)
            if route=='people' and width<500:
                assert p.evaluate('getComputedStyle(document.querySelector("#results")).gridTemplateColumns.split(" ").length===2')
            if route=='home':
                assert p.locator('main a[href$=".apk"]:visible').count()==1
                assert p.locator('main a[href$="-Web.zip"]:visible').count()==1
            if route=='cosmos/w27':
                assert 'پالانتیر' in p.locator('h1').inner_text()
                assert p.locator('.tr-sub').bounding_box()['y']<450
            if route=='item/572':
                assert 'پیروزی روهان' in p.locator('.facts418').first.inner_text()
            assert not errors,errors[:3]
        print('layout passed',width,flush=True)
    p.set_viewport_size({'width':375,'height':820})
    p.locator('#menu').click()
    p.locator('button[aria-controls=sub418-time]').click()
    p.locator('#sub418-time a[href="#wars"]').click()
    p.wait_for_selector('#warQ')
    p.evaluate('spoilers=true;unlocked="";history.replaceState(null,"","#cosmos/w27");route()')
    assert not p.locator('.tr-sub,.term418,.facts418').count()
    assert not errors, errors
    browser.close()
    print('navigation and spoiler protection passed')

# Direct links with a fragment must reload with the network disconnected.
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(Path(__file__).resolve().parents[1]/'web'))) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None)
    p=browser.new_page()
    url='http://127.0.0.1:'+str(server.server_port)+'/index.html'
    p.goto(url+'#cosmos/w27')
    p.wait_for_function('navigator.serviceWorker.controller?.state==="activated"',timeout=90000)
    p.context.set_offline(True)
    p.reload()
    p.wait_for_selector('.tr-sub')
    p.goto(url+'#item/2')
    p.wait_for_selector('.powers418')
    assert p.evaluate('Object.keys(skills418).length===150')
    print('offline chapter and profile passed')
    browser.close()
    server.shutdown()
