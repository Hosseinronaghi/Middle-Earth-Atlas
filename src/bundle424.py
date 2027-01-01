"""Reproducible classic scripts. Keep the map renderer and film detail UI off the critical path."""
import re, hashlib, json, subprocess
def build(w):
    src=w.parent/'src'
    template=(src/'template424.html').read_text(encoding='utf8')
    keep=set()
    modules={}
    def emit(s,ext):
        buf=s.encode('utf-8')
        name='atlas-424-'+hashlib.sha256(buf).hexdigest()[:16]+ext
        keep.add(name)
        (w/name).write_bytes(buf)
        return name
    def dump(o):return json.dumps(o,ensure_ascii=False,separators=(',',':'))
    data=json.loads(subprocess.check_output(['node','src/compile424.cjs'],cwd=w.parent))
    from pages424 import catalog,render
    eras=json.loads((src/"eras424.json").read_text())
    pages=catalog(data,eras)
    compiled=''.join('const newLives'+str(n)+'=new Set('+dump(values)+');' for n,values in enumerate(data['sets'],421))
    for k in ('books413','lives418','terms418'):compiled+='Object.assign('+k+','+dump(data[k])+');'
    lazy={}
    fresh=set(sum(data['sets'],[]))
    for k,r in data['tales413'].items():
        if k.startswith('l'):
            i=int(k[1:])
            if i not in fresh:
                # Earlier editions have already registered their anchors and saved positions.
                lazy.setdefault('life'+str(i//100),{})[k]=r['parts']
                continue
            lazy.setdefault('life'+str(i//100),{})[k]=r['parts']
            r['parts']=[[kind,t,'',refs] for kind,t,body,refs in r['parts']]
        compiled+='tales413.'+k+'='+dump(r)+';'
    for k,v in lazy.items():
        modules[k]=emit("window.life423=window.life423||{};window.life423."+k+"="+dump(v)+";window.ready420."+k+"=true;",'.js')
    compiled+='for(const key of Object.keys(window.life423||{}))apply423(key);'
    def merge(pattern,html,js):
        blocks=[]
        chunk=''
        for f in re.findall(pattern,html):
            text=(w/f).read_text(encoding='utf-8')
            if f in ('revision420.js','history421.js','history422.js','reading422.js'):continue
            if f=='depth421.js':text=text[text.index('const regions421='):]
            if f=='library423.js':text=compiled
            if f=='navigation424.js':
                text=text.replace('__ERAS__',dump(eras)).replace('__KEYS__',dump({k:v for k,v in pages.items() if not k.startswith('item/')}))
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
    html=html.replace('id="main" class="wrap"></main>','id="main" class="wrap">'+(src/'landing423.html').read_text()+'</main>')
    names=json.loads((src/'names420.json').read_text())
    names.extend([['rings','حلقه‌ها','rings of power'],['rings/three','سه حلقهٔ الف‌ها','three rings'],['rings/seven','هفت حلقهٔ دورف‌ها','seven rings'],['rings/nine','نه حلقهٔ انسان‌ها','nine rings']])
    names.extend([['rings/'+k,n,e] for k,n,e in [('narya','ناریا، حلقهٔ گندالف','narya'),('vilya','ویلیا، حلقهٔ الروند','vilya'),('nenya','ننیا، حلقهٔ گالادریل','nenya'),('barahir','انگشتر باراهیر','barahir'),('thror','حلقهٔ ترور','thror'),('saruman','انگشتر سارومان','saruman')]])
    names.extend([['philosophy','فلسفه و اندیشهٔ تالکین','philosophy'],['ethics','شخصیت‌شناسی و گرایش اخلاقی','ethics']])
    worker=emit((src/'fast423.js').read_text().replace('__NAMES__',json.dumps(names,ensure_ascii=False,separators=(',',':'))),'.js')
    bundles=re.findall(r'<script defer src="([^"]+)"></script>',html)
    fast=(src/'start424.js').read_text().replace('__WORKER__',worker).replace('__BUNDLES__',json.dumps(bundles))
    setup='<script>window.ready420={};window.modules420='+json.dumps(modules)+';\n'+fast+'</script>'
    html=re.sub(r'(<script defer src="[^"]+"></script>)+',lambda m:setup+m.group(0),html,count=1)
    paths=render(w,html,eras,pages)
    for p in list(w.glob('atlas-423-*'))+list(w.glob('atlas-424-*')):
        if p.name not in keep:p.unlink()
    return paths
