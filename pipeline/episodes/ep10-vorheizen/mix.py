import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(10); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); n=signal.lfilter(bb,aa,n); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
add(whoosh(2.5),0.2,0.12)
# sizzle when the Golf glows
t=T(2.4); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[3000/(sr/2),9000/(sr/2)],'band'); sz=signal.lfilter(bb,aa,n); sz=sz/np.abs(sz).max()*(0.6+0.4*(rng.random(len(t))>0.97))*np.sin(np.pi*t/2.4); add(sz,39.8,0.08)
# lava glug
for k in range(3):
    t=T(0.25); add(np.sin(2*np.pi*np.cumsum(np.linspace(90,220,len(t)))/sr)*np.exp(-t*10),49.7+k*0.35,0.18)
# falling whoosh into the earth
add(whoosh(3.0,150,1800),52.3,0.16)
# sand pop in NZ
t=T(0.4); add(rng.standard_normal(len(t))*np.exp(-t*12)*0.5,58.6,0.15)
# sheep "maeh"
t=T(0.8); f=330+25*np.sin(2*np.pi*7*t); sh=signal.sawtooth(2*np.pi*np.cumsum(f)/sr)*np.minimum(1,t*15)*np.exp(-t*1.8); bb,aa=signal.butter(2,[400/(sr/2),2500/(sr/2)],'band'); sh=signal.lfilter(bb,aa,sh); sh/=np.abs(sh).max(); add(sh,65.7,0.12)
# cash register ding
t=T(0.8); add((np.sin(2*np.pi*1760*t)+0.5*np.sin(2*np.pi*2637*t))*np.exp(-t*5),68.3,0.08)
# key click + sad wah
t=T(0.25); add(rng.standard_normal(len(t))*np.exp(-t*30),71.3,0.22)
t=T(1.4); wah=np.sin(2*np.pi*np.cumsum(np.linspace(220,130,len(t)))/sr)*np.exp(-t*1.5)*np.minimum(1,t*20); add(wah,72.7,0.12)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['cold'],10.44,12.6,S['legal'],22.32,S['shop'],28.28,32.24,S['grill'],36.96,S['melt'],45.66,S['sink'],S['nz'],61.94,65.34,68.22,S['end'],S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
