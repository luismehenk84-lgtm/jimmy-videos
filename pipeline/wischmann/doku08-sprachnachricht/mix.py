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
GW,GC,AFTER=14.25,16.60,19.30
LAPSE,AIR,WM=W(2,0)-0.1,W(2,5)-0.1,W(3,0)-0.15
TSEND,TNEW=W(4,2),W(4,5)
rng=np.random.default_rng(8)
t=np.arange(N)/sr
# street ambience (out during the gestures)
b,a=signal.butter(2,[200/(sr/2),1800/(sr/2)],'band'); amb=signal.lfilter(b,a,rng.standard_normal(N)); amb/=np.abs(amb).max()
envA=np.clip(1-np.clip((t-(WM-0.3))/0.4,0,1)+np.clip((t-AFTER)/0.5,0,1),0,1)
out+=amb*envA*0.016
# WhatsApp-style record "blip" at the start and at the new recording
def blip(at,g=0.12):
    t2=Tm(0.12); add(np.sin(2*np.pi*(880+600*t2/0.12)*t2)*np.exp(-t2*25),at,g)
blip(0.25); blip(TNEW-0.05)
# time-lapse whoosh with ticking clock
tl=Tm(AIR-LAPSE); wh=signal.lfilter(*signal.butter(2,[300/(sr/2),3000/(sr/2)],'band'),rng.standard_normal(len(tl))); wh/=np.abs(wh).max()
add(wh*np.sin(np.pi*tl/tl[-1])*(0.6+0.4*np.sin(2*np.pi*3*tl)),LAPSE,0.05)
for k in range(int((AIR-LAPSE)*12)):
    t2=Tm(0.02); add(np.sin(2*np.pi*2500*t2)*np.exp(-t2*300),LAPSE+k/12,0.06)
# chart fanfare (simple major arpeggio) at "Platz 1"
for k,f in enumerate([523.3,659.3,784.0,1046.5]):
    t2=Tm(0.35); add((np.sin(2*np.pi*f*t2)+0.3*np.sin(4*np.pi*f*t2))*np.exp(-t2*6),W(2,6)+k*0.09,0.05)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# "sent" whoosh
t2=Tm(0.35); sw=signal.lfilter(*signal.butter(2,[800/(sr/2),5000/(sr/2)],'band'),rng.standard_normal(len(t2))); add(sw/np.abs(sw).max()*np.sin(np.pi*t2/0.35),TSEND-0.05,0.08)
# soft documentary pad, out at "Doch dann", back after the gestures
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((WM-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
