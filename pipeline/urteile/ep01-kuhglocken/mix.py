import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); Ls=[l['start'] for l in d['lines']]; w=lambda li,wi: d['lines'][li]['wt'][wi][0]
with wave.open('voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(5); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def bell(f0=640):
    t=T(1.4); s=sum(a*np.sin(2*np.pi*f0*r*t+p)*np.exp(-t*dk) for r,a,dk,p in [(1,1,3.5,0),(2.32,0.6,5,1),(3.9,0.35,8,2),(5.4,0.2,12,.5)])
    s+=bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*90)*0.8; return s/np.abs(s).max()
def bums(dur=0.8,f0=95,f1=38):
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; return np.sin(ph)*np.exp(-t*5)+bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6
def knock(): t=T(0.15); return bp(rng.standard_normal(len(t)),150,1500)*np.exp(-t*40)*3
VERK=w(0,6); GLO=w(1,5); ANW=w(3,3); XW=w(3,6); XD=w(3,8); XG=w(3,10); VER=w(4,1); ZW=w(4,2); GEST=w(5,5); FLIE=w(5,7)
SCHR=w(6,5); HOER=w(7,5); STILL=w(8,3); EIN=w(9,3); DIE=w(9,4); TOT=d['total']
# cowbells: meadow scenes (day), louder at night; silent at the Hörprobe
B=[bell(f) for f in (560,640,720,800,880)]
def bells(a,b,rate,g):
    t=a
    while t<b: add(B[rng.integers(5)],t,g*(0.6+0.4*rng.random())); t+=rate*(0.5+rng.random())
bells(0.05,VERK,0.55,0.10); bells(VERK+1.1,Ls[2],0.5,0.09); bells(Ls[2],Ls[3],0.32,0.15)
bells(Ls[5],Ls[6],0.6,0.08); bells(Ls[6],Ls[7]-0.3,0.7,0.06); bells(Ls[7],Ls[8],0.8,0.06)
add(B[1],0.0,0.16); add(B[2],GLO,0.18); add(B[3],GLO+0.35,0.14)
add(B[1],TOT-1.2,0.16)  # leads into the opening bell when it loops
for c in [VERK,VER,ZW]: add(bums(),c,0.4); add(knock(),c,0.5)
add(bums(1.0,110,32),0.0,0.55); add(knock(),0.0,0.6)
ts=T(1.6); sir=np.sin(2*np.pi*np.cumsum(np.where((ts*2.5).astype(int)%2==0,960,770))/sr)*np.minimum(1,(1.6-ts)*3)
add(sir,0.05,0.045)
for k in range(1,4): add(knock(),k*1.2,0.18)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [Ls[1]+0.1,GLO-0.2,Ls[3]+0.2,XW,XD,XG,Ls[5]+0.2,GEST,FLIE,Ls[6]+0.6,Ls[6]+0.9,Ls[6]+1.2,SCHR,Ls[7]+0.2,HOER,Ls[8]+0.4,EIN,DIE+1.2]: add(pop,c,0.2)
# flies buzz
tb=T(Ls[6]-FLIE+0.2); bz=signal.sawtooth(2*np.pi*(185+12*np.sin(2*np.pi*7*tb))*tb)*(0.6+0.4*np.sin(2*np.pi*3.1*tb))
add(bp(bz,200,3000)*np.minimum(1,tb*6)*np.minimum(1,(tb[-1]-tb)*6),FLIE-0.1,0.07)
# stink "pfff"
for k in range(3): add(bp(rng.standard_normal(int(0.5*sr)),200,1200)*np.hanning(int(0.5*sr)),GEST-0.2+k*1.6,0.12)
# car door slams at the meadow
for k in range(3): add(knock(),Ls[7]+1.8+k*0.3,0.35)
# Hörprobe: one cricket in the silence
for k in range(4): tt=T(0.05); add(np.sin(2*np.pi*4300*tt)*np.hanning(len(tt)),STILL+0.5+k*0.12,0.05)
# light bed (stops for the silence)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*98*t)+0.3*np.sin(2*np.pi*147*t)+0.2*np.sin(2*np.pi*196*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.025
bed*=np.where((t>Ls[8]-0.2)&(t<Ls[9]),0,1)
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
