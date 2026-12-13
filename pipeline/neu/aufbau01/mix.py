import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); Ls=[l['start'] for l in d['lines']]; w=lambda li,wi: d['lines'][li]['wt'][wi][0]
with wave.open('voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(4); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def knock(): t=T(0.15); return bp(rng.standard_normal(len(t)),150,1500)*np.exp(-t*40)*3
def flip(): t=T(0.25); n=bp(rng.standard_normal(len(t)),800,6000); return n/np.abs(n).max()*np.sin(np.pi*t/0.25)
def ding(f=1320): t=T(0.6); return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*6)
def wah(f0=330,n=1,dur=0.42):
    out=[]
    for k in range(n):
        f=f0*(2**(-k/12)); t=T(dur if k<n-1 else dur*2.2); vib=1+0.012*np.sin(2*np.pi*5.5*t)*(k==n-1)
        s=signal.sawtooth(2*np.pi*np.cumsum(f*vib)/sr); s=bp(s,200,2500)*np.minimum(1,t*20)*np.minimum(1,(t[-1]-t)*8); out.append(s)
    return np.concatenate(out)
def boing(): t=T(0.5); return np.sin(2*np.pi*np.cumsum(180+400*np.exp(-t*6)*np.abs(np.sin(t*30)))/sr)*np.exp(-t*4)
ST=Ls[1:8]; TW=Ls[8]; END=Ls[9]
for s in ST+[END]: add(flip(),s,0.25); add(ding(1100),s+0.05,0.06)
add(ding(1568),3.5,0.08)
add(boing(),w(1,8)-0.4,0.25)
for k in range(30): add(knock()*0.4,ST[2]+0.1+k*0.045,0.12)  # parts clatter
t=T(0.6); honk=bp(signal.square(2*np.pi*400*t)+signal.square(2*np.pi*500*t),300,2500)*np.minimum(1,(0.6-t)*10); add(honk,w(3,11)-0.2,0.08)
for k in range(10): add(knock(),w(4,5)+k*0.22,0.18)  # Jürgen hammers
t=T(0.9)
for f,o in ((523,0),(659,0.15),(784,0.3)): add(bp(signal.sawtooth(2*np.pi*f*t),300,3000)*np.minimum(1,t*30)*np.exp(-t*2.5),w(5,7)-0.1+o,0.05)
for k in range(8): add(flip(),ST[5]+k*0.2,0.12)
for k in range(4): add(boing()*0.6,w(6,9)-0.2+k*0.12,0.12)
add(ding(2093),w(7,6),0.07)
add(wah(392,4,0.36),w(8,9)+0.3,0.13); add(knock(),w(8,9),0.4)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*131*t)+0.3*np.sin(2*np.pi*196*t)+0.2*np.sin(2*np.pi*262*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.02
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
