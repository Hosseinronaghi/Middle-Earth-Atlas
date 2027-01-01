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
    p.goto(base+'#home')
    assert not p.evaluate("""()=>qa415.filter(x=>find419(x.title)[0]?.url!==href414(x.k).slice(1)).map(x=>x.title)""")
    assert not p.evaluate("""()=>chapters418.filter(([t],i)=>find419(t)[0]?.url!=='cosmos/w'+(i+1))""")
    for title,dest in [('پدر آراگورن کیست؟','item/352'),('نسبت گالادریل با آرون چیست؟','item/22'),('حلقهٔ گندالف چه قدرتی داشت؟','rings/narya'),('انگشتر باراهیر','rings/barahir'),('چه کسی حلقه‌های قدرت را ساخت؟','rings'),('چه کسانی در جنگ آخرین اتحاد کشته شدند؟','wars/alliance'),('سریال حلقه‌های قدرت','cinema/rings'),('چند حلقه وجود دارد؟','rings'),('پدر الروند کیست؟','item/118'),('چرا آنایره در آمان ماند؟','item/139'),('راه فرودو به موردور','journeys/0'),('Gandalf','item/2'),('گندالف که بود؟','item/2'),('گالادریل در سریال','actors/6.0'),('بازیگر گندالف','actors/0.1'),('جنگ حلقه چه سالی بود؟','wars/ring'),('چرا بالروگ به سائورون ملحق نشد؟','cosmos/w34'),('چه کسی حلقه را ساخت؟','item/71')]:
        assert p.evaluate('q=>find419(q)[0]?.url',title)==dest,title
    assert 'مادربزرگ' in p.evaluate("find419('نسبت گالادریل با آرون چیست؟')[0].label")
    print('Search passed')
    def go(path):
        p.evaluate('h=>location.hash=h',path)
        p.wait_for_function('k=>main.dataset.page===k',arg=path.split('/')[0])
    go('cosmos')
    assert p.locator('.course419 .tr-tile').count()==45
    assert p.locator('.course419 a[href="#cosmos/w45"]').count()==1
    go('search')
    p.locator('#q').fill('گندالف')
    p.locator('#filters button').first.click()
    p.locator('#filters button[value="سینما"]').click()
    count=p.locator('#count').inner_text()
    p.locator('#results a').first.click()
    p.wait_for_selector('main[data-page="cinema"]')
    p.go_back()
    p.wait_for_selector('main[data-page="search"]')
    assert count==p.locator('#count').inner_text()
    assert p.locator('#filters').get_attribute('data-selected')=='سینما'
    go('people')
    p.locator('#fresh416').click()
    assert '۱۰۰' in p.locator('#count').inner_text()
    go('journeys/0')
    p.locator('.trip419 button').last.click()
    assert p.locator('.trip419 a[href^="#atlas/"]').get_attribute('href')==p.locator('a[href^="#atlas/"]').first.get_attribute('href')=='#atlas/0,0,1'
    go('cosmos/questions')
    assert p.locator('#answers415>details:visible').count()==16
    p.locator('#answers415+.next420').click()
    assert p.locator('#answers415>details:visible').count()==32
    go('item/2')
    p.locator('.readerToggle420').click()
    assert p.locator('#rail419').is_visible()
    p.locator('#rail419 button',has_text='مطالعه').last.click()
    assert p.locator('body.focus419').count()==1
    assert not errors,errors[:4]
    print('Navigation, journey, list pagination and focus passed')
    browser.close()
