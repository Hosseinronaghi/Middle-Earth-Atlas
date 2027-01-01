"""Static file hosting under a subpath, in-app history, menu bounds and offline routes."""
import http.server,os,threading,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
repo=Path(__file__).resolve().parents[1]
web=repo/'web'
eras=json.loads((repo/'src/eras424.json').read_text())
indexes=list(web.rglob('index.html'))
assert len(indexes)>1200
for f in indexes if not os.getenv('ATLAS_SKIP_STATIC') else []:
    html=f.read_text()
    path=f.parent.relative_to(web).as_posix()
    path='' if path=='.' else path+'/'
    assert f'rel="canonical" href="https://durin.ir/{path}"' in html
    assert (f.parent/re.search('<base href="([^"]+)',html)[1]).resolve()==web
    for target in re.findall('(?:src|href)="(atlas-[^"]+)"',html):
        assert (web/target).is_file()
print(len(indexes),'static entrypoints')
class Site(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kw):
        super().__init__(*args,directory=str(repo),**kw)
    def log_message(self,*a):pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Site) as srv,sync_playwright() as pw:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{srv.server_port}/web/'
    b=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None,args=['--disable-gpu','--disable-software-rasterizer','--no-zygote'])
    p=b.new_page(viewport={'width':1366,'height':768})
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.on('console',lambda msg:print(msg.text[:170]) if msg.type=='error' else None)
    print('browser ready')
    p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    p.set_default_timeout(120000)
    def ready(key):
        if errors:print('errors',errors[:2])
        p.wait_for_function('k=>typeof atlasRoute!=="undefined" && !!atlasRoute && atlasRoute.hash==="#"+k && main.dataset.page===k.split("/")[0]',arg=key)
        assert not errors,errors[:4]
    def visit(path,key):
        p.goto(base+path,wait_until='domcontentloaded',timeout=120000)
        ready(key)
    def check(i):
        ready('time/'+str(i))
        slug,title,text=eras[i]
        assert p.url==base+'timeline/'+slug+'/',p.url
        assert p.locator('.intro424 p').inner_text()==text
        assert p.locator('link[rel=canonical]').get_attribute('href')=='https://durin.ir/timeline/'+slug+'/'
        assert p.locator('.intro424 h2').inner_text()==title
        assert p.locator('#chron article').count()
        assert p.locator('.picks [aria-current=page]').count()==1
    visit('#time/0','time/0')
    check(0)
    print('first OK',p.url)
    p.wait_for_function("navigator.serviceWorker.controller?.state==='activated'")
    for i,(slug,t,body) in enumerate(eras):
        p.evaluate('k=>location.hash=k','time/'+str(i))
        check(i)
        p.reload(wait_until='domcontentloaded')
        check(i)
        print('legacy + refresh',i)
    p.locator('.picks [data-route424="#time/1"]').click()
    check(1)
    p.go_back()
    check(4)
    p.go_forward()
    check(1)
    p.locator('#when').fill('۴۵۵')
    p.locator('.picks [data-route424="#time/2"]').click()
    ready('time/2')
    assert p.locator('#when').input_value()=='۴۵۵'
    p.locator('#when').fill('')
    print('history + filter passed')
    for w,h in [(1366,768),(1120,520),(1024,600),(390,844),(320,580)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.evaluate("document.documentElement.style.setProperty('--scale','1.25');navigation45()")
        if w<1120:p.locator('#menu').click()
        for k,size in [('philosophy',20),('ethics',9)]:
            p.locator('[aria-controls=sub418-'+k+']').click()
            panel=p.locator('#sub418-'+k)
            assert panel.is_visible()
            assert panel.locator('.columns424 a').count()==size
            bad=p.evaluate("""()=>[...document.querySelectorAll('body,#nav,#nav a,#nav .nav418,#nav .columns424,#nav .wide424>div')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[e.id,e.className,e.innerText.slice(0,30),e.scrollWidth,e.clientWidth])""")
            assert not bad,(w,bad)
            if w>=1120:
                rect=panel.bounding_box()
                assert rect['x']>=0 and rect['x']+rect['width']<=w and rect['y']>=0 and rect['y']+rect['height']<=h
        p.keyboard.press('Escape')
        assert not p.locator('#sub418-ethics').is_visible()
        print('menu',w)
    p.set_viewport_size(dict(width=1366,height=768))
    p.evaluate("document.documentElement.style.removeProperty('--scale');navigation45()")
    p.locator('[aria-controls=sub418-ethics]').click()
    p.locator('#sub418-ethics [data-route424="#ethics/good"]').click()
    ready('ethics/good')
    assert p.url==base+'personality/good/'
    p.locator('.ideas423 a').first.click()
    p.wait_for_selector('details.portrait423[open]')
    assert '/entry/' in p.url and '?view=ethics' in p.url
    for key in ['time/e772','people/full','cosmos/w34','philosophy/2','cinema/rings','atlas/2,-1','item/2','people','search/Gandalf','ethics','home']:
        p.evaluate('k=>location.hash=k',key)
        ready(key)
        assert '#' not in p.url,p.url
        print('link',key)
    for old,k in [('stories/l2','item/2/life'),('stories/w3','cosmos/w3'),('stories/lives','people/full')]:
        p.evaluate('h=>location.hash=h',old)
        ready(k)
    p.context.set_offline(True)
    visit('timeline/second-age/','time/2')
    check(2)
    assert not errors,errors[:5]
    print('offline navigation passed')
    b.close()
    srv.shutdown()
