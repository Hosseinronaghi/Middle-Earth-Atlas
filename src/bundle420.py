"""Reproducible classic scripts. Keep the map renderer and film detail UI off the critical path."""
import re, hashlib, json
def build(w):
    src=w.parent/'src'
    template=(src/'template420.html').read_text(encoding='utf8')
    keep=set()
    modules={}
    def emit(s,ext):
        buf=s.encode('utf-8')
        name='atlas-420-'+hashlib.sha256(buf).hexdigest()[:16]+ext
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
    html=html.replace('id="main" class="wrap"></main>','id="main" class="wrap">'+(src/'landing420.html').read_text()+'</main>')
    fast=(src/'start420.js').read_text().replace('__NAMES__',(src/'names420.json').read_text().replace('<','\\u003c'))
    setup='<script>window.ready420={};window.modules420='+json.dumps(modules)+';\n'+fast+'</script>'
    local=''.join('<script defer src="'+url+'"></script>' for url in modules.values())
    setup+="<script>if(location.protocol==='file:'||navigator.userAgent.includes('AtlasLocal/'))document.write("+json.dumps(local).replace('</','<\\/')+")</script>"
    html=html.replace('<script defer src=',setup+'<script defer src=',1)
    (w/'index.html').write_bytes(html.encode())
    for p in list(w.glob('atlas-420-*'))+list(w.glob('atlas-419-*')):
        if p.name not in keep:p.unlink()
