import io, os, urllib.request, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont
import pillow_avif  # noqa
rows=[l.split('\t') for l in open('.rooms/list.tsv').read().splitlines() if l.strip()]
os.makedirs('.rooms/sheets',exist_ok=True)
def get(r):
    n,slug,room,url=r
    try:
        data=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read()
        im=Image.open(io.BytesIO(data)).convert('RGB'); size=im.size; im.thumbnail((190,128)); return (r,im,size)
    except Exception as e: return (r,None,str(e)[:60])
with cf.ThreadPoolExecutor(16) as ex: res=list(ex.map(get,rows))
open('.rooms/sheets/sizes.tsv','w').write('\n'.join(f"{r[0]}\t{s[0]}x{s[1]}" if im else f"{r[0]}\tFAIL {s}" for r,im,s in res)+'\n')
font=ImageFont.load_default(size=15); big=ImageFont.load_default(size=17)
W,TW,TH,COLS=1600,196,150,8
pages=[];cur=[];y=0;last=None
# layout: header bar per stay (22px) then rows of 8
items=[]
for r,im,s in res:
    if r[1]!=last: items.append(('H',r[1])); last=r[1]
    items.append(('I',(r,im,s)))
page=Image.new('RGB',(W,1600),'white'); d=ImageDraw.Draw(page); x=0; y=0; p=0
def flush():
    global page,d,p
    page.crop((0,0,W,y+TH)).save(f'.rooms/sheets/sheet-{p:02d}.jpg',quality=72); p+=1
    page=Image.new('RGB',(W,1600),'white'); d=ImageDraw.Draw(page)
for kind,v in items:
    if kind=='H':
        if x: x=0; y+=TH
        if y+22+TH>1600: flush(); y=0
        d.rectangle([0,y,W,y+20],fill=(30,30,30)); d.text((6,y+1),v,fill='white',font=big); y+=22; continue
    r,im,s=v
    if x+TW>W: x=0; y+=TH
    if y+TH>1600: flush(); y=0
    if im: page.paste(im,(x+2,y+2))
    else: d.rectangle([x+2,y+2,x+190,y+128],fill=(200,0,0))
    lab=f"{r[0]} {r[2][:18]}"; d.rectangle([x+2,y+130,x+194,y+148],fill=(240,240,240)); d.text((x+4,y+131),lab,fill='black',font=font)
    if im and s[0]<800: d.text((x+150,y+4),f"{s[0]}",fill='red',font=font)
    x+=TW
flush()
