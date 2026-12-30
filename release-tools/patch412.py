"""Make or restore an exact signed APK. Reuse unchanged compressed members from 4.11."""
import sys, struct, zipfile, hashlib, zlib, io, json
from pathlib import Path
folder=Path('dist/v4.12.0')
def span(z,entry):
    start=entry.header_offset
    z.fp.seek(start+26)
    a,b=struct.unpack('<HH',z.fp.read(4))
    return start+30+a+b,entry.compress_size
def prepare(old,new):
    raw=new.read_bytes()
    chunks=[]
    cursor=0
    literal=io.BytesIO()
    with zipfile.ZipFile(old) as base, zipfile.ZipFile(new) as app:
        for i in sorted(app.infolist(),key=lambda r:r.header_offset):
            if i.filename not in base.NameToInfo or i.compress_size<150: continue
            a,n=span(app,i)
            b,m=span(base,base.getinfo(i.filename))
            if n!=m:continue
            base.fp.seek(b)
            if raw[a:a+n]!=base.fp.read(m):continue
            literal.write(raw[cursor:a])
            chunks.append([a-cursor,b,n])
            cursor=a+n
    literal.write(raw[cursor:])
    delta=zlib.compress(json.dumps(chunks).encode()+b'\n'+literal.getvalue(),9)
    for f in folder.glob('patch.part*'):f.unlink()
    for i,a in enumerate(range(0,len(delta),2250000)):
        (folder/f'patch.part{i:03d}').write_bytes(delta[a:a+2250000])
    (folder/'SHA256SUMS').write_text(hashlib.sha256(raw).hexdigest()+'  '+new.name+'\n')
    print('Patch bytes:',len(delta))
def restore(dest):
    import patch411 as patch,tempfile
    with tempfile.TemporaryDirectory() as td:
        previous=Path(td)/'v4.11.apk'
        patch.restore(previous)
        base=previous.read_bytes()
    if hashlib.sha256(base).hexdigest()!='cdfa7da82e6afc6f240905456a87a03ac9e255c2b621b6e9ac133751bbaa1982':
        raise ValueError('Wrong base APK')
    delta=zlib.decompress(b''.join(p.read_bytes() for p in sorted(folder.glob('patch.part*'))))
    metadata,data=delta.split(b'\n',1)
    parts=io.BytesIO(data)
    with dest.open('wb') as out:
        for length,start,n in json.loads(metadata):
            out.write(parts.read(length))
            out.write(base[start:start+n])
        out.write(parts.read())
    if hashlib.sha256(dest.read_bytes()).hexdigest()!=(folder/'SHA256SUMS').read_text().split()[0]:
        raise ValueError('APK verification failed')
    print('Verified',dest)
if __name__=='__main__':
    if len(sys.argv)==3:prepare(Path(sys.argv[1]),Path(sys.argv[2]))
    else:restore(Path(sys.argv[1]))
