import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json'))
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(21); fx=np.zeros(N,np.float32)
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
DARF=7.04; NEIN=8.88; EUR=11.82; TROTZ=15.6; R400=16.9; ASPH=19.76; WEG=20.38; R4K=21.14; GRAB=23.08; TIEF=24.04; HEINZ=26.18; FAELLT=28.16; R80=29.14; GRUND=30.84
KANAL=33.06; SCHIFF=35.6; PASS=37.72; FILM=40.08; KALT=41.62; EUR2=43.44; PFAND=45.76; DURCH=48.22; DF=49.22
for c in [EUR,WEG,TIEF,FAELLT,KANAL,PASS]: add(kaching(),c,0.08)
add(bums(),WEG,0.3); add(bums(),TIEF,0.35); add(bums(0.5,140,60),FAELLT+0.4,0.3); add(bums(),GRUND-0.3,0.45); add(bums(),DURCH,0.5)
# car whooshes during cruising
for c in [1.0,3.5,6.0,9.6,11.9,14.2]: add(whoosh(0.7,250,3000),c,0.08)
for k in range(10): add(whoosh(0.35,400,4000),TROTZ+0.4+k*0.38,0.06)
add(whoosh(1.0,300,4000),KANAL-0.3,0.1); add(whoosh(1.2,150,2500),SCHIFF,0.1)
# ship horn (deep two-tone)
for c,dur in [(SCHIFF+0.3,1.4),(DURCH-0.1,1.0)]:
    t=T(dur); h=(np.sin(2*np.pi*98*t)+0.6*np.sin(2*np.pi*147*t)+0.3*np.sin(2*np.pi*196*t))*np.minimum(1,t/0.05)*np.minimum(1,(dur-t)/0.15); add(h,c,0.07)
# phone camera clicks
for k in range(6):
    t=T(0.05); add(bp(rng.standard_normal(len(t)),2000,6000)*np.exp(-t*80),FILM+0.2+k*0.21,0.12)
for c in [EUR2,DF]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [0.3,DARF,R400,GRAB,PFAND,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
