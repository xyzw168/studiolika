"""Render maskot 3D Studiolika (raymarching). Jalankan: python3 tools/render_mascot.py"""
import numpy as np
from PIL import Image

N = 1200
F = np.float32

def ell(p, c, r, ang=0.0):
    q = p - np.array(c, F)
    if ang:
        co, si = np.cos(ang), np.sin(ang)
        q = np.stack([co*q[:,0]+si*q[:,1], -si*q[:,0]+co*q[:,1], q[:,2]], 1)
    r = np.array(r, F)
    k0 = np.linalg.norm(q/r, axis=1); k1 = np.linalg.norm(q/(r*r), axis=1)
    return k0*(k0-1)/np.maximum(k1, 1e-6)

def cap(p, a, b, r):
    a, b = np.array(a, F), np.array(b, F)
    pa, ba = p-a, b-a
    h = np.clip(pa@ba/(ba@ba), 0, 1)
    return np.linalg.norm(pa-h[:,None]*ba, axis=1)-r

def smin(a, b, k):
    h = np.clip(.5+.5*(b-a)/k, 0, 1)
    return b+(a-b)*h-k*h*(1-h)

def parts(p):
    body = ell(p, (0,0,0), (1.04,.95,.9))
    for s in (-1, 1):
        body = smin(body, cap(p, (s*.9,-.18,.12), (s*1.14,-.46,.3), .14), .09)
    feet = np.minimum(ell(p, (-.4,-.93,.34), (.25,.14,.3)), ell(p, (.4,-.93,.34), (.25,.14,.3)))
    stem = cap(p, (0,.88,0), (.01,1.2,0), .055)
    leaf1 = ell(p, (-.29,1.29,0), (.34,.19,.085), -.45)
    leaf2 = ell(p, (.27,1.34,0), (.30,.17,.08), .55)
    eyes = np.minimum(ell(p, (-.36,.04,.8), (.155,.2,.1)), ell(p, (.36,.04,.8), (.155,.2,.1)))
    pts = [(np.sin(t)*.13, -.17-np.cos(t)*.08) for t in np.linspace(-1.2, 1.2, 7)]
    z = lambda x, y: .9*np.sqrt(max(0, 1-(x/1.04)**2-(y/.95)**2))+.005
    mouth = np.min([cap(p, (*a, z(*a)), (*b, z(*b)), .028) for a, b in zip(pts, pts[1:])], axis=0)
    return np.stack([body, feet, stem, leaf1, leaf2, eyes, mouth])

def sdf(p):
    return parts(p).min(0)

COL = np.array([[1,.86,.53],[.98,.55,.66],[.30,.47,.22],[.40,.62,.27],[.55,.74,.34],[.09,.07,.09],[.30,.10,.12]], F)

def march(o, d, tmax=8.0, steps=110):
    t = np.zeros(len(o), F); live = np.arange(len(o)); hit = np.zeros(len(o), bool)
    for _ in range(steps):
        dist = sdf(o[live]+d[live]*t[live,None])
        h = dist < .0012
        hit[live[h]] = True
        t[live] += dist*.9
        live = live[~h & (t[live] < tmax)]
        if not len(live): break
    return t, hit

yaw, pitch = -.22, .10
Ry = np.array([[np.cos(yaw),0,np.sin(yaw)],[0,1,0],[-np.sin(yaw),0,np.cos(yaw)]], F)
Rx = np.array([[1,0,0],[0,np.cos(pitch),-np.sin(pitch)],[0,np.sin(pitch),np.cos(pitch)]], F)
R = Ry@Rx
u = np.linspace(-1.42, 1.42, N, dtype=F)
X, Y = np.meshgrid(u, -u+.2)
o = np.stack([X.ravel(), Y.ravel(), np.full(N*N, 4, F)], 1)@R.T
d = np.tile(np.array([0,0,-1], F)@R.T, (N*N, 1))
t, hit = march(o, d)
p = o[hit]+d[hit]*t[hit,None]; v = -d[hit]

e = .002
n = np.stack([sdf(p+np.eye(3,dtype=F)[i]*e)-sdf(p-np.eye(3,dtype=F)[i]*e) for i in range(3)], 1)
n /= np.linalg.norm(n, axis=1)[:,None]+1e-9
mat = parts(p).argmin(0)
col = COL[mat].copy()

def blend(mask_amount, color):
    global col
    col = col+(np.array(color, F)-col)*mask_amount[:,None]

front = (p[:,2] > 0)
for s in (-1, 1):
    cheek = np.exp(-(((p[:,0]-s*.62)/.15)**2+((p[:,1]+.2)/.10)**2)**1.6)
    blend(cheek*.85*front*(mat==0), (1,.42,.55))

norm = lambda a: np.array(a, F)/np.linalg.norm(a)
key = norm([-.55,.75,.65])@R.T
dif = np.clip((n@key+.35)/1.35, 0, 1)
ts, shadowed = march(p+n*.012, np.tile(key, (len(p),1)), tmax=3, steps=50)
shade = np.where(shadowed, .9, 1.0)
ao = np.ones(len(p), F)
for i, h in enumerate((.04,.1,.18,.3)):
    ao -= np.clip(h-sdf(p+n*h), 0, None)*(1.5/(i+1))
ao = np.clip(ao, .45, 1)
sky = .5+.5*n[:,1]
fill = norm([.8,-.1,.5])@R.T
light = (.34+.22*sky)*ao + .66*dif*shade + .12*np.clip(n@fill, 0, 1)
rgb = col*light[:,None]*np.array([1.02,1.0,.98], F)
half = norm(key+v[0])
spec = np.clip(n@half, 0, 1)**np.where(mat==5, 90, 34)*np.where(mat==5, .5, .22)*shade
rim = (1-np.clip((n*v).sum(1), 0, 1))**3
rgb += spec[:,None] + rim[:,None]*np.array([.42,.22,.34], F)*(mat!=5)[:,None]
# kilau mata
for s in (-1, 1):
    for dx, dy, r in ((-.045,.075,.052), (.05,-.07,.026)):
        g = np.clip((r-np.hypot(p[:,0]-(s*.36+dx), p[:,1]-(.04+dy)))/.008+.5, 0, 1)*(mat==5)
        rgb += (1-rgb)*g[:,None]

img = np.zeros((N*N, 4), F)
img[hit,:3] = np.clip(rgb, 0, 1); img[hit,3] = 1
im = Image.fromarray((img.reshape(N,N,4)*255).astype(np.uint8), 'RGBA')
im.convert('RGBa').resize((600,600), Image.LANCZOS).convert('RGBA').save('img/maskot.webp', quality=92, method=6)
im.convert('RGBa').resize((600,600), Image.LANCZOS).convert('RGBA').save('/tmp/tools/maskot.png')
