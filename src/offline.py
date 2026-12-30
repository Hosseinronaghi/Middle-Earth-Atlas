"""Generate the PWA inventory. No credentials or build-directory paths."""
from pathlib import Path
import json, hashlib
w=Path(__file__).resolve().parent.parent/'web'
files=sorted(p.relative_to(w).as_posix() for p in w.rglob('*') if p.is_file() and p.name not in ('sw.js','assets.js','README.txt'))
def digest(p):
 return hashlib.sha256((w/p).read_bytes()).hexdigest()[:24]
info=[[digest(p),(w/p).stat().st_size] for p in files]
def encode(x):return json.dumps(x,separators=(',',':'),ensure_ascii=False)
ver=hashlib.sha256((encode([files,info])+digest('sw.js')).encode()).hexdigest()[:16]
(w/'assets.js').write_text("const CACHE='middle-earth-'+self.registration.scope+'-4.12.0-"+ver+"',FILES="+encode(files)+",META="+encode(info)+";\n",encoding='utf-8')
