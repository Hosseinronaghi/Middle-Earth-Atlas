"""Create a byte-reproducible upload-ready site with index.html at the ZIP root."""
from pathlib import Path
import sys,zipfile
web=Path(__file__).resolve().parents[1]/'web'
target=Path(sys.argv[1]).resolve()
if web in target.parents:
    raise ValueError('ZIP output must be outside web/')
files=sorted(p for p in web.rglob('*') if p.is_file())
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_STORED) as z:
    for p in files:
        name=p.relative_to(web).as_posix()
        info=zipfile.ZipInfo(name,(2026,12,29,0,0,0))
        info.create_system=3
        info.external_attr=0o100644<<16
        z.writestr(info,p.read_bytes())
with zipfile.ZipFile(target) as z:
    assert z.testzip() is None and 'index.html' in z.namelist()
    assert len(z.namelist())==len(files)
    for p in files:
        assert z.read(p.relative_to(web).as_posix())==p.read_bytes(),p
print('Site archive verified',len(files),'files')
