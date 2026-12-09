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
add(whoosh(2.5),0.2,0.12); add(whoosh(3.0,200,2500),38.1,0.14)
# tiny horn "moep"
t=T(0.35); moep=np.sign(np.sin(2*np.pi*420*t))*0.3*np.exp(-t*3)*np.minimum(1,t*60); bb,aa=signal.butter(2,1500/(sr/2)); add(signal.lfilter(bb,aa,moep),20.6,0.12)
# organ chord (one press)
t=T(2.6); org=sum(np.sin(2*np.pi*f*t)+0.4*np.sin(4*np.pi*f*t)+0.2*np.sin(6*np.pi*f*t) for f in [65.4,98,130.8,164.8,196,261.6]); org*=np.minimum(1,t*25)*np.exp(-t*0.9); org/=np.abs(org).max(); add(org,28.78,0.3)
# baubles tinkling
for k in range(9):
    t=T(0.4); f=2400+rng.random()*1800; add(np.sin(2*np.pi*f*t)*np.exp(-t*12),31.9+k*0.22+rng.random()*0.1,0.06)
# Mars honks back: low two-tone
t=T(0.9); mh=(np.sign(np.sin(2*np.pi*150*t))+np.sign(np.sin(2*np.pi*190*t)))*np.minimum(1,t*30)*np.exp(-t*1.5); bb,aa=signal.butter(2,900/(sr/2)); mh=signal.lfilter(bb,aa,mh); mh/=np.abs(mh).max(); add(mh,43.85,0.18)
# UFO theremin wobble
t=T(2.2); uf=np.sin(2*np.pi*np.cumsum(700+120*np.sin(2*np.pi*6*t))/sr)*np.sin(np.pi*t/2.2); add(uf,45.9,0.07)
t=T(0.25); click=rng.standard_normal(len(t))*np.exp(-t*30); add(click,54.9,0.22)
t=T(1.4); wah=np.sin(2*np.pi*np.cumsum(np.linspace(220,130,len(t)))/sr)*np.exp(-t*1.5)*np.minimum(1,t*20); add(wah,64.5,0.12)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['truck'],7.02,10.08,S['legal'],S['organ'],22.48,25.76,S['space'],S['ufo'],48.2,50.62,56.56,S['home'],61.12,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
