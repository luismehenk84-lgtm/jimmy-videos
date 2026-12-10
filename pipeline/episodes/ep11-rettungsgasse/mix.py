import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(11); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); n=signal.lfilter(bb,aa,n); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
add(whoosh(2.5),0.2,0.12)
# winch ratchet clicks
for k in range(14): t=T(0.03); add(rng.standard_normal(len(t))*np.exp(-t*200),34.3+k*0.09,0.18)
# heavy drag rumble on Lkw / Leitplanke / Wald
for c in [40.7,43.62,46.0]:
    t=T(1.6); n=rng.standard_normal(len(t)); bb,aa=signal.butter(2,[40/(sr/2),300/(sr/2)],'band'); r=signal.lfilter(bb,aa,n); r=r/np.abs(r).max()*np.sin(np.pi*t/1.6); add(r,c,0.22)
# France: soft accordion-ish chord
t=T(1.6); ch=sum(signal.sawtooth(2*np.pi*f*t)*0.33 for f in [261.6,329.6,392.0]); ch*=np.minimum(1,t*8)*np.exp(-t*1.2)*(1+0.15*np.sin(2*np.pi*6*t)); bb,aa=signal.butter(2,[300/(sr/2),2500/(sr/2)],'band'); ch=signal.lfilter(bb,aa,ch); add(ch/np.abs(ch).max(),49.4,0.08)
# moon steps aside
add(whoosh(1.8,150,1500),50.9,0.16)
# Glühwein ding + cash ding
for c,g in [(61.5,0.07),(77.7,0.08)]:
    t=T(0.8); add((np.sin(2*np.pi*1760*t)+0.5*np.sin(2*np.pi*2637*t))*np.exp(-t*5),c,g)
# soft two-tone siren as the RTW arrives (and in the hook)
for a,b in [(0.6,4.2),(64.4,67.0)]:
    t=T(b-a); f=np.where((t%1.0)<0.5,660,880); s=np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/(b-a))**0.5; bb,aa=signal.butter(2,[400/(sr/2),2000/(sr/2)],'band'); s=signal.lfilter(bb,aa,s); add(s/np.abs(s).max(),a,0.05)
# thumb "zack"
t=T(0.15); add(rng.standard_normal(len(t))*np.exp(-t*40),69.6,0.2)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [L[1],S['stau'],L[3],S['legal'],S['winch'],34.04,37.22,S['pull'],S['land'],S['space'],53.02,S['saturn'],59.9,S['rtw'],67.1,S['fine'],75.68,S['end'],83.7,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr)
