import numpy as np, sys
from PIL import Image
from scipy import ndimage as nd
src,out=sys.argv[1],sys.argv[2]
a=np.array(Image.open(src).convert('RGB')).astype(np.float32)
bg=np.median(np.concatenate([a[:4].reshape(-1,3),a[-4:].reshape(-1,3),a[:,:4].reshape(-1,3),a[:,-4:].reshape(-1,3)]),0)
pink=np.array([251,178,204],np.float32); v=pink-bg
p=((a-bg)@v)/(v@v)
al=np.clip((p-0.12)/0.72,0,1)
fg=al>0.5
holes=nd.binary_fill_holes(fg)&~fg
lab,n=nd.label(holes); sizes=nd.sum(holes,lab,range(1,n+1))
big=np.isin(lab,1+np.where(sizes>40)[0])          # ojos y trazos oscuros dentro del cerebro
core=nd.binary_erosion(nd.binary_fill_holes(fg),iterations=2)
al=np.where(core|holes,1.0,al)
A=al[...,None]; c=np.where(A>0.01,(a-(1-A)*bg)/np.maximum(A,0.01),0)
c=np.where(core[...,None],a,c)
Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype(np.uint8),'RGBA').save(out)
print('bg',bg,'huecos grandes',int((sizes>40).sum()),'opacos',(al>0.99).mean().round(3),'transparentes',(al<0.01).mean().round(3))
