"""Reproduce the two previously tested web archives from the tagged Git tree."""
import hashlib, json, subprocess, sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo

root=Path(__file__).resolve().parents[1]
src=root/'web'
meta=root/'dist/v4.24.0'
out=Path(sys.argv[1]).resolve()
assert src not in out.parents and src!=out
out.mkdir(exist_ok=True,parents=True)
base='3cead980b613bbcf6df76c205e87a6c02bcddc80'

def tree(ref):
    rows=subprocess.check_output(['git','ls-tree','-r',ref+':web'],cwd=root).decode().splitlines()
    return {row.split('\t',1)[1]:row.split('\t',1)[0].split()[2] for row in rows}

old=tree(base)
current=tree('HEAD')
files=sorted(current)
changed=[f for f in files if old.get(f)!=current[f]]
assert len(files)==7005 and len(changed)==1328,(len(files),len(changed))
# Run-length encoded ZIP timestamps in sorted path order preserve the original downloads.
dates=[tuple(date) for n,*date in json.loads((meta/'zip-times.json').read_text()) for _ in range(n)]
assert len(dates)==len(files)
times=dict(zip(files,dates))
checks={name:digest for digest,name in (r.split() for r in (meta/'SHA256SUMS').read_text().splitlines())}
for kind,entries in [('Update-from-4.23',changed),('Web',files)]:
    path=out/('Durin-4.24-'+kind+'.zip')
    with ZipFile(path,'w') as archive:
        for f in entries:
            p=src/f
            info=ZipInfo(f,times[f])
            info.external_attr=0o100644<<16
            info.create_system=3
            mode=ZIP_STORED if p.suffix in ('.webp','.png','.woff2') else ZIP_DEFLATED
            archive.writestr(info,p.read_bytes(),compress_type=mode,compresslevel=5)
    with ZipFile(path) as archive:
        assert archive.testzip() is None and archive.namelist()==entries
    with path.open('rb') as binary:
        digest=hashlib.file_digest(binary,'sha256').hexdigest()
    print(path.name,digest,flush=True)
    assert digest==checks[path.name]
