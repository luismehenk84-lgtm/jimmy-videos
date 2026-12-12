import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(16); fx=np.zeros(N,np.float32)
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
def clack():
    t=T(0.06); return bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*90)
JIM0=4.9; ERDE=6.54; BAU=9.56; LINKS=11.66; KENN=14.24; P7=16.16; WER=21.64; EUR20=23.48; KLEIN=24.6; RV=26.94; EUR80=29.64
SCHIEB=32.06; VOLL=35.88; SPUR=37.34; RAST=37.94; ZWEI=40.32; EINS=41.6; LEIT=43.48; KUSS=44.34; DORF=45.88; CM30=46.76; HEINZ=49.56
TEMPO=52.44; ALPEN=54.78; AEQ=56.52; ERDEZU=57.88; GOLF2=60.16; KALT=62.38; PERF=63.76; KEIN=66.32; BAUST=67.76; Y2031=69.5; DROP=RV+0.5
for c,g in [(1.6,0.35),(DROP,0.45),(VOLL+0.1,0.4),(EINS-0.2,0.25),(KUSS,0.25),(47.4,0.4),(ALPEN,0.5),(ALPEN+0.5,0.35),(ERDEZU,0.45),(KALT+0.1,0.4)]: add(bums(),c,g)
# zipper rattle while driving (soft clacks)
for a,b in [(0.0,ERDE-0.3),(VOLL+0.2,AEQ)]:
    tt=a
    while tt<b: add(clack(),tt,0.05); tt+=0.09
# whooshes
add(whoosh(1.0,200,3000),DROP-0.9,0.12); add(whoosh(1.4,150,2500),VOLL,0.14); add(whoosh(1.2,200,3500),TEMPO,0.12); add(whoosh(1.6,150,2000),GOLF2,0.12); add(whoosh(1.0,200,3000),KALT-0.6,0.12); add(whoosh(1.0,200,3000),ERDE-0.3,0.10)
# welding sizzle (short)
t=T(1.2); add(bp(rng.standard_normal(len(t)),3000,8000)*np.sin(np.pi*t/1.2)**2,SCHIEB+0.3,0.05)
# cash register 80 €
t=T(0.4); add(np.sin(2*np.pi*2000*t)*np.exp(-t*10)+np.sin(2*np.pi*2600*t)*np.exp(-t*12),EUR80+0.2,0.07)
# stamp thumps
for c in [KENN+0.3,EUR20,VOLL,CM30,ALPEN,PERF,Y2031]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],BAU,LINKS,S['legal'],WER,KLEIN,SCHIEB,RAST,ZWEI,LEIT,HEINZ,TEMPO,AEQ,KALT,KEIN,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
