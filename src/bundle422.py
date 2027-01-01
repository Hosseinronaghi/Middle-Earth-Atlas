"""Reproducible classic scripts. Keep the map renderer and film detail UI off the critical path."""
import re, hashlib, json
def build(w):
    src=w.parent/'src'
    template=(src/'template422.html').read_text(encoding='utf8')
    keep=set()
    modules={}
    def emit(s,ext):
        buf=s.encode('utf-8')
        name='atlas-422-'+hashlib.sha256(buf).hexdigest()[:16]+ext
        keep.add(name)
        (w/name).write_bytes(buf)
        return name
    def merge(pattern,html,js):
        blocks=[]
        chunk=''
        for f in re.findall(pattern,html):
            text=(w/f).read_text(encoding='utf-8')
            if f=='revision420.js':
                # Web: the narrative extensions load on the first biography.
                # WebView/file: the module is pre-registered locally.
                modules['item']=emit("'use strict';\nwindow.enrich420=function(){\n"+text+"\n};window.ready420.item=true;\n",'.js')
                continue
            if f in ('atlas.js','cinema411.js'):
                key,start,end,fn=('atlas','function atlas(sub)','features.atlas=','atlas') if f=='atlas.js' else ('cinema','function movieCard411','', 'cinema411')
                a=text.index(start)
                b=text.index(end,a) if end else len(text)
                modules[key]=emit("'use strict';\n"+text[a:b]+'\nwindow.ready420.'+key+'=true;\n','.js')
                text=text[:a]+text[b:]
                if key=='atlas':text=text.replace(',atlas]',',sub=>atlas(sub)]')
            if f=='atlas411.js':text=text.replace(',cinema411]',',sub=>cinema411(sub)]')
            if js and chunk and (len((chunk+text).encode())>830000 or f=='world420.js'):
                blocks.append(chunk)
                chunk=''
            chunk+=(';' if js else '')+text+'\n'
        blocks.append(chunk)
        markup=''.join('<script defer src="'+emit(b,'.js')+'"></script>' if js else '<link rel="stylesheet" href="'+emit(b,'.css')+'">' for b in blocks)
        it=iter([markup])
        return re.sub(pattern,lambda m:next(it,''),html)
    html=merge(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">',template,False)
    html=merge(r'<script src="([^"?]+)(?:\?[^"]*)?"></script>',html,True)
    html=html.replace('id="main" class="wrap"></main>','id="main" class="wrap">'+(src/'landing422.html').read_text()+'</main>')
    names=json.loads((src/'names420.json').read_text())
    names.extend([['rings','حلقه‌ها','rings of power'],['rings/three','سه حلقهٔ الف‌ها','three rings'],['rings/seven','هفت حلقهٔ دورف‌ها','seven rings'],['rings/nine','نه حلقهٔ انسان‌ها','nine rings']])
    names.extend([['rings/'+k,n,e] for k,n,e in [('narya','ناریا، حلقهٔ گندالف','narya'),('vilya','ویلیا، حلقهٔ الروند','vilya'),('nenya','ننیا، حلقهٔ گالادریل','nenya'),('barahir','انگشتر باراهیر','barahir'),('thror','حلقهٔ ترور','thror'),('saruman','انگشتر سارومان','saruman')]])
    worker=emit((src/'fast422.js').read_text().replace('__NAMES__',json.dumps(names,ensure_ascii=False,separators=(',',':'))),'.js')
    bundles=re.findall(r'<script defer src="([^"]+)"></script>',html)
    fast=(src/'start422.js').read_text().replace('__WORKER__',worker).replace('__BUNDLES__',json.dumps(bundles))
    setup='<script>window.ready420={};window.modules420='+json.dumps(modules)+';\n'+fast+'</script>'
    html=re.sub(r'(<script defer src="[^"]+"></script>)+',lambda m:setup+m.group(0),html,count=1)
    (w/'index.html').write_bytes(html.encode())
    for p in list(w.glob('atlas-421-*'))+list(w.glob('atlas-422-*')):
        if p.name not in keep:p.unlink()
