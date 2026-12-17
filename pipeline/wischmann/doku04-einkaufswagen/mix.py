import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); N=int(T['total']*sr)+sr; v=np.pad(v,(0,max(0,N-len(v))))[:N]
out=np.zeros(N,np.float32)
W=lambda li,wi: T['lines'][li]['wt'][wi][0]
def add(x,t,g): i=int(t*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
Tm=lambda d: np.arange(int(d*sr))/sr
GW,GC=19.25,21.6
rng=np.random.default_rng(4)
# cart rattle: short metallic clicks, sparse while gathering, dense during the migration
def click():
    t=Tm(0.05); f=rng.uniform(2500,5200); return np.sin(2*np.pi*f*t)*np.exp(-t*120)
tt=W(2,3)
while tt<W(3,0)-0.15:
    dense=tt>W(2,7); add(click(),tt,0.05 if dense else 0.03); tt+=rng.uniform(0.015,0.05) if dense else rng.uniform(0.08,0.2)
# low herd rumble during migration
t=Tm(W(3,0)-W(2,7)); b,a=signal.butter(2,120/(sr/2)); rum=signal.lfilter(b,a,rng.standard_normal(len(t))); rum/=np.abs(rum).max()
add(rum*np.minimum(1,t/0.6)*np.minimum(1,(t[-1]-t)/0.3),W(2,7),0.12)
# moon landing: soft deep thud
t=Tm(0.7); th=np.sin(2*np.pi*(70-30*t)*t)*np.exp(-t*7); add(th,W(3,1),0.35)
# coin ping
t=Tm(0.8); ping=(np.sin(2*np.pi*2637*t)+0.5*np.sin(2*np.pi*3951*t))*np.exp(-t*6); add(ping,W(5,3)-0.3,0.08)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# soft documentary pad, out at "Doch dann", back after the gestures
t=np.arange(N)/sr; pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((W(4,0)-t)/0.6,0,1)+np.clip((t-24.0)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
