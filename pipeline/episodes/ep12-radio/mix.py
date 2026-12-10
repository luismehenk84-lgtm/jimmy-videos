import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(12); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); n=signal.lfilter(bb,aa,n); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def shutter():
    t=T(0.18); n=rng.standard_normal(len(t)); e=np.exp(-t*60)+0.6*np.exp(-np.maximum(t-0.07,0)*80)*(t>0.07); return n*e
LICHT=53.88; GEBL=67.96; BLITZ1=39.62
add(whoosh(2.5),0.2,0.12)
for c in [2.0,BLITZ1+0.4,LICHT+0.3,LICHT+1.3,GEBL]: add(shutter(),c,0.22)
# speakers stacking: little clacks
for k in range(12): t=T(0.04); add(rng.standard_normal(len(t))*np.exp(-t*150),29.96+k*0.29,0.14)
# radio jingle on "Radio Jimmy FM"
for i,f in enumerate([523.3,659.3,784.0,1046.5]):
    t=T(0.22); add((np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t))*np.exp(-t*8),35.0+i*0.16,0.07)
# radio static under Verkehrsfunk and Reichweite
for a,b in [(37.7,38.9),(45.4,46.2),(47.2,48.0)]:
    t=T(b-a); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[1500/(sr/2),6000/(sr/2)],'band'); n=signal.lfilter(bb,aa,n); add(n/np.abs(n).max()*np.sin(np.pi*t/(b-a)),a,0.05)
add(whoosh(2.0,150,1500),45.4,0.15)
# ufo phone ring
for k in range(2):
    t=T(0.4); f=np.where((t*20).astype(int)%2==0,1400,1700); add(np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/0.4),48.7+k*0.6,0.05)
# light beam zaps
for c in [LICHT+0.05,LICHT+1.05]:
    t=T(0.5); add(signal.chirp(t,3000,0.5,200)*np.exp(-t*6),c,0.07)
# paper stack + stamp thumps
t=T(0.5); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[2000/(sr/2),8000/(sr/2)],'band'); add(signal.lfilter(bb,aa,n)*np.exp(-t*6)*0.6,62.2,0.12)
for c in [64.44,GEBL+0.1]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['stop'],15.84,L[3],20.4,S['legal'],25.54,27.2,S['mast'],32.16,33.92,S['onair'],41.4,S['reach'],43.5,47.34,S['ufo'],50.9,S['moon'],56.04,S['fine'],62.28,S['end'],69.48,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
