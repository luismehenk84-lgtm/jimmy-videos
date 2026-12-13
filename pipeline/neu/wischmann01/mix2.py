import wave, numpy as np
from scipy import signal
def rd(p):
    with wave.open(p) as f: return f.getframerate(), np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32).reshape(-1,f.getnchannels()).mean(1)/32768
sr,v=rd('voice.wav'); hsr,he=rd('he.wav')
if hsr!=sr: he=signal.resample(he,int(len(he)*sr/hsr))
N=len(v); fx=np.zeros(N,np.float32); rng=np.random.default_rng(3)
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def add(x,t,g):
    i=int(t*sr); x=x[:N-i]; fx[i:i+len(x)]+=x*g
def chirp(d):
    t=T(d); f=2400+400*np.sin(np.pi*t/d); env=np.minimum(1,t*90)*np.minimum(1,(d-t)*60)
    return (np.sin(2*np.pi*np.cumsum(f)/sr)+0.35*bp(rng.standard_normal(len(t)),1500,6000))*env
c=chirp(0.1); WH=np.concatenate([c,np.zeros(int(0.035*sr)),chirp(0.1)])   # pff pff, back to back
t=T(0.35); SW=bp(rng.standard_normal(len(t)),300,3000)*np.sin(np.pi*t/0.35)**2               # wisch
t=T(0.5); POOF=(bp(rng.standard_normal(len(t)),200,3000)*np.exp(-t*9)*1.5+np.sin(2*np.pi*np.cumsum(90+200*np.exp(-t*10))/sr)*np.exp(-t*7))
t=T(0.4); FZ=bp(rng.standard_normal(len(t)),2000,6000)*np.exp(-t*10)*0.6
def wah():
    out=[]
    for k in range(4):
        fr=392*(2**(-k/12)); t=T(0.36 if k<3 else 0.8); s=signal.sawtooth(2*np.pi*fr*t); out.append(bp(s,200,2500)*np.minimum(1,t*20)*np.minimum(1,(t[-1]-t)*8))
    return np.concatenate(out)
G=[6.43,12.73,19.35,27.49]
for i,g in enumerate(G):
    add(he,g+0.02,0.9); add(WH,g+0.72,0.22); add(SW,g+1.25,0.35)
    if i<3: add(POOF,g+2.2,0.5)
    else: add(FZ,g+2.2,0.5); add(wah(),g+2.6,0.12)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*131*t)+0.3*np.sin(2*np.pi*196*t))*(0.5+0.5*np.sin(2*np.pi*t)**8)*0.02
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
