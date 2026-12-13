import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(19); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(bb,aa,n)
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=bp(rng.standard_normal(len(t)),lo,hi); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def bums(dur=0.9,f0=90,f1=35):
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; b=np.sin(ph)*np.exp(-t*4.5)
    c=bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6; return b+c
def kaching():
    t=T(0.5); return (np.sin(2*np.pi*2093*t)*np.exp(-t*9)+0.7*np.sin(2*np.pi*2637*t)*np.exp(-t*8)+0.5*np.sin(2*np.pi*3136*t)*np.exp(-(t-0.06).clip(0)*7)*(t>0.06))
MAMA=1.52; BAUK=5.84; EUR=8.92; ERL=13.41; KURVE=14.53; TURM=16.4; HEINZ=17.95; HAKEN=19.24; FUNK=20.08; AUS=22.08; M120=24.45
SAT=26.36; FAELLT=26.88; TEICH=27.43; KALT=28.25; KORR=32.0; RECH=35.27; VERB=37.1; EUR2=38.04; DURCH=40.45; DF=40.94
for c in [EUR,TURM,HAKEN,M120,SAT+0.3,EUR2]: add(kaching(),c,0.08)
for c,g in [(TURM,0.5),(SAT+0.3,0.5),(TEICH,0.35),(DURCH-0.1,0.35)]: add(bums(),c,g)
add(whoosh(0.9,200,3000),KURVE+0.6,0.12); add(whoosh(1.0,150,2500),HEINZ-0.2,0.1); add(whoosh(2.2,100,1500),AUS,0.1); add(whoosh(0.8,300,4000),SAT-0.4,0.12)
# phone ring (Mama)
for k in range(3):
    t=T(0.18); add(np.sin(2*np.pi*1320*t)*np.sin(2*np.pi*20*t)**2,MAMA-0.1+k*0.3,0.05)
for c in [ERL,KORR,VERB,DF]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
# Taschenrechner beeps
for k in range(5):
    t=T(0.06); add(np.sin(2*np.pi*2400*t),RECH-1.2+k*0.22,0.04)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [0.3,BAUK,FUNK,TEICH+0.3,RECH-1.6,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
