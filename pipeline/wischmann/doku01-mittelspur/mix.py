import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); N=int(T['total']*sr)+sr; v=np.pad(v,(0,max(0,N-len(v))))[:N]
out=np.zeros(N,np.float32); rng=np.random.default_rng(5)
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def add(x,t,g): i=int(t*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
Tm=lambda d: np.arange(int(d*sr))/sr
def honk(d,f=420):
    t=Tm(d); s=signal.square(2*np.pi*f*t)*0.5+signal.square(2*np.pi*f*1.26*t)*0.5; return bp(s,300,3000)*np.minimum(1,t*60)*np.minimum(1,(d-t)*40)
for i in range(14): add(honk(0.15+rng.random()*0.4, 360+rng.random()*200), 12.9+rng.random()*5.0, 0.07)
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,19.8,0.6)
# ship horn in the jam
th=Tm(1.6); add((np.sin(2*np.pi*72*th)*0.6+np.sin(2*np.pi*108*th)*0.4)*np.minimum(1,th*6)*np.minimum(1,(1.6-th)*3),14.2,0.5)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,22.15+off,0.26)
# soft documentary pad (no noise): two chord layers, fades out at "Doch dann", back after the gestures
t=np.arange(N)/sr; pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((18.3-t)/0.6,0,1)+np.clip((t-25.0)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
