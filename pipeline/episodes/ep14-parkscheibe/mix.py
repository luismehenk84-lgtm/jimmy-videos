import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(14); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(bb,aa,n)
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=bp(rng.standard_normal(len(t)),lo,hi); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
JIM0=5.96; PARKT=13.8; ALSO=21.12; GESCH=23.96; GURKE=28.0; EIN=30.82; V400=32.7; EUR80=38.44; HEINZ=41.12
ACHT=45.96; SONNE=48.22; VERSCH=52.92; AMT0=54.74; ZW1=57.72; UNI=59.88; ZW2=61.78; TERMIN=65.66
add(whoosh(2.5),0.2,0.12)
# clock ticks in hook (backwards-spinning disc)
for k in range(10): t=T(0.05); add(np.sin(2*np.pi*2400*t)*np.exp(-t*80),0.5+k*0.5,0.05)
# disc click when set to 10:00
t=T(0.08); add(np.sin(2*np.pi*1800*t)*np.exp(-t*60),ALSO+0.3,0.15); add(np.sin(2*np.pi*1500*t)*np.exp(-t*60),ALSO+0.6,0.12)
# coin/ding for 29 minutes and jar
for c,f in [(GESCH,1320),(GURKE,1760)]:
    t=T(0.5); add(np.sin(2*np.pi*f*t)*np.exp(-t*7)+0.4*np.sin(2*np.pi*f*1.5*t)*np.exp(-t*9),c,0.08)
# car whooshes during loop (fast at 400x)
for k in range(3): add(whoosh(0.9,200,1500),S['loop']+0.3+k*1.0,0.08)
for k in range(10): add(whoosh(0.25,300,2500),V400+k*0.25,0.05)
# cash register for 80 €
t=T(0.4); add(np.sin(2*np.pi*2000*t)*np.exp(-t*10)+np.sin(2*np.pi*2600*t)*np.exp(-t*12),EUR80+0.2,0.07)
# rewind sweep at time loss
t=T(1.6); add(np.sin(2*np.pi*np.cumsum(1200-700*t/1.6)/sr)*np.sin(np.pi*t/1.6)*0.6,S['time']+0.3,0.05)
# sunrise pad
t=T(2.5); add((np.sin(2*np.pi*392*t)+np.sin(2*np.pi*494*t)+np.sin(2*np.pi*587*t))/3*np.sin(np.pi*t/2.5),SONNE+0.1,0.05)
# big bang boom and reverse suck
t=T(1.6); add(np.sin(2*np.pi*(45+20*np.exp(-t*3))*t)*np.exp(-t*2.2)+0.5*bp(rng.standard_normal(len(t)),80,800)*np.exp(-t*2.5),S['bang']+0.05,0.4)
r=whoosh(0.8,200,3000); add(r*np.linspace(0.2,1,len(r)),VERSCH-0.1,0.12)
# stamp thumps
for c in [GESCH,ACHT,VERSCH,ZW2,TERMIN]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['arrive'],PARKT,S['legal'],ALSO,S['jar'],S['loop'],S['sell'],EUR80,HEINZ,S['time'],SONNE,AMT0,ZW1,UNI,S['end'],S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
