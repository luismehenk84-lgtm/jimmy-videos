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
GW,GC,AFTER=17.55,19.90,22.85
ZERO,JOIN,AIR,ITA,WM,MEET=W(1,4)-0.15,W(2,0)-0.15,W(2,4)-0.1,W(2,9)-0.1,W(3,0)-0.15,W(4,2)-0.15
rng=np.random.default_rng(11); t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
def step(at,g):
    t2=Tm(0.07); add(bp(120,1400,rng.standard_normal(len(t2)))*np.exp(-t2*55),at,g)
# footsteps: four friends, then more and more
def steps(a,b,n,g):
    for k in range(int((b-a)/0.41)):
        for j in range(n): step(a+k*0.41+rng.random()*0.07*min(n,4)/2,g)
steps(0.2,JOIN,3,0.05); steps(JOIN,AIR,7,0.05); steps(AIR,ITA,14,0.05); steps(ITA,WM-0.1,10,0.035); steps(AFTER,MEET+0.9,3,0.05)
# birds
for k in range(6):
    t2=Tm(0.12); add(np.sin(2*np.pi*(3200+rng.random()*1500+t2*6000)*t2)*np.exp(-t2*25),0.4+k*0.8,0.025)
# shove into the hedge: whoosh, rustle, parcels thump
def shove(at):
    t2=Tm(0.35); add(bp(400,3000,rng.standard_normal(len(t2)))*np.sin(np.pi*t2/0.35),at,0.10)
    t2=Tm(0.8); add(bp(2500,9000,rng.standard_normal(len(t2)))*np.exp(-t2*5)*(0.5+0.5*np.sign(np.sin(2*np.pi*17*t2))),at+0.25,0.13)
    for i in range(3):
        t2=Tm(0.2); add((np.sin(2*np.pi*(85-i*8)*t2)+bp(100,900,rng.standard_normal(len(t2))))*np.exp(-t2*24),at+0.75+i*0.12,0.18)
shove(ZERO+0.35); shove(MEET+0.95)
# joining pops, rising
for i in range(8):
    t2=Tm(0.09); f=420*2**(i*2/12); add(np.sin(2*np.pi*(f+t2*1500)*t2)*np.exp(-t2*35),JOIN+0.12*i+0.2,0.07)
# aerial counter ticks
for k in range(22):
    t2=Tm(0.02); add(np.sin(2*np.pi*(900+k*50)*t2)*np.exp(-t2*200),AIR+k*0.036,0.05)
# Italy: own little mandolin tremolo figure
for j,(n,d) in enumerate([(0,0.3),(4,0.3),(7,0.3),(12,0.9)]):
    st=ITA+0.1+j*0.3; f=392*2**(n/12)
    for k in range(int(d/0.075)):
        t2=Tm(0.16); add((np.sin(2*np.pi*f*t2)+0.5*np.sin(4*np.pi*f*t2)+0.3*np.sin(6*np.pi*f*t2))*np.exp(-t2*28),st+k*0.075,0.035)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# one small bark after the dog's gesture
t2=Tm(0.16); f=520-1200*t2; ph=2*np.pi*np.cumsum(f)/sr; add((signal.sawtooth(ph)*0.5+bp(400,2500,rng.standard_normal(len(t2)))*0.5)*np.sin(np.pi*t2/0.16),GC+2.35,0.09)
# soft documentary pad
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((WM-t)/0.6,0,1)+np.clip((t-AFTER)/1.0,0,1)*np.clip((TOT-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr, 'voice peak',np.abs(v).max(),'fx peak',np.abs(out).max())
