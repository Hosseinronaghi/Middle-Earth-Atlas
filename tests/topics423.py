"""Regression cases for reading, question lookup, cast, filters, map synchronization and navigation."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=(Path(__file__).resolve().parents[1]/'web/index.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None,args=['--disable-dev-shm-usage'])
    p=browser.new_page(viewport=dict(width=390,height=844))
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'#home',wait_until='domcontentloaded',timeout=120000)
    p.set_default_timeout(90000)
    print(errors[:5])
    def route(s):
        p.evaluate("s=>{history.replaceState(null,'','#'+s);route()}",s)
        assert not errors,errors[:5]
        assert p.evaluate("document.body.scrollWidth<=innerWidth+1"),s
    print(p.evaluate("Object.keys(portraits423).length"))
    for s in ['philosophy','ethics','people','item/12/ethics','rings','rings/one','item/21','item/1','item/423','item/1027']:
        route(s)
        print(s,p.locator('h1').first.text_content()[:45],p.evaluate('main.innerText.length'))
        if s=='rings':assert p.locator('.table423 tr').count()==5
        if s=='item/12/ethics':assert p.locator('.portrait423 li').count()==8
        if s=='people':
            p.locator('#direction423').select_option('redeemed')
            print(p.locator('#count').inner_text())
    for i in range(1,21):
        print('chapter',i)
        route('philosophy/'+str(i))
        assert not p.evaluate("main.innerHTML.includes('undefined')"),i
    for s in p.evaluate("Object.keys(directions423)"):route('ethics/'+s)
    for s in p.evaluate('Object.keys(custody423)'):
        route('rings/'+s)
        assert p.locator('.hand423').count()==1
    for q in ['ویلیام','اسمیگل','سرپرست آراگورن','گالادریل چه نسبتی با آرون دارد؟','فرزندان آراگورن','پدر گیل‌گالاد کیست؟','چه کسی حلقه را نابود کرد؟','حلقه‌های انسان‌ها','نسبت الروند با آراگورن چیست؟','فلسفه تالکین']:
        print(q,p.evaluate('q=>find419(q)[0]?.label',q))
    browser.close()
