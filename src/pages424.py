"""Generate real directory indexes for public pages, even on basic static hosting."""
from html import escape
import re

SITE='https://durin.ir/'
BRAND='اطلس سرزمین میانه'
def catalog(data,eras):
    pages={}
    def add(key,title,desc=None):
        assert re.fullmatch(r'[a-zA-Z0-9._/-]+',key) and '..' not in key
        pages[key]=(title,str(desc or title+' در '+BRAND))
    for k,row in data['sections'].items():
        add(k,*row[:2])
    add('home',BRAND,'اطلس فارسی جهان تالکین با نقشه، شخصیت‌ها، تاریخ و روایت کتاب‌ها')
    add('search','جست‌وجو در اطلس')
    add('time','گاه‌شمار آردا','نقشهٔ راه دوران، از روزگاران کهن تا دوران چهارم، با رویدادهای زندگی شخصیت‌ها، سفرها و نبردها.')
    for i,name in enumerate(data['ages']):
        add('time/'+str(i),name+' در گاه‌شمار آردا',eras[i][2] if i<len(eras) else name)
    for k,row in data['ethics'].items():add('ethics/'+k,'شخصیت‌شناسی · '+row[0],row[1])
    for n,name in enumerate(data['thoughts'],1):add(f'philosophy/{n}',name,'فلسفه و اندیشهٔ تالکین · '+name)
    for k,sub in [('cinema','films'),('journeys','journeys'),('wars','wars')]:
        for slug,label in data[sub]:add(f'{k}/{slug}',label)
    for i,d in enumerate(data['entries']):
        add('item/'+str(i),d[1]+' ('+d[2]+')',d[0]+' · '+d[1]+' | '+d[4])
    for k,v in data['tales413'].items():
        if re.fullmatch('w[0-9]+',k):add('cosmos/'+k,v['title'])
    for k,t in [('people/full','سرگذشت شخصیت‌ها'),('cosmos/questions','پرسش‌های جهان‌شناسی'),('archive/portraits','پرتره‌ها'),('archive/views','مناظر اطلس'),('stories/screen','داستان اقتباس‌ها')]:
        add(k,t)
    for k,t in zip('one three seven nine other narya nenya vilya thror barahir saruman'.split(),'حلقهٔ یگانه|سه حلقهٔ الف‌ها|هفت حلقهٔ دورف‌ها|نه حلقهٔ انسان‌ها|دیگر انگشترها|ناریا|ننیا|ویلیا|حلقهٔ ترور|انگشتر باراهیر|انگشتر سارومان'.split('|')):
        add('rings/'+k,t)
    return pages

def path(key,eras):
    if key=='home':return ''
    if key=='time':return 'timeline/'
    if key.startswith('time/'):
        slug=([e[0] for e in eras]+['adaptations','other'])[int(key[5:])]
        return 'timeline/'+slug+'/'
    prefix,sep,tail=key.partition('/')
    return {'item':'entry','ethics':'personality'}.get(prefix,prefix)+sep+tail+'/'

def render(web,html,eras,pages):
    paths={k:path(k,eras) for k in pages}
    assert len(set(paths.values()))==len(pages)
    public=[]; files=[]
    for key,(title,desc) in pages.items():
        dest=paths[key]
        target=web/dest/'index.html'
        if dest and target.exists() and 'data-atlas-page' not in target.read_text():
            raise ValueError(f'Cannot replace {target}')
        robots=key in ('settings','search','saved','compare')
        if not robots:public.append(SITE+dest)
        files.append(dest)
        base='../'*dest.count('/') or './'
        title=escape(title+(' | '+BRAND if dest else ''))
        head=f'<base href="{base}" data-atlas-page="{key}"><script>document.querySelector("base").href=(location.protocol==="file:"||navigator.userAgent.includes("AtlasLocal/"))?new URL("index.html",document.baseURI).href:document.baseURI</script>'
        head+=f'<link rel="canonical" href="{SITE+dest}"><meta property="og:url" content="{SITE+dest}">'
        if robots:head+='<meta name="robots" content="noindex,follow">'
        head+=f'<meta property="og:title" content="{title}"><meta property="og:description" content="{escape(desc[:165])}">'
        out=html.replace('<meta name="description"',head+'<meta name="description"',1)
        out=re.sub('<title>.*?</title>',lambda m:f'<title>{title}</title>',out,1)
        out=re.sub('<meta name="description" content="[^"]*">',lambda m:f'<meta name="description" content="{escape(desc[:165])}">',out,1)
        def link(k,label):return f'<a href="{paths[k] or "./"}">{escape(label)}</a>'
        if dest:
            body=f'<section class="center intro424"><h1>{escape(pages[key][0])}</h1>'
            if key in ['time/'+str(i) for i in range(5)]:
                body+=f'<h2>{escape(eras[int(key[-1])][1])}</h2>'
            body+=f'<p>{escape(desc)}</p><div class="flow">'
            if key.split('/')[0]=='time':
                for i in range(5):
                    k='time/'+str(i)
                    body+=link(k,pages[k][0].split(' در گاه')[0])
            elif key in ('ethics','philosophy'):
                for k,v in pages.items():
                    if k.startswith(key+'/'):body+=link(k,v[0])
            body+=link('home','خانه')+'</div></section>'
            out=re.sub('(<main [^>]+>).*?</main>',lambda m:m[1]+body+'</main>',out,1,flags=re.S)
        # Expose stable links in the initial response as well as in the running app.
        def anchor(m):
            k=m[1]
            return f'<a data-route424="#{k}" href="{paths[k] or "./"}"' if k in paths else m[0]
        out=re.sub(r'<a href="#([a-zA-Z0-9_/-]+)"',anchor,out)
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_text(out)
    (web/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+url+'</loc></url>\n' for url in public)+'</urlset>\n')
    return files
