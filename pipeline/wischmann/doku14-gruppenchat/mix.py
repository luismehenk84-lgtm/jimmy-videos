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
GW=T['gw']; GC=GW+2.35; AFTER=GW+5.1
IDEA,SEND,ALL,MOON,MELTW,WM,ASK=W(1,7)-0.1,W(2,0)-0.1,W(2,4)-0.1,W(2,9)-0.1,W(2,14)-0.1,W(3,0)-0.15,W(4,5)-0.1
MELT=W(2,16)
rng=np.random.default_rng(14); t=np.arange(N)/sr
bp=lambda lo,hi,x: signal.lfilter(*signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
# night ambience: soft crickets until the gesture
cr=np.zeros(N,np.float32)
for k in range(int(TOT/0.9)):
    st=k*0.9+0.3*rng.random(); t2=Tm(0.12); cr[int(st*sr):int(st*sr)+len(t2)]+=np.sin(2*np.pi*4300*t2)*(0.5+0.5*np.sign(np.sin(2*np.pi*40*t2)))*np.sin(np.pi*t2/0.12)
out+=cr*0.008*np.clip((WM-t)/0.5,0,1)
def ping(at,g,f=1760):
    t2=Tm(0.18); add((np.sin(2*np.pi*f*t2)+0.5*np.sin(2*np.pi*f*1.5*t2))*np.exp(-t2*22),at,g)
def tap(at,g):
    t2=Tm(0.02); add(bp(2000,7000,rng.standard_normal(len(t2)))*np.exp(-t2*250),at,g)
# idea: little ding
ping(IDEA+0.05,0.12,2093); ping(IDEA+0.15,0.1,2637)
# typing
x=IDEA+0.6
while x<MELT: tap(x,0.05); x+=0.12*(0.35 if x>SEND else 1)+0.03*rng.random()
# message pings accelerating
x=SEND+0.2
while x<MELTW: ping(x,0.05+0.03*rng.random(),1760*(1+0.15*rng.integers(0,3))); x+=max(0.03,0.35*np.exp(-(x-SEND)*0.6))
# whole house buzzing
buzz=np.sin(2*np.pi*150*t)*(0.5+0.5*np.sign(np.sin(2*np.pi*6*t)))*((t>ALL)&(t<WM))*np.clip((t-ALL)/0.3,0,1)
out+=bp(100,400,buzz)*0.06
# moon wakes: slow rising whoosh + low "hm"
t2=Tm(0.8); add(np.sin(2*np.pi*np.cumsum(90+60*t2)/sr)*np.sin(np.pi*t2/0.8),MOON+0.5,0.12)
# melt: sizzle
sz=bp(3000,9000,rng.standard_normal(N))*((t>MELTW)&(t<WM))*np.clip((t-MELTW)/0.4,0,1)*np.clip((WM-t)/0.3,0,1)
out+=sz*0.03
t2=Tm(0.5); add(np.sin(2*np.pi*np.cumsum(60+40*np.exp(-t2*6))/sr)*np.exp(-t2*6),MELT,0.2)
# final question ping
ping(ASK,0.12,1760)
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
