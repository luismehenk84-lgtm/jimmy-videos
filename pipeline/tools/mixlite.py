import json, wave, sys, numpy as np
from scipy import signal
# usage: mixlite.py DIR "pop:t,t;boom:t;wah:t;ding:t;splash:t;clack:t"
D=sys.argv[1]; ev=sys.argv[2]
with wave.open(D+'/voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(1); fx=np.zeros(N,np.float32)
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def add(x,t,g):
    i=int(t*sr)
    if 0<=i<N: x=x[:N-i]; fx[i:i+len(x)]+=x*g
t=T(0.12); POP=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
t=T(0.8); BOOM=np.sin(2*np.pi*np.cumsum(40+60*np.exp(-t*6))/sr)*np.exp(-t*5)+bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6
t=T(0.6); DING=(np.sin(2*np.pi*1320*t)+0.4*np.sin(2*np.pi*1320*2.76*t))*np.exp(-t*6)
t=T(0.9); SPL=bp(rng.standard_normal(len(t)),300,5000)*np.exp(-t*4)*2
def wah():
    out=[]
    for k in range(4):
        f=392*(2**(-k/12)); t=T(0.36 if k<3 else 0.8); s=signal.sawtooth(2*np.pi*f*t); out.append(bp(s,200,2500)*np.minimum(1,t*20)*np.minimum(1,(t[-1]-t)*8))
    return np.concatenate(out)
S={'pop':(POP,0.2),'boom':(BOOM,0.45),'ding':(DING,0.07),'splash':(SPL,0.25),'wah':(wah(),0.12)}
for part in ev.split(';'):
    k,ts=part.split(':')
    for x in ts.split(','): add(S[k][0],float(x),S[k][1])
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*131*t)+0.3*np.sin(2*np.pi*196*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.02
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open(D+'/mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
