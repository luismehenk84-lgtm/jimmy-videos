import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=[l['start'] for l in d['lines']]
S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); rng=np.random.default_rng(17); fx=np.zeros(N,np.float32)
def add(x,t,g=1.0):
    i=int(t*sr)
    if i>=N or i<0: return
    x=x[:N-i]; fx[i:i+len(x)]+=x*g
T=lambda s: np.arange(int(s*sr))/sr
def bp(n,lo,hi): bb,aa=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(bb,aa,n)
def whoosh(dur,lo=300,hi=3000):
    t=T(dur); n=bp(rng.standard_normal(len(t)),lo,hi); return n/np.abs(n).max()*np.sin(np.pi*t/dur)**1.5
def bums(dur=0.9,f0=90,f1=35):
    t=T(dur); ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*6))/sr; b=np.sin(ph)*np.exp(-t*4.5)
    c=bp(rng.standard_normal(len(t)),600,4000)*np.exp(-t*60)*0.6; return b+c
JIM=3.82; LAND=4.45; P150=6.48; P15=9.93; AUSF=13.5; EXH=14.4; EUR20=15.88; MOTO=17.34; MOFA=21.7; SEIL=24.04; WARN=25.16; KENN=27.0
VOLL=29.2; BENZ=31.28; AUSF2=33.96; VERP=35.36; TEMPO=36.78; KAS=38.92; HH=39.8; DK=40.64; NORW=43.68; JUMP=47.3; EINMAL=48.64; HZ=53.06
BACK=55.46; CRASH=55.9; AUSF3=57.36; GENOM=59.68; KALT=61.02; FORMAL=62.46; KEINW=64.6; EUR5=66.38; HANDB=69.96
# Kenn isch (Jimmy asset) in the inserted pause, same loudness as the narration
with wave.open('/home/claude/jimmy-videos/pipeline/assets/jimmy_kenn_isch.wav') as w: k=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
vr=np.sqrt(np.mean(v[int(20*sr):int(26*sr)]**2)); kr=np.sqrt(np.mean(k[np.abs(k)>0.01]**2)) if np.any(np.abs(k)>0.01) else 1
vs=np.sqrt(np.mean(v[int(20*sr):int(26*sr)][np.abs(v[int(20*sr):int(26*sr)])>0.01]**2))
add(k*(vs/kr),KENN+0.02,1.0)
for c,g in [(LAND,0.45),(EXH,0.25),(MOFA+0.8,0.25),(VOLL,0.45),(JUMP,0.45),(CRASH,0.45),(CRASH+0.8,0.3)]: add(bums(),c,g)
add(whoosh(0.9,200,3000),JIM,0.12); add(whoosh(1.2,150,2500),VOLL+0.2,0.12); add(whoosh(0.8,200,3500),MOFA,0.1)
for c in [AUSF2+1.9,KAS-0.1,HH-0.1,DK-0.1]: add(whoosh(0.5,300,4000),c,0.12)
add(whoosh(1.4,150,2000),EINMAL,0.1); add(whoosh(1.0,200,3000),BACK,0.12)
t=T(0.4); add(np.sin(2*np.pi*2000*t)*np.exp(-t*10)+np.sin(2*np.pi*2600*t)*np.exp(-t*12),P150+0.2,0.07)
# hazard-light click (missing) for Warnblinker
for i in range(3): t=T(0.03); add(bp(rng.standard_normal(len(t)),1000,5000)*np.exp(-t*200),WARN+0.2+i*0.45,0.05)
# handbrake ratchet
for i in range(5): t=T(0.03); add(bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*200),HANDB+i*0.05,0.08)
for c in [VOLL,VERP,JUMP,GENOM,FORMAL,EUR5]:
    t=T(0.3); add(np.sin(2*np.pi*70*t)*np.exp(-t*18),c,0.35)
t=T(0.12); pop=np.sin(2*np.pi*(900-5000*t)*t)*np.exp(-t*40)
for c in [0.6,5.24,P150,P15,MOTO,SEIL,WARN,BENZ,TEMPO,KAS,HH,DK,NORW,50.3,HZ+0.3,AUSF3,KALT,KEINW,HANDB,S['quiz']]: add(pop,c,0.2)
t=np.arange(N)/sr; bed=0.5*np.sin(2*np.pi*65.4*t)+0.3*np.sin(2*np.pi*98*t)+0.2*np.sin(2*np.pi*130.8*t); bed*=(0.5+0.5*np.sin(2*np.pi*t*0.8)**8)*0.03
out=v+fx+bed; out=out/np.abs(out).max()*0.89
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',N/sr, 'kgain',vs/kr)
