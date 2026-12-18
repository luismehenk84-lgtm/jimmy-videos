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
GW,GC=21.5,23.85
rng=np.random.default_rng(5)
# register beep when the price shows
t=Tm(0.12); add(np.sin(2*np.pi*1800*t)*np.exp(-t*8),W(1,3)-0.05,0.07)
# surprise sting: short rising whoosh
t=Tm(0.35); add(np.sin(2*np.pi*(300+1500*t)*t)*np.sin(np.pi*t/0.35),W(1,8)-0.1,0.06)
# rummaging pops for each find
for tt in [W(2,2),W(2,3),W(2,3)+0.15,W(2,4)+0.1]:
    t=Tm(0.08); add(np.sin(2*np.pi*(900-3000*t)*t)*np.exp(-t*40),tt,0.12)
# crowd murmur growing while the queue reaches the border
t=Tm(W(3,0)-W(2,5)); b,a=signal.butter(2,[200/(sr/2),900/(sr/2)],'band'); mur=signal.lfilter(b,a,rng.standard_normal(len(t))); mur/=np.abs(mur).max()
add(mur*np.minimum(1,t/1.5)*np.minimum(1,(t[-1]-t)/0.3),W(2,5),0.05)
# milk -> cheese: soft magic pop
t=Tm(0.4); add(np.sin(2*np.pi*(500+900*t)*t)*np.exp(-t*9),W(3,4)-0.15,0.12)
# card terminal beep
t=Tm(0.18); add(np.sin(2*np.pi*2200*t)*(t<0.08)+np.sin(2*np.pi*2900*t)*(t>=0.1),W(5,2)+0.35,0.07)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# soft documentary pad, out at "Doch dann", back after the gestures
t=np.arange(N)/sr; pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((W(4,0)-t)/0.6,0,1)+np.clip((t-26.4)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
