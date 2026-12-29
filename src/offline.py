from pathlib import Path
import json,hashlib
w=Path(__file__).resolve().parent.parent/'web'
f=sorted(str(p.relative_to(w)) for p in w.rglob('*') if p.is_file() and p.name not in ('sw.js','assets.js','README.txt'))
digest=hashlib.sha256()
for p in f:digest.update(p.encode());digest.update((w/p).read_bytes())
(w/'assets.js').write_text("const CACHE='middle-earth-'+self.registration.scope+'-4.3.0-"+digest.hexdigest()[:14]+"',FILES="+json.dumps(f,indent=1))
