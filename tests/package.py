"""Compare every packaged web file with the source and check APK structure."""
from pathlib import Path
import zipfile,sys
root=Path(__file__).resolve().parent.parent
with zipfile.ZipFile(sys.argv[1]) as apk:
 assert apk.testzip() is None
 assert not (set(['AndroidManifest.xml','resources.arsc','classes.dex'])-set(apk.namelist()))
 assert apk.read('classes.dex').startswith(b'dex\n')
 matches=0
 for f in (root/'web').rglob('*'):
  if f.is_file():
   assert apk.read('assets/'+f.relative_to(root/'web').as_posix())==f.read_bytes(),str(f)
   matches+=1
 print('APK data verification PASS',matches,'files including',sum(p.endswith('.webp') for p in apk.namelist()),'images')
