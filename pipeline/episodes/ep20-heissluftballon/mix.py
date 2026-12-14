import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json'))
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(20); fx=np.zeros(N,np.float32)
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
def roar(dur):  # gas burner: short low whoosh
    t=T(dur); n=bp(rng.standard_normal(len(t)),80,900); n=n/np.abs(n).max(); return n*np.minimum(1,t/0.08)*np.exp(-t*1.6)
HEISS=7.28; SIEB=16.76; ZUND=19.12; FREI=21.0; ASPH=22.24; HEINZ=23.94; GESCHM=25.28; BADE=27.85; HEBT=30.3; LAND=33.02; ZUG=34.26; SCHNF=35.26; SKI=37.22; GRAS=38.96
KORR=42.48; GEFR=45.48; DORF=47.3; EISB=48.76; STREU=50.02; DURCH=52.38; DF=53.42
for c in [ASPH,GESCHM,LAND,SCHNF,GRAS,STREU]: add(kaching(),c,0.08)
add(bums(),ZUND,0.45); add(roar(1.6),ZUND,0.12); add(roar(1.4),HEBT,0.1); add(bums(),SCHNF-0.9,0.3); add(bums(),DURCH,0.5); add(bums(0.5,140,60),EISB+0.3,0.3)
add(whoosh(0.9,200,3000),HEISS-0.4,0.1); add(whoosh(1.0,300,4000),FREI-0.2,0.1); add(whoosh(1.2,150,2500),HEBT+0.2,0.1); add(whoosh(0.8,300,4000),ZUG,0.1); add(whoosh(1.4,600,5000),DORF-0.2,0.08)
# alarm clock beeps at 07:00
for k in range(4):
    t=T(0.09); add(np.sin(2*np.pi*2000*t),SIEB-0.1+k*0.18,0.05)
for c in [KORR,STREU,DF]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [0.3,BADE,SKI,GEFR,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
