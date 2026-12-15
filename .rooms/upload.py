import io, json, urllib.request, urllib.parse, uuid, concurrent.futures as cf
AUDIT="eyJhY3Rvcl90eXBlIjoidXNlciIsImFjdG9yX2lkIjoiNTUxYzk1ZjJjMzZjNjQyY2M4Y2ZiNjg2NGI0ZGM1ODMiLCJ1c2VyX2V4dGVybmFsX2lkIjoiMWE4NWM3ZTYyNGIwZmU2NWIwNDI2OTc2NzM1YWRlIiwidXNlcl9jdXN0b21faWQiOiJqcGFwYWdub0BnbWFpbC5jb20iLCJjb21wb25lbnQiOiJjb25zb2xlIn0="
KEY="247154931486196"
sigs={l.split('\t')[0]:l.split('\t')[1:] for l in open('.rooms/sigs.tsv').read().splitlines() if l.strip()}
rows=[l.split('\t') for l in open('.rooms/upload.tsv').read().splitlines() if l.strip()]
done=set()
try: done={l.split('\t')[0] for l in open('.rooms/upload-result.tsv').read().splitlines() if '\tOK' in l}
except Exception: pass
def post(fields,fname,data):
    b=uuid.uuid4().hex; body=io.BytesIO()
    for k,v in fields.items(): body.write(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    body.write(f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="{fname}"\r\nContent-Type: application/octet-stream\r\n\r\n'.encode()); body.write(data); body.write(f'\r\n--{b}--\r\n'.encode())
    req=urllib.request.Request('https://api.cloudinary.com/v1_1/jhlnq5h5/image/upload',data=body.getvalue(),headers={'Content-Type':f'multipart/form-data; boundary={b}'})
    return json.load(urllib.request.urlopen(req,timeout=120))
def up(r):
    pid,url,_=r
    if pid in done: return f"{pid}\tOK\tprevious"
    parts=pid.split('/'); slug=parts[2]; name=parts[-1]
    if slug not in sigs: return f"{pid}\tSKIP\tno signature"
    ts,sig=sigs[slug]
    err=''
    for a in range(3):
        try:
            data=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=90).read()
            ext=url.split('?')[0].rsplit('.',1)[-1].lower(); ext=ext if ext in('jpg','jpeg','png','webp','avif') else 'jpg'
            f={'api_key':KEY,'signature':sig,'colors':0,'folder':f'jwco/stays/{slug}/rooms','timestamp':ts,'unique_filename':0,'use_filename':1,'upload_preset':'default_media_library_upload_preset_9721e3a10172','overwrite':'true','audit_context':AUDIT}
            res=post(f,f"{name}.{ext}",data)
            got=res.get('public_id')
            return f"{pid}\t{'OK' if got==pid else 'MISMATCH '+str(got)}\t{res.get('width')}x{res.get('height')}"
        except urllib.error.HTTPError as e: err=f"{e.code} {e.read()[:150]}"
        except Exception as e: err=str(e)[:150]
    return f"{pid}\tFAIL\t{err}"
with cf.ThreadPoolExecutor(8) as ex: out=list(ex.map(up,rows))
open('.rooms/upload-result.tsv','w').write('\n'.join(out)+'\n')
print(sum('\tOK' in o for o in out),'ok of',len(out))
