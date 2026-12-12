import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); Ls=[l['start'] for l in d['lines']]; w=lambda li,wi: d['lines'][li]['wt'][wi][0]
with wave.open('voice.wav') as f: sr=f.getframerate(); v=np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(9); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
def bums(dur=0.8,f0=95,f1=38):
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; return np.sin(ph)*np.exp(-t*5)+bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6
def knock(): t=T(0.15); return bp(rng.standard_normal(len(t)),150,1500)*np.exp(-t*40)*3
def crack(): t=T(0.12); return bp(rng.standard_normal(len(t)),1500,7000)*np.exp(-t*55)*2
def swish(dur=0.35): t=T(dur); n=bp(rng.standard_normal(len(t)),400,3000); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def ding(f=1320): t=T(0.5); return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*8)
KURZ=w(0,7); NASE0=w(0,11); WEG=w(2,4); KOMMT=Ls[3]; PUNCH=w(4,1); NASE=w(4,2); OP=w(4,4); KH=w(4,5); KLAGE=Ls[5]; FRAGE=Ls[6]; SCHR=w(6,9)
JA=w(7,3); SUM=w(7,4); MIT=w(8,4); FREMD=w(8,5); VIERT=w(8,12); ENDE=Ls[9]; TOT=d['total']
# opening hit + siren
add(bums(1.0,110,32),0.0,0.5); add(knock(),0.0,0.55)
ts=T(1.6); sir=np.sin(2*np.pi*np.cumsum(np.where((ts*2.5).astype(int)%2==0,960,770))/sr)*np.minimum(1,(1.6-ts)*3); add(sir,0.05,0.04)
add(swish(),0.75,0.12)  # towel grab
for tp in (NASE0-0.55, PUNCH+0.05): add(bums(0.7,120,45),tp,0.5); add(crack(),tp,0.35); add(knock(),tp,0.5)
for k in range(4): add(ding(1500+k*120),NASE0-0.4+k*0.18,0.05); add(ding(1500+k*120),PUNCH+0.2+k*0.18,0.05)
add(crack(),NASE,0.45)
add(swish(0.5),WEG-0.4,0.12); add(swish(0.5),WEG-0.1,0.1)
for k in range(3): add(knock(),KOMMT+0.2+k*0.42,0.12)  # footsteps
# hospital monitor beeps
t=KH-0.6
while t<KLAGE: add(np.sin(2*np.pi*1000*T(0.09))*np.hanning(int(0.09*sr)),t,0.08); t+=0.75
for c in (JA,): add(bums(),c,0.4); add(knock(),c,0.6)
# cash register for the sum
tt=T(0.6); kc=(np.sin(2*np.pi*2100*tt)+np.sin(2*np.pi*2640*tt))*np.exp(-tt*7); add(bp(rng.standard_normal(int(0.08*sr)),1500,6000)*2,SUM,0.25); add(kc,SUM+0.08,0.12)
for k in range(10): add(bp(rng.standard_normal(int(0.04*sr)),3000,8000)*np.exp(-np.arange(int(0.04*sr))/sr*80),SUM+0.2+k*0.09,0.08)
add(bums(),MIT,0.35); add(knock(),MIT,0.5)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [Ls[1]+0.1,w(1,3)-0.1,WEG,KOMMT+0.1,OP,KH,KLAGE+0.1,FRAGE+0.6,FRAGE+0.9,FRAGE+1.2,SCHR,FREMD,VIERT,ENDE+0.3]: add(pop,c,0.2)
add(swish(),TOT-0.5,0.1)
t=np.arange(N)/sr; bed=(0.5*np.sin(2*np.pi*98*t)+0.3*np.sin(2*np.pi*147*t)+0.2*np.sin(2*np.pi*196*t))*(0.5+0.5*np.sin(2*np.pi*t*1.0)**8)*0.025
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
