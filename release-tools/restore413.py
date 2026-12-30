"""Restore the signed 4.13 Full APK from Git-tracked media and signed ZIP layout."""
from pathlib import Path
import hashlib, json, struct, sys, zipfile, zlib

root = Path(__file__).resolve().parents[1]
dist = root / 'dist/v4.13.0-preview'
part_size = 450000

def prepare(source):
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
            assert raw[start:end] == (root/'web'/name).read_bytes(), name
            chunks.append([start-cursor,name])
            data.extend(raw[cursor:start])
            cursor=end
    data.extend(raw[cursor:])
    packed = zlib.compress(json.dumps(chunks).encode()+b'\n'+data,9)
    for i, start in enumerate(range(0,len(packed),part_size)):
        (dist/f'full.part{i:03}').write_bytes(packed[start:start+part_size])
    print(len(chunks),'members reused')

def restore(dest):
    meta,data = zlib.decompress(b''.join(p.read_bytes() for p in sorted(dist.glob('full.part*')))).split(b'\n',1)
    cursor = 0
    with dest.open('wb') as out:
        for n,name in json.loads(meta):
            file = (root/'web'/name).resolve()
            if (root/'web').resolve() not in file.parents:
                raise ValueError(name)
            out.write(data[cursor:cursor+n])
            out.write(file.read_bytes())
            cursor+=n
        out.write(data[cursor:])
    if hashlib.sha256(dest.read_bytes()).hexdigest() != (dist/'SHA256SUMS').read_text().split()[0]:
        raise ValueError('APK verification failed')
    print('Verified',dest)

if __name__ == '__main__':
    if len(sys.argv)==3 and sys.argv[1]=='--prepare':
        prepare(Path(sys.argv[2]))
    else:
        restore(Path(sys.argv[1]))
