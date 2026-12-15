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
BADE=w(1,4); HUEFTE=w(1,8); N40=w(1,9); DACKEL=w(2,2); BEISST=w(2,3); N5=w(3,3); STECKEN=w(4,4); MITD=w(4,6); N2=w(4,7)
N17=w(5,7); N62=w(6,4); KNACKT=w(6,8); FUSS=w(7,11); KATZ=w(7,14)
STECK=FUSS
add(bums(0.9,110,35),0.0,0.45)
t=T(0.6); add(np.sin(2*np.pi*np.cumsum(2000-1700*t/0.6)/sr)*np.hanning(len(t)),1.6,0.08)
for i,k in enumerate(K): add(wah(311-i*8,1,0.35),k+0.05,0.10); add(knock(),k,0.25)
for j in range(3): add(knock(),K[0]-0.6+j*0.17,0.6)
t=T(0.6); creak=np.sin(2*np.pi*np.cumsum(180+60*np.sin(2*np.pi*7*t))/sr)*np.hanning(len(t)); add(bp(creak,150,1200),BADE-0.3,0.2)
tt=HUEFTE
while tt<K[1]-0.2: add(knock()*0.5,tt,0.25); tt+=0.5
def bark(): t=T(0.16); return bp(signal.square(2*np.pi*np.cumsum(520-900*t)/sr),300,3000)*np.exp(-t*12)
for j in range(4): add(bark(),DACKEL-0.1+j*0.22,0.25)
t=T(0.35); rip=bp(rng.standard_normal(len(t)),1500,7000)*np.exp(-t*8)*np.minimum(1,t*60); add(rip,BEISST+0.05,0.35); add(knock(),BEISST,0.8)
for j in range(3): add(bark(),BEISST+0.9+j*0.5,0.15)
add(ping(1320),N5,0.25); add(ping(1760),N5+0.12,0.25)
add(bums(0.8,90,35),STECKEN,0.6); add(knock(),STECKEN,0.8)
mel=[523,659,784,659,587,523,587,659,523,440,523,587]
for j in range(int((K[4]-MITD)/0.3)):
    f=mel[j%len(mel)]; t=T(0.28); add((np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*6),MITD-0.3+j*0.3,0.07)
add(ping(1046),N2+0.5,0.3)
t=T(0.09); scr=bp(rng.standard_normal(len(t)),2000,6000)*np.hanning(len(t))
for j in range(17): add(scr,N17+j/7,0.25)
t=T(0.06); crack=bp(rng.standard_normal(len(t)),1500,8000)*np.exp(-t*60)
for j in range(3): add(crack,KNACKT+j*0.07,1.0)
add(bums(0.9,100,35),KNACKT+0.1,0.6)
add(bums(0.6,80,40),FUSS,0.4); add(wah(392,4,0.38),FUSS+0.3,0.16)
t=T(1.0); sand=bp(rng.standard_normal(len(t)),2500,9000)*np.hanning(len(t)); add(sand,KATZ-0.2,0.2)
t=T(0.15); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [FRAGE+0.2,FRAGE+0.3,FRAGE+0.4]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*110*t)+0.3*np.sin(2*np.pi*165*t)+0.2*np.sin(2*np.pi*220*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.022
bed*=np.where((t>STECK)&(t<FRAGE),0,1)
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
