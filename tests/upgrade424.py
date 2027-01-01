"""SW upgrade from v4.23.0 on an isolated local server, with a real reading bookmark."""
import os, http.server, threading, subprocess, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
repo=Path(__file__).resolve().parents[1]
def git(*args):
    return subprocess.check_output(['git',*args],cwd=repo)
prev=os.environ.get('ATLAS_PREV','3cead980b613bbcf6df76c205e87a6c02bcddc80')
assert git('rev-parse',prev+'^{commit}').decode().strip()=='3cead980b613bbcf6df76c205e87a6c02bcddc80'
active=0
class Site(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*args,**kw):
        super().__init__(*args,directory=versions[active],**kw)
    def do_GET(self):
        if 'If-Modified-Since' in self.headers:del self.headers['If-Modified-Since']
        super().do_GET()
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
    def log_message(self,*a):pass
with tempfile.TemporaryDirectory() as old, sync_playwright() as pw:
    versions=[Path(old),repo/'web']
    for f in git('ls-tree','--name-only',prev+':web').decode().splitlines():
        target=versions[0]/f
        if f in ['img','thumb','actors','cinema']:
            target.symlink_to(versions[1]/f,target_is_directory=True)
        elif target.suffix not in ('.js','.css') or f in ['sw.js','assets.js'] or f.startswith('atlas-423-'):
            target.write_bytes(git('show',prev+':web/'+f))
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),Site) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        b=pw.chromium.launch(executable_path=os.getenv('ATLAS_CHROME') or None,args=['--disable-gpu','--disable-software-rasterizer','--no-zygote'])
        p=b.new_page()
        p.set_default_timeout(120000)
        url='http://127.0.0.1:'+str(server.server_port)+'/'
        p.goto(url+'#item/2')
        p.wait_for_function('navigator.serviceWorker.controller?.state==="activated"')
        assert '۴.۲۳' in p.locator('footer').inner_text()
        p.locator('#tr-p0 .save414').click()
        p.wait_for_selector('#tr-p0 .save414[aria-pressed=true]')
        active=1
        p.evaluate('navigator.serviceWorker.getRegistration().then(r=>r.update()).then(()=>true)')
        p.wait_for_selector('#updateBanner44')
        p.locator('#updateBanner44').click()
        p.wait_for_function("document.querySelector('footer')?.innerText.includes('۴.۲۴')")
        p.wait_for_selector('#tr-p0 .save414[aria-pressed=true]')
        p.context.set_offline(True)
        p.evaluate("location.hash='item/1030'")
        p.wait_for_selector('.family422 a[data-route424="#item/330"]')
        p.wait_for_selector('.family422')
        p.wait_for_selector('#tr-p0')
        assert 'پدر در فیلم' in p.locator('.family422').inner_text()
        p.evaluate("location.hash='rings/narya'")
        p.wait_for_selector('main h1:has-text("ناریا")')
        print('Upgrade, bookmark and offline reading passed')
        b.close()
        server.shutdown()
