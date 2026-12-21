import re, html, json, sys, os, unicodedata, urllib.request, concurrent.futures as cf
from PIL import Image
src, dl, out, manifest = sys.argv[1:5]
s = open(src, encoding='utf8').read()
cards = re.findall(r'<article class="cog-card" data-category="([^"]+)" data-title="([^"]*)">(.*?)</article>', s, re.S)
def slug(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','-',t).strip('-')[:70]
items=[]; seen={}
for cat,title,body in cards:
    title=html.unescape(title).strip()
    full=re.search(r'data-full="([^"]+)"',body).group(1)
    srcset=re.search(r'data-srcset="([^"]+)"',body)
    cands=[]
    if srcset:
        for part in srcset.group(1).split(','):
            u,w=part.strip().rsplit(' ',1); cands.append((int(w[:-1]),u))
    pick=None
    for w,u in sorted(cands):
        if w>=1200: pick=u; break
    if not pick: pick=max(cands)[1] if cands else full
    base=os.path.basename(full).rsplit('.',1)[0]
    key=slug(base); n=seen.get(key,0); seen[key]=n+1
    fid=key if n==0 else f"{key}-{n}"
    items.append(dict(id=fid,category=cat,title=title,url=pick))
print(len(items),'cards')
def work(it):
    p=os.path.join(dl,it['id']+'.src')
    if not os.path.exists(p):
        req=urllib.request.Request(it['url'],headers={'User-Agent':'Mozilla/5.0'})
        open(p,'wb').write(urllib.request.urlopen(req,timeout=60).read())
    im=Image.open(p); im=im.convert('RGB'); im.thumbnail((1600,1600))
    o=os.path.join(out,it['id']+'.webp'); im.save(o,'WEBP',quality=72,method=6)
    return dict(id=it['id'],category=it['category'],title=it['title'],src=f"/obras/{it['id']}.webp",width=im.width,height=im.height)
res=[];errs=[]
with cf.ThreadPoolExecutor(8) as ex:
    for it,f in [(it,ex.submit(work,it)) for it in items]:
        try: res.append(f.result())
        except Exception as e: errs.append((it['url'],str(e)))
json.dump(res,open(manifest,'w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(res),'ok',len(errs),'errors',errs[:5])
