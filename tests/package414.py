"""Compare the Full APK against the prepared WebView source."""
import sys, zipfile
from pathlib import Path
with zipfile.ZipFile(sys.argv[1]) as apk:
    assert apk.testzip() is None
    assert apk.read('classes.dex').startswith(b'dex\n')
    assert {'AndroidManifest.xml','resources.arsc'} <= set(apk.namelist())
    assets = Path(sys.argv[2])
    expected = {p.relative_to(assets).as_posix() for p in assets.rglob('*') if p.is_file()}
    actual = {p[7:] for p in apk.namelist() if p.startswith('assets/') and not p.endswith('/')}
    assert actual==expected,actual ^ expected
    for name in expected:
        assert apk.read('assets/'+name)==(assets/name).read_bytes(),name
    print(len(expected),'verified assets')
