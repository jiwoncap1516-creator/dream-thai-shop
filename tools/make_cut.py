"""새 옷의 배경을 따서 행거 그림을 만든다. 쓰는 법: python3 tools/make_cut.py D053 D054 ...
만드는 것: pop/cut/품번.webp · pop/stk/품번.webp · pop/size.json · doll/hang.json (준비: pip install rembg onnxruntime opencv-python scipy)
회색 벽에 회색 옷은 소매가 지워지기 쉽다. 두 가지 방법을 견줘 많이 다르면 더 온전한 쪽을 쓴다. 소매가 비치면 D028:u, 벽이 묻으면 D047:i 처럼 방법을 정해 준다. 만든 뒤 꼭 눈으로 본다: /tmp/cut_check.png"""
import json,sys
import numpy as np,cv2
from PIL import Image,ImageFilter,ImageDraw
from scipy import ndimage as nd
from rembg import new_session,remove
HOW={a.split(':')[0]:a.split(':')[1] for a in sys.argv[1:] if ':' in a};C=[a.split(':')[0] for a in sys.argv[1:]];d={p['code']:p for p in json.load(open('data/products.json'))['products']}
z=json.load(open('pop/size.json'));h=json.load(open('doll/hang.json'));ims={c:Image.open(d[c]['img']).convert('RGB') for c in C}
def clahe(im):
    l=cv2.cvtColor(np.array(im),cv2.COLOR_RGB2LAB);l[...,0]=cv2.createCLAHE(4,(6,6)).apply(l[...,0]);l[...,1:]=np.clip((l[...,1:].astype(int)-128)*3+128,0,255)
    return Image.fromarray(cv2.cvtColor(l,cv2.COLOR_LAB2RGB))
def dark(im): return Image.fromarray((255*(np.array(im)/255.)**2.2).astype('uint8'))
def big(m):
    lb,n=nd.label(m);return lb==(1+int(np.argmax(nd.sum(m,lb,range(1,n+1)))))
s=new_session('isnet-general-use');A={c:np.array(remove(ims[c],session=s,only_mask=True)) for c in C};del s
s=new_session('u2net');B={c:np.max([np.array(remove(f(ims[c]),session=s,only_mask=True)) for f in (lambda x:x,clahe,dark)],0) for c in C};del s
out=[]
for c in C:
    a,b=A[c],B[c];ma,mb=big(a>110),big(b>110);diff=(ma^mb).sum()/max(ma.sum(),1);use=HOW.get(c) or ('u' if diff>.03 else 'i');al=(b if use=='u' else a).copy();m=big(al>110)
    w=m.sum(1);ys=np.where(w>0)[0];y=ys[0];nar=[k for k in range(y,y+int((ys[-1]-y)*.2)) if w[k]<46]   # 쇠고리
    if nar: y=nar[-1]+1
    m[:y]=False;al[:y]=0;m=big(m);f=nd.binary_fill_holes(m);lb,n=nd.label(f&~m)
    for j in range(1,n+1):
        q=lb==j
        if q.sum()<6000: al[q]=255;m|=q
    al=al*nd.binary_dilation(m,iterations=2);al=np.where(al>235,255,np.where(al<25,0,al)).astype('uint8')
    ys,xs=np.where(al>40);q=ims[c].copy();q.putalpha(Image.fromarray(al));q=q.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    k=min(440/q.width,520/q.height);q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);W,H=q.size;q.save(f'pop/cut/{c}.webp',quality=86,method=6)
    M=Image.new('L',(W+26,H+26));M.paste(q.getchannel('A'),(13,13));t=Image.new('RGBA',M.size,'white');t.putalpha(M.filter(ImageFilter.MaxFilter(23)).filter(ImageFilter.GaussianBlur(1.2)))
    u=Image.new('RGBA',M.size);u.paste(q,(13,13));Image.alpha_composite(t,u).save(f'pop/stk/{c}.webp',quality=86,method=6)
    n=np.array(q);top=np.where(n[:14,:,3].max(0)>120)[0];hs=np.array(q.convert('RGB').convert('HSV'))[...,1]
    z[c]=[W+26,H+26,W,H,int(hs[n[...,3]>200].mean())];h[c]=[round(float(top.mean())/W,3),float(d[c].get('mLenCm') or 66)];out.append((c,q));print(c,round(float(diff),3),use,z[c],h[c])
for p,v in (('pop/size.json',z),('doll/hang.json',h)): open(p,'w').write(json.dumps(v,separators=(',',':')))
G=Image.new('RGB',(9*170,(len(C)+8)//9*210),'#F6C0D0')
for i,(c,q) in enumerate(out):
    q=q.copy();q.thumbnail((165,195));G.paste(q,(i%9*170,i//9*210),q);ImageDraw.Draw(G).text((i%9*170,i//9*210+196),c,fill='black')
G.save('/tmp/cut_check.png')
