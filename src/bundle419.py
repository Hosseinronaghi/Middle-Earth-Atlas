"""Generate ordered, fingerprinted classic scripts and the shared stylesheet."""
import re, hashlib
def build(w):
    template=(w.parent/'src/template419.html').read_text(encoding='utf8')
    keep=set()
    def emit(s,ext):
        buf=s.encode('utf-8')
        name='atlas-419-'+hashlib.sha256(buf).hexdigest()[:16]+ext
        keep.add(name)
        (w/name).write_bytes(buf)
        return name
    def merge(pattern,html,js):
        blocks=[]
        chunk=''
        for f in re.findall(pattern,html):
            text=(w/f).read_text(encoding='utf-8')
            if js and chunk and len((chunk+text).encode())>840000:
                blocks.append(chunk)
                chunk=''
            chunk+=(';' if js else '')+text+'\n'
        blocks.append(chunk)
        markup=''.join('<script defer src="'+emit(b,'.js')+'"></script>' if js else '<link rel="stylesheet" href="'+emit(b,'.css')+'">' for b in blocks)
        it=iter([markup])
        return re.sub(pattern,lambda m:next(it,''),html)
    html=merge(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">',template,False)
    html=merge(r'<script src="([^"?]+)(?:\?[^"]*)?"></script>',html,True)
    (w/'index.html').write_bytes(html.encode())
    for p in w.glob('atlas-419-*'):
        if p.name not in keep:p.unlink()
