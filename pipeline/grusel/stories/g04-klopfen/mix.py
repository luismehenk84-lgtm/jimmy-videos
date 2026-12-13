import json, wave, numpy as np
d=json.load(open('timing.json')); L=d['lines']; WT=lambda i,k: L[i]['wt'][k][0]; S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); fx=np.zeros(N,np.float32); T=lambda s: np.arange(int(s*sr))/sr; t=np.arange(N)/sr
def add(x,t0,g=1.0):
    i=int(t0*sr)
    if 0<=i<N: x=x[:N-i]; fx[i:i+len(x)]+=x*g
win=lambda a,b,f=1.0: np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
KLOPFT,DREI0,DREI1,VIER,DANN=WT(0,4),WT(0,10),WT(1,3),WT(3,3),WT(3,4)
UND,KL2,WIEDER=WT(7,12),WT(7,14),WT(7,15); LOOP=WIEDER+0.75
SIL0,SIL1=WT(7,11)+0.45,UND-0.02            # silence before the twist
swell=0.5+0.5*np.clip(t/UND,0,1)
drone=(np.sin(2*np.pi*55*t)+0.7*np.sin(2*np.pi*55.4*t)+0.4*np.sin(2*np.pi*82.4*t))*(0.7+0.3*np.sin(2*np.pi*0.07*t))*swell
dis=np.sin(2*np.pi*77.8*t)*win(S['four'],d['total']+5,3)
gate=1-win(SIL0,SIL1,0.08)
amb=((drone*0.035+dis*0.026)*gate).astype(np.float32)
def knock(t0,g=0.5):   # dry knuckle on concrete
    tt=T(0.12); add((np.sin(2*np.pi*170*tt)+0.6*np.sin(2*np.pi*310*tt)+0.3*np.sin(2*np.pi*620*tt))*np.exp(-tt*55),t0,g)
def thump(t0,g=0.6,f=45): tt=T(0.7); add(np.sin(2*np.pi*(f-15*tt)*tt)*np.exp(-tt*5),t0,g)
for k in (0,.3,.6):
    knock(KLOPFT+k,0.45); knock(DREI0+k,0.5); knock(DREI1+k,0.55); knock(KL2+k,0.6)
for k in (0,.3,.6,.9): knock(VIER+k,0.55)
x=DANN
while x<S['call']-0.15: knock(x,0.5+0.1*np.sin(x*7)); x+=0.2
knock(LOOP+KLOPFT,0.45)
# German ring-back tone (425 Hz) once before the pickup
tt=T(1.0); add(np.sin(2*np.pi*425*tt)*np.minimum(1,tt/0.02)*np.minimum(1,(1-tt)/0.02),S['call']+0.2,0.035)
# heartbeat while the hand is on the wall
hb=S['wall']+0.3
while hb<SIL0:
    for o in (0,0.22): tt=T(0.15); add(np.sin(2*np.pi*(60-20*tt)*tt)*np.exp(-tt*25),hb+o,0.4)
    hb+=0.8
thump(WT(7,9)-0.03,0.45)                       # Aussenwand
# twist: hard deep accent + dissonant chord
thump(UND-0.02,0.9,40)
tt=T(3.0); cl=sum(np.sin(2*np.pi*f*tt*(1+0.02*tt)) for f in (110,116.5,155.6,164.8))*np.minimum(1,tt/0.05)*np.exp(-np.maximum(0,tt-1.6)*3); add(cl,UND-0.02,0.06)
out=v+fx+amb; out=out/np.abs(out).max()*0.9
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
