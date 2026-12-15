import os, re
raw=os.environ.get('CLOUDINARY_URL','').strip()
raw=re.sub(r'^export\s+','',raw,flags=re.I); raw=re.sub(r'^CLOUDINARY_URL\s*=\s*','',raw,flags=re.I).strip().strip('"').strip("'").strip()
print('secret length',len(raw),'starts',raw[:13])
os.environ['CLOUDINARY_URL']=raw
import cloudinary, cloudinary.uploader, concurrent.futures as cf
rows=[l.split('\t') for l in open('.rooms/upload.tsv').read().splitlines() if l.strip()]
def up(r):
    pid,url,src=r
    for a in range(3):
        try:
            res=cloudinary.uploader.upload(url,public_id=pid,overwrite=False,unique_filename=False,use_filename=False,resource_type='image',context={'source':src,'credit':'Photograph courtesy of the property'})
            return f"{pid}\t{'EXISTING' if res.get('existing') else 'OK'}\t{res.get('width')}x{res.get('height')}"
        except Exception as e: err=str(e)[:80]
    return f"{pid}\tFAIL\t{err}"
with cf.ThreadPoolExecutor(8) as ex: out=list(ex.map(up,rows))
open('.rooms/upload-result.tsv','w').write('\n'.join(out)+'\n')
print(sum('\tOK' in o for o in out),'ok of',len(out))
