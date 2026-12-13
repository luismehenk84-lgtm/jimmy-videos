import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(18); fx=np.zeros(N,np.float32)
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
JIM=2.9; MAEH=6.12; RAS=7.64; VERB=9.24; EUR=12.44; HZ=15.22; DB=16.38; SCHN=19.06; STROH=20.32; HECKE=22.62; SPORT=23.88; WM=26.0; BAL=26.72; BALL=27.74
SONN=30.52; SOT=31.98; WEG=32.46; MON=34.66; ERL=37.2; SCHNEE=38.58; CM=40.22; SCHNEE2=41.3; DURCH=42.6; DF=43.6
for c in [EUR,DB,STROH,HECKE,SPORT,WM+0.1,BALL,WEG,ERL,SCHNEE2]: add(kaching(),c,0.08)
for c,g in [(MAEH,0.3),(HECKE,0.35),(SPORT,0.35),(WM,0.5),(WEG,0.5),(DURCH-0.1,0.35)]: add(bums(),c,g)
add(whoosh(0.9,200,3000),SCHN-0.4,0.12); add(whoosh(1.2,150,2500),BAL,0.12); add(whoosh(0.8,200,3500),SOT,0.12); add(whoosh(1.5,100,1500),WEG+0.6,0.1)
# 112 dB beep of the meter
t=T(0.25); add(np.sin(2*np.pi*1400*t)*(t<0.2),DB,0.05)
for c in [VERB,WEG,ERL,DF]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [0.3,JIM,RAS+0.2,STROH,BALL,MON+0.2,CM,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
