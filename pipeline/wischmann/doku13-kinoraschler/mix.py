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
GW,GC,AFTER=17.3,19.65,22.4
FILM,BAG,RUS,STOP,OUT,WM,BON=W(1,0)-0.1,W(1,3)-0.1,W(2,0)-0.1,W(2,5)-0.1,W(2,9)-0.1,W(3,0)-0.15,W(4,2)-0.1
TBL=W(2,3)+0.05
rng=np.random.default_rng(13); t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
def crinkle(at,g,d=0.04):
    t2=Tm(d); add(bp(2500,9000,rng.standard_normal(len(t2)))*np.exp(-t2*90),at,g)
# projector whir (whole film, quiet)
wh=bp(80,600,rng.standard_normal(N))*(0.6+0.4*np.sin(2*np.pi*24*t)); out+=wh*0.012
# film music: romantic strings until STOP, then tape-stop
mel=[0,4,7,12,11,7,9,4]; fm=np.zeros(N,np.float32)
for j in range(int((STOP-FILM)/0.55)+1):
    f=261.6*2**(mel[j%8]/12); st=FILM+j*0.55; t2=Tm(0.9); fm[int(st*sr):int(st*sr)+len(t2)]+=(np.sin(2*np.pi*f*t2)+0.3*np.sin(4*np.pi*f*t2))*np.sin(np.pi*t2/0.9)
for f in [130.8,196.0]: fm+=0.5*np.sin(2*np.pi*f*t)
fm*=np.clip((t-FILM)/0.5,0,1)*(t<STOP)
out+=fm*0.03
t2=Tm(0.7); f=261.6*np.exp(-t2*4); add(np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t2*3),STOP,0.08)
# opening the bag slowly: sparse crinkles getting denser
x=BAG+0.2
while x<RUS: crinkle(x,0.06+0.08*(x-BAG)/(RUS-BAG)); x+=0.25-0.15*(x-BAG)/(RUS-BAG)+0.05*rng.random()
# full rustle up to blast and beyond
x=RUS
while x<STOP: g=0.15 if x<TBL else 0.28*np.exp(-(x-TBL)*0.4)+0.1; crinkle(x,g,0.06); x+=0.035+0.03*rng.random()
# blast: short deep boom + popcorn pops
t2=Tm(0.9); add(np.sin(2*np.pi*np.cumsum(40+80*np.exp(-t2*7))/sr)*np.exp(-t2*4.5)+bp(300,3500,rng.standard_normal(len(t2)))*np.exp(-t2*18)*0.6,TBL,0.42)
for k in range(30): t2=Tm(0.03); add(bp(1500,6000,rng.standard_normal(len(t2)))*np.exp(-t2*150),TBL+0.05+rng.random()*1.6,0.1)
# actor steps out: footsteps, jump thump, footsteps
for k in range(3): t2=Tm(0.08); add(bp(120,900,rng.standard_normal(len(t2)))*np.exp(-t2*50),OUT+0.1+k*0.22,0.1)
t2=Tm(0.25); add(np.sin(2*np.pi*70*t2)*np.exp(-t2*16),OUT+1.15,0.3)
for k in range(8): t2=Tm(0.08); add(bp(120,900,rng.standard_normal(len(t2)))*np.exp(-t2*50),OUT+1.3+k*0.19,0.09)
# bonbon unwrapping
x=BON
while x<TOT-0.3: crinkle(x,0.05+0.07*min(1,(x-BON)/1.2)); x+=0.07+0.06*rng.random()
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# soft documentary pad
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((WM-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((TOT-t)/1.0,0,1)
out+=pad*env*0.010
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr, 'voice peak',np.abs(v).max(),'fx peak',np.abs(out).max())
