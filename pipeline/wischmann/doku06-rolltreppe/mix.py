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
GW,GC,TA=18.95,21.3,26.6
rng=np.random.default_rng(6)
# escalator hum + mall ambience (out during the gestures)
t=np.arange(N)/sr
hum=np.sin(2*np.pi*55*t)*0.5+np.sin(2*np.pi*110*t)*0.25
b,a=signal.butter(2,[300/(sr/2),2500/(sr/2)],'band'); amb=signal.lfilter(b,a,rng.standard_normal(N)); amb/=np.abs(amb).max()
envA=np.clip(1-np.clip((t-(W(3,0)-0.3))/0.4,0,1)+np.clip((t-24.1)/0.5,0,1),0,1)
aer=((t>=W(2,4)-0.12)&(t<W(3,0)-0.15)).astype(np.float32)
out+=(hum*0.012+amb*0.018)*envA*(1-aer*0.8)
# wind for the aerial
wind=signal.lfilter(*signal.butter(2,400/(sr/2)),rng.standard_normal(N)); wind/=np.abs(wind).max()
out+=wind*aer*0.05
# pop for the suitcases
t2=Tm(0.12); add(np.sin(2*np.pi*(700-2500*t2)*t2)*np.exp(-t2*30),W(1,8),0.12)
# crowd murmur growing (300 Leute)
t2=Tm(W(2,4)-W(2,2)); mur=signal.lfilter(*signal.butter(2,[200/(sr/2),900/(sr/2)],'band'),rng.standard_normal(len(t2))); mur/=np.abs(mur).max()
add(mur*np.minimum(1,t2/1.2)*np.minimum(1,(t2[-1]-t2)/0.3),W(2,2),0.07)
# rising whoosh for 4 km
t2=Tm(1.6); add(np.sin(2*np.pi*(200+600*t2)*t2)*np.sin(np.pi*t2/1.6),W(2,6)-0.2,0.05)
# campfire crackle
t2=Tm(1.6); cr=(rng.random(len(t2))>0.9985).astype(np.float32)*rng.standard_normal(len(t2)); cr=signal.lfilter([1],[1,-0.9],cr)
add(cr*0.6,W(2,10),0.25)
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# pile-up thuds at the top
for k in range(6):
    t2=Tm(0.15); add(np.sin(2*np.pi*(120-300*t2)*t2)*np.exp(-t2*25),TA+0.9+k*0.22,0.22)
# soft documentary pad, out at "Doch dann", back after the gestures
pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((W(3,0)-t)/0.6,0,1)+np.clip((t-24.1)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
