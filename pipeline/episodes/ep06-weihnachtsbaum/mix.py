import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(11); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def env(n,a=0.01,r=0.2):
    e=np.ones(n); A=max(1,int(a*sr)); R=max(1,int(r*sr)); e[:A]=np.linspace(0,1,A); e[-R:]*=np.linspace(1,0,R); return e
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); n=signal.lfilter(bb,aa,n); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
add(whoosh(2.5),0.2,0.12)
for st,g in [(9.64,0.08),(34.4,0.1),(49.62,0.1)]: add(whoosh(2.2),st,g)
t=T(0.08); boing=np.sin(2*np.pi*np.cumsum(np.linspace(200,900,len(T(0.5))))/sr)*np.exp(-T(0.5)*5); add(boing,39.9,0.3)
t=T(0.9); hn=(signal.square(2*np.pi*330*t)*0.5+signal.square(2*np.pi*415*t)*0.5); bb,aa=signal.butter(2,1800/(sr/2)); t=T(0.5); crash=rng.standard_normal(len(t))*np.exp(-t*9); add(crash,51.0,0.35)
t=T(1.2); ding=np.sin(2*np.pi*1568*t)*np.exp(-t*4)+0.5*np.sin(2*np.pi*2093*t)*np.exp(-t*5); add(ding,43.9,0.12)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['tree'],9.64,S['legal'],S['over'],S['flag'],S['heinz'],S['star'],S['door'],S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
