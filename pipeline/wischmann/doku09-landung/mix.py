import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); TOT=T['total']; N=int(TOT*sr)+sr; v=np.pad(v,(0,max(0,N-len(v))))[:N]
out=np.zeros(N,np.float32)
W=lambda li,wi: T['lines'][li]['wt'][wi][0]
def add(x,t,g): i=int(t*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
Tm=lambda d: np.arange(int(d*sr))/sr
GW,GC,AFTER=15.35,17.70,20.50
B,TILT,CRUISE,WIDE,WM=W(1,0)-0.1,W(1,5)-0.1,W(2,0)-0.1,W(2,8)-0.1,W(3,0)-0.15
TWAIT=W(4,6)
rng=np.random.default_rng(9)
t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
# cabin hum (low), out during Wischmann's gesture
hum=bp(80,400,rng.standard_normal(N)); hum/=np.abs(hum).max()
envH=np.clip(np.minimum(t/0.5,1),0,1)*np.clip((WM-0.2-t)/0.5,0,1)+np.clip((t-(GC-0.4))/0.4,0,1)*np.clip((AFTER-t)/0.3,0,1)
out+=hum*envH*0.02
# seatbelt chime (ding-dong) at the start and when the cabin tilts
def chime(at,g=0.08):
    for k,f in enumerate([987.8,784.0]):
        t2=Tm(0.9); add(np.sin(2*np.pi*f*t2)*np.exp(-t2*4),at+k*0.35,g)
chime(0.25); chime(TILT+0.1,0.06)
# take-off roar (filtered noise swell)
d=TILT-B+0.4; t2=Tm(d); ro=bp(60,1500,rng.standard_normal(len(t2))); ro/=np.abs(ro).max()
add(ro*np.clip(t2/0.5,0,1)*np.clip((d-t2)/0.4,0,1),B-0.1,0.10)
# wind on the wing
d=WM-CRUISE; t2=Tm(d); wi=bp(300,2500,rng.standard_normal(len(t2))); wi/=np.abs(wi).max()
add(wi*(0.7+0.3*np.sin(2*np.pi*0.7*t2))*np.clip(t2/0.3,0,1)*np.clip((d-t2)/0.3,0,1),CRUISE,0.05)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# baggage belt rumble + clock ticks while waiting
d=TOT-AFTER; t2=Tm(d); be=bp(100,700,rng.standard_normal(len(t2))); be/=np.abs(be).max()
add(be*np.clip(t2/0.5,0,1)*np.clip((d-t2)/0.6,0,1),AFTER,0.018)
for k in range(int((TOT-0.9-TWAIT)*8)):
    t2=Tm(0.02); add(np.sin(2*np.pi*2500*t2)*np.exp(-t2*300),TWAIT+k/8,0.05)
# soft documentary pad, out at "Doch dann", back after the gestures
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((WM-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((TOT-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
