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
GW,GC,AFTER=17.85,20.20,23.2
GO,STREET,PARK,COWS,WM,MON=W(1,9)-0.1,W(2,0)-0.1,W(2,4)-0.1,W(2,6)-0.1,W(3,0)-0.15,W(4,2)-0.1
rng=np.random.default_rng(10)
t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
# morning birds at the start
for k in range(7):
    t2=Tm(0.12); f0=3200+rng.random()*1500; add(np.sin(2*np.pi*(f0+t2*6000)*t2)*np.exp(-t2*25),0.3+k*0.45+rng.random()*0.2,0.03)
# lawnmower engine: pull-start, then two-stroke buzz (higher in the park), out at Wischmann
t2=Tm(0.5); add(bp(200,2000,rng.standard_normal(len(t2)))*np.exp(-t2*6),GO-0.45,0.05)
d=WM-GO; t2=Tm(d); f=np.where(t2<PARK-GO,38,38+np.clip(t2-(PARK-GO),0,1)*30)
ph=2*np.pi*np.cumsum(f)/sr; eng=signal.sawtooth(ph)*0.6+np.sign(np.sin(ph*2))*0.25+bp(150,1200,rng.standard_normal(len(t2)))*0.3
eng=signal.lfilter(*signal.butter(2,1800/(sr/2)),eng); eng/=np.abs(eng).max()
add(eng*np.clip(t2/0.15,0,1)*np.clip((d-t2)/0.15,0,1),GO,0.07)
# asphalt crunch on the street
for k in range(int((PARK-STREET)/0.12)):
    t2=Tm(0.05); add(bp(800,5000,rng.standard_normal(len(t2)))*np.exp(-t2*60),STREET+k*0.12,0.04)
# cows: moo + applause
def moo(at,f0=150,g=0.10):
    t2=Tm(1.1); f=f0*(1+0.25*np.sin(np.pi*t2/1.1)); ph=2*np.pi*np.cumsum(f)/sr
    x=sum(np.sin(ph*h)/h for h in range(1,7)); x=signal.lfilter(*signal.butter(2,900/(sr/2)),x); x/=np.abs(x).max()
    add(x*np.clip(t2/0.15,0,1)*np.clip((1.1-t2)/0.3,0,1),at,g)
moo(COWS+0.05)
for k in range(int((WM-COWS-0.2)*28)):
    t2=Tm(0.03); add(bp(900,4500,rng.standard_normal(len(t2)))*np.exp(-t2*120),COWS+0.25+k/28+rng.random()*0.02,0.05)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
moo(GC+2.3,120,0.06)
# snoring on monday
for k in range(int((TOT-MON)/1.6)+1):
    t2=Tm(0.9); s=bp(60,500,rng.standard_normal(len(t2)))*(0.5+0.5*np.sin(2*np.pi*28*t2)); s/=np.abs(s).max()
    add(s*np.sin(np.pi*t2/0.9),MON+0.3+k*1.6,0.04)
# soft documentary pad
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((WM-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((TOT-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
