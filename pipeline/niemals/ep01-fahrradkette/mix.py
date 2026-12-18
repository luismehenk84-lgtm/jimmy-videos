import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); N=int(T['total']*sr)+sr//2; v=np.pad(v,(0,max(0,N-len(v))))[:N]
L=[l['start'] for l in T['lines']]; W=lambda a,b:T['lines'][a]['wt'][b][0]
out=np.zeros(N,np.float32); rng=np.random.default_rng(4)
def add(x,t0,g): i=int(t0*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
Tm=lambda d: np.arange(int(d*sr))/sr
def note(f,d,kind='tuba'):
    t=Tm(d); env=np.minimum(1,t*40)*np.exp(-t*(3 if kind=='tuba' else 2))
    s=signal.sawtooth(2*np.pi*f*t)*0.6+np.sin(2*np.pi*f*t) if kind=='tuba' else signal.square(2*np.pi*f*t,0.3)*0.5
    return bp(s,40 if kind=='tuba' else 300,1200 if kind=='tuba' else 3500)*env
def march(t0,t1,g=1.0):
    bpm=120; beat=60/bpm; bass=[98,147,98,147,110,165,98,147]; mel=[392,440,494,523,494,440,392,330,349,392,440,392]
    i=0; t=t0
    while t<t1-0.1:
        add(note(bass[i%8],beat*0.9,'tuba'),t,0.22*g)
        if i%2==0: add(note(mel[(i//2)%12],beat*1.8,'trp'),t,0.06*g)
        tt=Tm(0.05); add(bp(rng.standard_normal(len(tt)),2000,8000)*np.exp(-tt*60),t+beat/2,0.05*g)  # snare-ish tick
        i+=1; t+=beat
march(W(3,1)-0.7,W(3,4))
march(L[5],T['total']+0.3,0.9)
# klack
t=Tm(0.12); add(bp(rng.standard_normal(len(t)),800,5000)*np.exp(-t*40)+np.sin(2*np.pi*900*t)*np.exp(-t*50),W(1,4),0.4)
# fight bonks
f0=W(3,4); f1=L[4]-0.2; tt=f0
while tt<f1:
    t=Tm(0.18); f=np.linspace(500,140,len(t)); add(np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*18),tt,0.35); tt+=0.16+rng.random()*0.12
t=Tm(f1-f0); add(bp(rng.standard_normal(len(t)),300,2500)*0.5*np.minimum(1,t*8),f0,0.12)
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok')
