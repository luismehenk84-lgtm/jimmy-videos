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
GW,GC,AFTER=22.0,24.35,27.12
B,MAD,LIFT,EXT,SPC,ALIEN,WM,STAIRS=W(1,0)-0.1,W(1,5)-0.2,W(2,0)-0.12,W(2,4)-0.1,W(2,8)-0.15,W(2,10)-0.1,W(3,0)-0.15,W(4,2)-0.12
TB=EXT+0.42
rng=np.random.default_rng(11); t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)

def click(at,g):
    t2=Tm(0.05); add((np.sin(2*np.pi*1500*t2)*0.6+bp(1500,6000,rng.standard_normal(len(t2))))*np.exp(-t2*120),at,g)
    t2=Tm(0.07); add(np.sin(2*np.pi*230*t2)*np.exp(-t2*60),at,g*0.9)
def ding(at,f,g):
    t2=Tm(1.3); add((np.sin(2*np.pi*f*t2)+0.4*np.sin(2*np.pi*f*2.76*t2))*np.exp(-t2*4),at,g)
# button clicks, matching pressK()
for k in range(int(B*2.6)): click((k+0.25)/2.6,0.12)
for i,li in enumerate([1,2,4]):
    for j in range(i+1): click(W(1,li)+0.12+j*0.24,0.2)
x=MAD
while x<LIFT: click(x,0.10+0.03*rng.random()); x+=1/18
x=AFTER
while x<STAIRS: click(x,0.09); x+=0.2
while x<TOT-0.4: click(x,0.05); x+=1/9
# red-hot button hiss
t2=Tm(LIFT-MAD); add(bp(3000,9000,rng.standard_normal(len(t2)))*(t2/t2[-1])**2,MAD,0.05)
# offended lift: ding, two-note grumble, metal rattle, doors
ding(LIFT+0.05,880,0.07)
for i,f0 in enumerate([98,82]):
    t2=Tm(0.4); add(bp(70,900,signal.sawtooth(2*np.pi*f0*t2+1.5*np.sin(2*np.pi*11*t2)))*np.sin(np.pi*t2/0.4),LIFT+0.45+i*0.42,0.16)
for k in range(14): t2=Tm(0.06); add(bp(700,3500,rng.standard_normal(len(t2)))*np.exp(-t2*70),LIFT+0.5+k*0.09,0.07)
t2=Tm(0.15); add(np.sin(2*np.pi*75*t2)*np.exp(-t2*22),LIFT+1.6,0.35)
# roof burst: short deep boom + rising rocket whoosh
t2=Tm(0.9); add(np.sin(2*np.pi*np.cumsum(38+75*np.exp(-t2*7))/sr)*np.exp(-t2*4.5)+bp(300,3500,rng.standard_normal(len(t2)))*np.exp(-t2*18)*0.7,TB,0.42)
for k in range(12): t2=Tm(0.09); add(bp(300,2000,rng.standard_normal(len(t2)))*np.exp(-t2*45),TB+0.2+rng.random()*0.7,0.08)
d=ALIEN-TB; t2=Tm(d); add(bp(150,1400,rng.standard_normal(len(t2)))*np.minimum(t2*6,1)*np.exp(-t2*0.9),TB,0.12)
t2=Tm(1.2); add(np.sin(2*np.pi*np.cumsum(220*2**(t2*1.6))/sr)*np.sin(np.pi*t2/1.2),TB+0.05,0.035)
# arrival in orbit: two-tone chime, little elevator bossa
ding(ALIEN+0.02,1174.7,0.09); ding(ALIEN+0.24,880,0.09)
for j,n in enumerate([0,4,7,11,9,7,4,2]):
    t2=Tm(0.3); f=523.25*2**(n/12); add((np.sin(2*np.pi*f*t2)+0.25*np.sin(4*np.pi*f*t2))*np.exp(-t2*9),ALIEN+0.6+j*0.21,0.035)
for k in range(6): t2=Tm(0.07); add(bp(120,1400,rng.standard_normal(len(t2)))*np.exp(-t2*55),ALIEN+0.1+k*0.33,0.10)
# back home: rubble thump, then footsteps up the stairs
t2=Tm(0.35); add(np.sin(2*np.pi*60*t2)*np.exp(-t2*12),AFTER,0.35)
for k in range(9): t2=Tm(0.08); add(bp(200,1800,rng.standard_normal(len(t2)))*np.exp(-t2*45),AFTER+0.05+rng.random()*0.6,0.08)
for k in range(24): t2=Tm(0.07); add(bp(120,900,rng.standard_normal(len(t2)))*np.exp(-t2*50),STAIRS+k*0.135,0.06)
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
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr, 'voice peak',np.abs(v).max(),'fx peak',np.abs(out).max())
