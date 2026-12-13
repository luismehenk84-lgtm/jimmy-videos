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
K=Ls[1:7]; TWIST=Ls[7]; STECK=w(7,3); FRAGE=Ls[8]; SCH=w(1,3); GRAD=w(2,6); FILMT=w(3,3); MIO=w(3,4); KAUF=w(4,8); TAUBE=w(5,2); RENN=w(5,6); MUELL=w(6,4); TOT=d['total']
# opening: hit, then rewind zip
add(bums(0.9,110,35),0.0,0.45)
t=T(0.6); add(np.sin(2*np.pi*np.cumsum(2000-1700*t/0.6)/sr)*np.hanning(len(t)),1.6,0.08)
for i,k in enumerate(K): add(wah(311-i*8,1,0.35),k+0.05,0.10); add(knock(),k,0.25)
add(bums(0.5,140,60),K[0]+0.3,0.5); add(knock(),K[0]+0.3,0.7)  # door slam
for k in range(int((K[2]-K[1])/0.07)): add(knock()*0.4,K[1]+0.2+k*0.07,0.08*(k%2+0.5))  # teeth chatter
t=T(0.08); shutter=bp(rng.standard_normal(len(t)),2000,8000)*np.exp(-t*60); add(shutter,FILMT,0.3); add(shutter,FILMT+0.12,0.3)
for k in range(12): add(ping(1500+(k%4)*220),MIO+k*0.13,0.06)
tt=T(0.6); kc=(np.sin(2*np.pi*2100*tt)+np.sin(2*np.pi*2640*tt))*np.exp(-tt*7); add(kc,KAUF+0.1,0.12)
for k in range(41): add(knock()*0.5,KAUF+k*0.025,0.08)
for k in range(10): add(bp(rng.standard_normal(int(0.06*sr)),300,2000)*np.hanning(int(0.06*sr)),TAUBE-0.6+k*0.09,0.18)  # wing flaps
t=T(0.5); coo=np.sin(2*np.pi*np.cumsum(320+60*np.sin(2*np.pi*4*t))/sr)*np.hanning(len(t)); add(bp(coo,200,1200),TAUBE+0.2,0.2)
for k in range(10): add(knock(),RENN+k*0.22,0.15)
t=T(0.7); honk=bp(signal.square(2*np.pi*233*t)+signal.square(2*np.pi*277*t),200,2000)*np.minimum(1,(0.7-t)*10); add(honk,K[5]+0.3,0.1)
add(bums(1.0,120,32),MUELL+0.35,0.55); add(knock(),MUELL+0.35,0.8)
# twist: dun-dun + long sad trombone
add(bums(0.6,80,40),STECK,0.4); add(wah(392,4,0.38),STECK+0.3,0.16)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [FRAGE+0.2,FRAGE+0.3,FRAGE+0.4]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*110*t)+0.3*np.sin(2*np.pi*165*t)+0.2*np.sin(2*np.pi*220*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.022
bed*=np.where((t>STECK)&(t<FRAGE),0,1)
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
