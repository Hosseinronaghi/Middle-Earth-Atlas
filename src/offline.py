"""Generate the PWA inventory. No credentials or build-directory paths."""
from pathlib import Path
import json, hashlib
w=Path(__file__).resolve().parent.parent/'web'
from bundle424 import build
paths=build(w)
files=sorted(p.relative_to(w).as_posix() for p in w.rglob('*') if p.is_file() and not (p.name=='index.html' and p.parent!=w) and p.name not in ('_headers','README.txt') and (p.suffix not in ('.js','.css') or p.name.startswith('atlas-424-')))
def digest(p):
 return hashlib.sha256((w/p).read_bytes()).hexdigest()[:24]
info=[[digest(p),(w/p).stat().st_size] for p in files]
def encode(x):return json.dumps(x,separators=(',',':'),ensure_ascii=False)
code='ROUTES424='+encode(paths)+',PAGES='+encode({name:(w/name).read_text(encoding='utf-8') for name in ['index.html','review.html']})+',FILES='+encode(files)+',META='+encode(info)+';'
ver=hashlib.sha256(code.encode()).hexdigest()[:16]
(w/'assets.js').write_text("const CACHE='middle-earth-'+self.registration.scope+'-4.24.0-"+ver+"',"+code+"\n",encoding='utf-8')
