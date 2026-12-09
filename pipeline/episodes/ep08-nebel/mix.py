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
for st,g in [(9.0,0.08),(50.72,0.12)]: add(whoosh(2.2),st,g)
add(whoosh(3.5,200,2500),35.0,0.14)
t=T(1.2); ding=np.sin(2*np.pi*1568*t)*np.exp(-t*4)+0.5*np.sin(2*np.pi*2093*t)*np.exp(-t*5); add(ding,27.95,0.12)
t=T(0.6); poof=rng.standard_normal(len(t))*np.exp(-t*7); bb,aa=signal.butter(2,900/(sr/2)); poof=signal.lfilter(bb,aa,poof); poof/=np.abs(poof).max(); add(poof,36.6,0.3)
t=T(0.8); roar=rng.standard_normal(len(t))*np.exp(-t*3)*np.minimum(1,t*15); bb,aa=signal.butter(2,[80/(sr/2),400/(sr/2)],'band'); roar=signal.lfilter(bb,aa,roar); roar/=np.abs(roar).max(); add(roar,52.0,0.25)
t=T(0.25); click=rng.standard_normal(len(t))*np.exp(-t*30); add(click,60.22,0.25)
t=T(0.5); bleat=np.sin(2*np.pi*(520+60*np.sin(2*np.pi*14*t))*t)*np.exp(-t*4)*np.minimum(1,t*30); add(bleat,47.0,0.1)
t=T(1.4); wah=np.sin(2*np.pi*np.cumsum(np.linspace(220,130,len(t)))/sr)*np.exp(-t*1.5)*np.minimum(1,t*20); add(wah,66.9,0.12)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['fog'],9.0,S['legal'],S['lights'],23.44,S['time'],S['knight'],40.98,L[7],51.92,54.16,L[9],S['home'],S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
