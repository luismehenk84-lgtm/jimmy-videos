import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(13); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(bb,aa,n)
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=bp(rng.standard_normal(len(t)),lo,hi); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def crackle(dur,dens=60):
    t=T(dur); x=np.zeros(len(t))
    for c in rng.uniform(0,dur,int(dur*dens)):
        i=int(c*sr); k=np.arange(min(200,len(t)-i)); x[i:i+len(k)]+=rng.uniform(0.3,1)*np.exp(-k/25)*rng.standard_normal(len(k))
    x=bp(x,2000,9000); return x/np.abs(x).max()
WUND=5.5; DISC=14.64; VIERZ=16.08; KIPPE=30.14; SBR=31.58; ZUG=35.58; ENTT=43.38; SONNE=48.68; EUR=52.0; KEINE=63.68
add(whoosh(2.5),0.2,0.12)
# sparkler crackle in hook + while lit
for a,b in [(WUND,L[1]),(SBR-0.4,S['end'])]: add(crackle(b-a),a,0.05)
# carts rattle
t=T(1.5); add(bp(rng.standard_normal(len(t)),800,4000)*(0.5+0.5*np.sin(2*np.pi*14*t))*np.sin(np.pi*t/1.5),DISC,0.06)
# tape rips
for k in range(4): t=T(0.35); add(bp(rng.standard_normal(len(t)),1500,7000)*np.sin(np.pi*t/0.35),S['build']+0.2+k*0.42,0.08)
add(whoosh(2.0,150,1500),27.1,0.15)
# fuse hiss running up, ignition whoomp
t=T(SBR-0.4-KIPPE-0.6); add(bp(rng.standard_normal(len(t)),3000,8000)*0.6,KIPPE+0.6,0.06)
t=T(0.8); add(np.sin(2*np.pi*(60+40*t)*t)*np.exp(-t*4),SBR-0.4,0.35)
# birds chirps
for k in range(8):
    t=T(0.12); add(np.sin(2*np.pi*np.cumsum(3000+2000*np.sin(2*np.pi*20*t))/sr)*np.sin(np.pi*t/0.12),ZUG+0.4+k*0.31+rng.uniform(0,0.1),0.04)
# sun 'ding'
t=T(0.6); add(np.sin(2*np.pi*880*t)*np.exp(-t*6),SONNE+0.6,0.06)
# stamp thumps
for c in [ENTT,EUR,KEINE]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
# neighbours' fireworks at midnight
for k in range(14):
    c=S['end']+0.2+k*0.36+rng.uniform(0,0.2); t=T(0.5); add(np.sin(2*np.pi*55*t)*np.exp(-t*12)+0.4*bp(rng.standard_normal(len(t)),200,2000)*np.exp(-t*10),c,0.12); add(crackle(0.6,80),c+0.15,0.02)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['buy'],DISC,VIERZ,S['legal'],S['build'],24.92,27.08,S['light'],SBR,S['glow'],ZUG,S['heinz'],41.12,S['space'],SONNE,S['amt'],S['burn'],58.64,S['end'],S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
