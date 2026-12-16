import wave, numpy as np
from scipy import signal
sr=44100; TOT=10.8; N=int(TOT*sr); out=np.zeros(N,np.float32); rng=np.random.default_rng(7)
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; return w.getframerate(),x
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def add(x,t,g): i=int(t*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
T=lambda d: np.arange(int(d*sr))/sr
def screech(d):
    t=T(d); f=2300+250*np.sin(2*np.pi*7*t); s=np.sin(2*np.pi*np.cumsum(f)/sr)+0.6*np.sin(2*np.pi*np.cumsum(f*1.5)/sr)
    return (s*0.5+0.5*bp(rng.standard_normal(len(t)),1500,5000))*np.minimum(1,t*8)*np.minimum(1,(d-t)*6)
def clang():
    t=T(0.6); return (bp(rng.standard_normal(len(t)),300,4000)*np.exp(-t*10)+np.sin(2*np.pi*520*t)*np.exp(-t*7)*0.5+np.sin(2*np.pi*780*t)*np.exp(-t*9)*0.3)
def honk(d):
    t=T(d); s=signal.square(2*np.pi*420*t)*0.5+signal.square(2*np.pi*530*t)*0.5; return bp(s,300,3000)*np.minimum(1,t*60)*np.minimum(1,(d-t)*40)
add(screech(1.4),0.2,0.16); add(clang(),2.12,0.5); add(screech(1.2),3.0,0.2); add(screech(0.4),4.6,0.14)
add(honk(0.18),8.75,0.35); add(honk(0.45),9.05,0.35)
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,5.7,1.0)
out=out/np.abs(out).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
