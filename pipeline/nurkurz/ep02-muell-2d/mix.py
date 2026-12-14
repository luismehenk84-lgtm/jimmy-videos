import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); Ls=[l['start'] for l in d['lines']]; w=lambda li,wi: d['lines'][li]['wt'][wi][0]
with wave.open('voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(3); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def bums(dur=0.8,f0=95,f1=38):
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; return np.sin(ph)*np.exp(-t*5)+bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6
def knock(): t=T(0.15); return bp(rng.standard_normal(len(t)),150,1500)*np.exp(-t*40)*3
def wah(f0=330,n=1,dur=0.42):  # sad trombone note(s)
    out=[]
    for k in range(n):
        f=f0*(2**(-k/12)); t=T(dur if k<n-1 else dur*2.2); vib=1+0.012*np.sin(2*np.pi*5.5*t)*(k==n-1)
        s=signal.sawtooth(2*np.pi*np.cumsum(f*vib*(1-0.06*(k==n-1)*t))/sr); s=bp(s,200,2500)*np.minimum(1,t*20)*np.minimum(1,(t[-1]-t)*8); out.append(s)
    return np.concatenate(out)
def ping(f=1760): t=T(0.25); return np.sin(2*np.pi*f*t)*np.exp(-t*14)+0.5*np.sin(2*np.pi*f*1.5*t)*np.exp(-t*18)
K=Ls[1:7]; TWIST=Ls[7]; FRAGE=Ls[8]; TOT=d['total']
REISST=w(1,3); N9=w(2,4); SOCK=w(2,7); SPRING=w(3,6); STECKT=w(3,8); FALSCH=w(4,4); N85=w(4,6); WASCH=w(5,2); FAM=w(5,9); N11=w(5,10); ROLLT=w(6,3); BERGAB=w(6,5); N48=w(6,6); LEER=w(7,11)
STECK=LEER
add(bums(0.9,110,35),0.0,0.45)
t=T(0.6); add(np.sin(2*np.pi*np.cumsum(2000-1700*t/0.6)/sr)*np.hanning(len(t)),1.6,0.08)
for i,k in enumerate(K): add(wah(311-i*8,1,0.35),k+0.05,0.10); add(knock(),k,0.25)
t=T(0.35); rip=bp(rng.standard_normal(len(t)),1500,7000)*np.exp(-t*8)*np.minimum(1,t*60); add(rip,REISST,0.35)
for k in range(8): add(knock()*0.6,REISST+0.35+k*0.07,0.2)
t=T(0.4); squish=bp(rng.standard_normal(len(t)),200,900)*np.exp(-t*9); add(squish,SOCK,0.5); add(squish,SOCK+0.25,0.4)
t=T(0.5); boing=np.sin(2*np.pi*np.cumsum(200+400*t)/sr)*np.exp(-t*5); add(boing,SPRING,0.25)
add(bums(0.7,90,40),STECKT+0.3,0.55); add(knock(),STECKT+0.3,0.7)
t=T(0.25); whistle=np.sin(2*np.pi*np.cumsum(2200+300*np.sin(2*np.pi*30*t))/sr)*np.minimum(1,(0.25-t)*20)*np.minimum(1,t*40); add(whistle,FALSCH-0.3,0.15)
t=T(0.12); slap=bp(rng.standard_normal(len(t)),800,5000)*np.exp(-t*50); add(slap,N85+0.15,0.8)
tt=T(0.6); kc=(np.sin(2*np.pi*2100*tt)+np.sin(2*np.pi*2640*tt))*np.exp(-tt*7); add(kc,N85+0.4,0.1)
t=T(0.15); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
add(pop,WASCH,0.3)
for k in range(10): add(pop,FAM-0.2+k*(N11-FAM+0.4)/10,0.18)
t=T(0.3); squeak=np.sin(2*np.pi*np.cumsum(1800+600*np.sin(2*np.pi*12*t))/sr)*np.hanning(len(t)); add(squeak,WASCH+0.3,0.08)
t=T(2.4); rumble=bp(rng.standard_normal(len(t)),60,400)*np.minimum(1,t*2)*np.minimum(1,(2.4-t)*3); add(rumble,ROLLT,0.25)
t=T(1.2); wh=bp(rng.standard_normal(len(t)),400,3000)*np.hanning(len(t)); add(wh,BERGAB-0.1,0.3)
t=T(0.7); honk=bp(signal.square(2*np.pi*233*t)+signal.square(2*np.pi*277*t),200,2000)*np.minimum(1,(0.7-t)*10); add(honk,N48+0.4,0.08)
add(bums(0.6,80,40),LEER,0.4); add(wah(392,4,0.38),LEER+0.3,0.16)
for c in [FRAGE+0.2,FRAGE+0.3,FRAGE+0.4]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*110*t)+0.3*np.sin(2*np.pi*165*t)+0.2*np.sin(2*np.pi*220*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.022
bed*=np.where((t>STECK)&(t<FRAGE),0,1)
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
