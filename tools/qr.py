# Minimal QR encoder: byte mode, version 4, ECC level M (2 blocks x (32 data + 18 ec)).
import sys
URL=sys.argv[1]
V=4;N=17+4*V  # 33
# GF(256)
EXP=[0]*512;LOG=[0]*256;x=1
for i in range(255):
    EXP[i]=x;LOG[x]=i;x<<=1
    if x&0x100:x^=0x11d
for i in range(255,512):EXP[i]=EXP[i-255]
def mul(a,b):return 0 if a==0 or b==0 else EXP[LOG[a]+LOG[b]]
def gen(deg):
    g=[1]
    for i in range(deg):
        ng=[0]*(len(g)+1)
        for j,c in enumerate(g):
            ng[j]^=c; ng[j+1]^=mul(c,EXP[i])
        g=ng
    return g
def ec(data,deg):
    g=gen(deg);r=list(data)+[0]*deg
    for i in range(len(data)):
        c=r[i]
        if c:
            for j in range(1,len(g)):r[i+j]^=mul(g[j],c)
    return r[len(data):]
data=URL.encode()
DATA_CW=64
bits=[]
def put(v,n):
    for i in range(n-1,-1,-1):bits.append((v>>i)&1)
put(0b0100,4);put(len(data),8)
for b in data:put(b,8)
cap=DATA_CW*8
put(0,min(4,cap-len(bits)))
while len(bits)%8:bits.append(0)
cw=[int(''.join(map(str,bits[i:i+8])),2) for i in range(0,len(bits),8)]
pad=[0xEC,0x11];k=0
while len(cw)<DATA_CW:cw.append(pad[k%2]);k+=1
assert len(cw)==64
blocks=[cw[0:32],cw[32:64]]
ecs=[ec(b,18) for b in blocks]
final=[]
for i in range(32):
    for b in blocks:final.append(b[i])
for i in range(18):
    for e in ecs:final.append(e[i])
assert len(final)==100
M=[[False]*N for _ in range(N)];F=[[False]*N for _ in range(N)]
def setf(x,y,v):M[y][x]=v;F[y][x]=True
def finder(cx,cy):
    for dy in range(-4,5):
        for dx in range(-4,5):
            x,y=cx+dx,cy+dy
            if 0<=x<N and 0<=y<N:
                d=max(abs(dx),abs(dy));setf(x,y,d!=2 and d!=4)
for i in range(N):
    setf(6,i,i%2==0);setf(i,6,i%2==0)
finder(3,3);finder(N-4,3);finder(3,N-4)
def align(cx,cy):
    for dy in range(-2,3):
        for dx in range(-2,3):setf(cx+dx,cy+dy,max(abs(dx),abs(dy))!=1)
align(26,26)
# reserve format areas
def format_bits(mask):
    d=(0<<3)|mask  # ECC M = 0
    r=d
    for _ in range(10):r=(r<<1)^((r>>9)*0x537)
    return ((d<<10)|r)^0x5412
def draw_format(mask):
    b=format_bits(mask);g=lambda i:(b>>i)&1==1
    for i in range(6):setf(8,i,g(i))
    setf(8,7,g(6));setf(8,8,g(7));setf(7,8,g(8))
    for i in range(9,15):setf(14-i,8,g(i))
    for i in range(8):setf(N-1-i,8,g(i))
    for i in range(8,15):setf(8,N-15+i,g(i))
    setf(8,N-8,True)
draw_format(0)
# place data
i=0;total=len(final)*8;right=N-1
while right>=1:
    if right==6:right=5
    for vert in range(N):
        for j in range(2):
            x=right-j;up=((right+1)&2)==0
            y=N-1-vert if up else vert
            if not F[y][x] and i<total:
                M[y][x]=((final[i>>3]>>(7-(i&7)))&1)==1;i+=1
    right-=2
base=[row[:] for row in M]
MASKS=[lambda x,y:(x+y)%2==0,lambda x,y:y%2==0,lambda x,y:x%3==0,lambda x,y:(x+y)%3==0,
 lambda x,y:(x//3+y//2)%2==0,lambda x,y:x*y%2+x*y%3==0,lambda x,y:(x*y%2+x*y%3)%2==0,lambda x,y:((x+y)%2+x*y%3)%2==0]
def apply(m):
    out=[row[:] for row in base]
    for y in range(N):
        for x in range(N):
            if not F[y][x] and MASKS[m](x,y):out[y][x]=not out[y][x]
    return out
def penalty(G):
    p=0
    for rows in (G,[list(c) for c in zip(*G)]):
        for row in rows:
            run=1
            for k in range(1,N):
                if row[k]==row[k-1]:run+=1
                else:
                    if run>=5:p+=run-2
                    run=1
            if run>=5:p+=run-2
            s=''.join('1' if v else '0' for v in row)
            p+=40*(s.count('10111010000')+s.count('00001011101'))
    for y in range(N-1):
        for x in range(N-1):
            if G[y][x]==G[y][x+1]==G[y+1][x]==G[y+1][x+1]:p+=3
    dark=sum(v for r in G for v in r);p+=abs(dark*20-N*N*10)//(N*N)*10
    return p
best=None
for m in range(8):
    draw_format(m);G=apply(m)
    for y in range(N):
        for x in range(N):
            if F[y][x]:G[y][x]=M[y][x]
    pe=penalty(G)
    if best is None or pe<best[0]:best=(pe,m,G)
pe,m,G=best
q=4;S=N+2*q
rects=''.join(f'<rect x="{x+q}" y="{y+q}" width="1" height="1"/>' for y in range(N) for x in range(N) if G[y][x])
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" shape-rendering="crispEdges"><rect width="{S}" height="{S}" fill="#fff"/><g fill="#111">{rects}</g></svg>'
open('qr.svg','w').write(svg)
from PIL import Image
sc=12;img=Image.new('L',(S*sc,S*sc),255);px=img.load()
for y in range(N):
    for x in range(N):
        if G[y][x]:
            for a in range(sc):
                for b in range(sc):px[(x+q)*sc+a,(y+q)*sc+b]=17
img.save('qr.png');print('mask',m,'penalty',pe)
