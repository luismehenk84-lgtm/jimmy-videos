import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(15); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(bb,aa,n)
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=bp(rng.standard_normal(len(t)),lo,hi); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def bums(dur=0.9,f0=90,f1=35):
    # short deep boom: sine sweep + short crack
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; b=np.sin(ph)*np.exp(-t*4.5)
    c=bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6; return b+c
JIM0=4.04; KJH=5.46; MORN=9.42; BERG=14.3; P23=15.76; NUR=20.0; EUR10=21.26; EIS=22.72; KLEIN=25.28; KJ=26.94; EUR80=27.48
NACH=30.08; FREI=32.9; LACK=35.72; HEINZ=37.38; POLEN=38.54; TEICH=40.92; SCHALL=45.04; FENST=46.78; MOND=52.22; KONT=53.68
KEIN=57.18; GAR=59.14; MORGEN=61.7; BERG2=65.1; LAND=KJ+1.3
# booms
for c,g in [(1.2,0.35),(KJH-0.2,0.3),(LAND,0.4),(FREI-0.3,0.4),(SCHALL,0.5),(MOND-0.2,0.35)]: add(bums(),c,g)
# jet whooshes / afterburner
add(whoosh(2.2,150,2500),0.0,0.10); add(whoosh(1.8,200,3000),KJ-0.6,0.14); add(whoosh(1.2,150,1500),NACH+0.1,0.10)
add(whoosh(1.4,200,3500),SCHALL-1.2,0.14); add(whoosh(1.2,200,3000),S['moon']+0.1,0.10)
# steam hiss at the pond (short)
t=T(1.0); add(bp(rng.standard_normal(len(t)),2500,7000)*np.sin(np.pi*t/1.0)**2,TEICH+0.1,0.05)
# toupet flutter
add(whoosh(0.6,800,4000),POLEN,0.07)
# glass shatter tinkles
for k in range(14):
    t=T(0.25); f=2500+rng.random()*3500; add(np.sin(2*np.pi*f*t)*np.exp(-t*25),FENST-0.1+k*0.07,0.05)
# cash register for 80 €
t=T(0.4); add(np.sin(2*np.pi*2000*t)*np.exp(-t*10)+np.sin(2*np.pi*2600*t)*np.exp(-t*12),EUR80+0.2,0.07)
# stamp thumps
for c in [BERG,EUR10,FREI,GAR,BERG2]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],MORN,S['legal'],NUR,EIS,KLEIN,LACK,HEINZ,FENST,KONT,KEIN,MORGEN,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
