import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); Ls=[l['start'] for l in d['lines']]; w=lambda li,wi: d['lines'][li]['wt'][wi][0]
with wave.open('voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(6); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def knock(): t=T(0.15); return bp(rng.standard_normal(len(t)),150,1500)*np.exp(-t*40)*3
def chime(): # three-tone station gong
    out=np.zeros(int(1.4*sr))
    for k,f in enumerate((587,698,880)):
        t=T(0.9); s=(np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2*t))*np.exp(-t*4); i=int(k*0.25*sr); out[i:i+len(s)]+=s[:len(out)-i]
    return out/np.abs(out).max()
def wah(f0=330,n=1,dur=0.42):
    out=[]
    for k in range(n):
        f=f0*(2**(-k/12)); t=T(dur if k<n-1 else dur*2.2); s=signal.sawtooth(2*np.pi*np.cumsum(f*np.ones(len(t)))/sr); s=bp(s,200,2500)*np.minimum(1,t*20)*np.minimum(1,(t[-1]-t)*8); out.append(s)
    return np.concatenate(out)
D=Ls[1:6]
for x in D: add(chime(),x-0.9,0.07)
add(chime(),0.0,0.06)
t=T(1.2); moo=bp(signal.sawtooth(2*np.pi*np.cumsum(140-25*t)/sr),150,1500)*np.sin(np.pi*t/1.2); add(moo,w(2,5)+0.3,0.12)
add(knock(),w(2,11),0.4)
# backwards clack-clack
t0=Ls[3]
while t0<Ls[4]-0.2: add(knock()*0.5,t0,0.1); add(knock()*0.5,t0+0.12,0.08); t0+=0.55
for k in range(12): add(knock()*0.4,w(4,12)+k*0.15,0.1)
tt=T(0.6); kc=(np.sin(2*np.pi*2100*tt)+np.sin(2*np.pi*2640*tt))*np.exp(-tt*7); add(kc,w(4,15)+0.8,0.1)
add(wah(392,4,0.36),w(6,4)+0.9,0.13)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*110*t)+0.3*np.sin(2*np.pi*165*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.02
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
