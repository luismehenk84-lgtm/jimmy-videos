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
GW,GC,AFTER=16.30,18.65,21.35
AIR,WM=W(2,2)-0.1,W(3,0)-0.15
rng=np.random.default_rng(7)
t=np.arange(N)/sr
# parking-lot ambience (out during the gestures)
b,a=signal.butter(2,[200/(sr/2),1800/(sr/2)],'band'); amb=signal.lfilter(b,a,rng.standard_normal(N)); amb/=np.abs(amb).max()
envA=np.clip(1-np.clip((t-(W(3,0)-0.3))/0.4,0,1)+np.clip((t-AFTER)/0.5,0,1),0,1)
out+=amb*envA*0.016
# engine for the drive-in (0-1.6 s)
t2=Tm(1.9); f=70+40*np.clip(t2/1.6,0,1)*(1-np.clip((t2-1.5)/0.4,0,1))
eng=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5+np.sin(2*np.pi*np.cumsum(f*2)/sr)*0.5
eng=signal.lfilter(*signal.butter(2,600/(sr/2)),eng); add(eng*np.minimum(1,(1.9-t2)/0.4),0,0.06)
# stretch "squeak" sweeps when the car grows
for ts,d in [(W(1,7)-0.05,0.3),(W(2,1)-0.15,0.7),(W(2,4)-0.1,1.2),(W(2,7)-0.35,1.4)]:
    t2=Tm(d); add(np.sin(2*np.pi*(300*t2+700*t2*t2/d))*np.sin(np.pi*t2/d)*0.6,ts,0.05)
# helicopter chop during the aerial shots
ta=np.arange(int((WM-AIR)*sr))/sr
noise=signal.lfilter(*signal.butter(2,500/(sr/2)),rng.standard_normal(len(ta))); noise/=np.abs(noise).max()
chop=noise*(0.5+0.5*np.sign(np.sin(2*np.pi*11*ta)))*np.minimum(1,ta/0.3)*np.minimum(1,(ta[-1]-ta)/0.2)
add(chop,AIR,0.06)
# referee whistle when the car arrives on the field
t2=Tm(0.6); add(np.sin(2*np.pi*(2800+60*np.sin(2*np.pi*40*t2))*t2)*np.minimum(1,(0.6-t2)/0.05),W(2,7)+0.25,0.05)
# ball bounces on the roof
tb=W(2,7)+0.2
for k in range(4):
    t2=Tm(0.1); add(np.sin(2*np.pi*(260-600*t2)*t2)*np.exp(-t2*40),tb+k*0.98,0.12*(0.7**k))
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# car door when he gets out
t2=Tm(0.18); add(np.sin(2*np.pi*(150-300*t2)*t2)*np.exp(-t2*25),W(4,2)-0.05,0.2)
# soft documentary pad, out at "Doch dann", back after the gestures
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((W(3,0)-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
