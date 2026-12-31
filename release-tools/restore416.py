"""Restore the signed 4.16 Full APK from Git-tracked media and signed ZIP layout."""
from pathlib import Path
import base64, subprocess, tempfile, hashlib, json, struct, sys, zipfile, zlib

root = Path(__file__).resolve().parents[1]
dist = root / 'dist/v4.16.0'
layout = dist/'layout.b64'

def prepare(source, assets):
    raw = source.read_bytes()
    chunks, data, cursor = [], bytearray(), 0
    with zipfile.ZipFile(source) as apk:
        for i in sorted(apk.infolist(), key=lambda e:e.header_offset):
            if i.compress_type != zipfile.ZIP_STORED or not i.filename.startswith('assets/'):
                continue
            name = i.filename[7:]
            h = i.header_offset
            a, b = struct.unpack_from('<HH',raw,h+26)
            start = h+30+a+b
            end = start+i.file_size
            assert raw[start:end] == (assets/name).read_bytes(), name
            chunks.append([start-cursor,name])
            data.extend(raw[cursor:start])
            cursor=end
    data.extend(raw[cursor:])
    packed = zlib.compress(json.dumps(chunks).encode()+b'\n'+data,9)
    layout.write_bytes(base64.encodebytes(packed))
    print(len(chunks),'members reused')

def restore(dest, assets):
    assets=assets.resolve()
    meta,data = zlib.decompress(base64.b64decode(layout.read_bytes())).split(b'\n',1)
    cursor = 0
    with dest.open('wb') as out:
        for n,name in json.loads(meta):
            file = (assets/name).resolve()
            if assets not in file.parents:
                raise ValueError(name)
            out.write(data[cursor:cursor+n])
            out.write(file.read_bytes())
            cursor+=n
        out.write(data[cursor:])
    if hashlib.sha256(dest.read_bytes()).hexdigest() != (dist/'SHA256SUMS').read_text().split()[0]:
        raise ValueError('APK verification failed')
    print('Verified',dest)

if __name__ == '__main__':
    if sys.argv[1]=='--prepare':
        prepare(Path(sys.argv[2]),Path(sys.argv[3]))
    elif len(sys.argv)==3:
        restore(Path(sys.argv[1]), Path(sys.argv[2]))
    else:
        with tempfile.TemporaryDirectory() as folder:
            subprocess.run(['node','prepare416.cjs',folder],cwd=root/'android',check=True)
            restore(Path(sys.argv[1]),Path(folder))
