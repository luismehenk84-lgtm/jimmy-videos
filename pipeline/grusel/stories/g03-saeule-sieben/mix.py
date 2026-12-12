import json, wave, numpy as np
d=json.load(open('timing.json')); L=d['lines']; WT=lambda i,k: L[i]['wt'][k][0]; S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); fx=np.zeros(N,np.float32); T=lambda s: np.arange(int(s*sr))/sr; t=np.arange(N)/sr
def add(x,t0,g=1.0):
    i=int(t0*sr)
    if 0<=i<N: x=x[:N-i]; fx[i:i+len(x)]+=x*g
win=lambda a,b,f=1.0: np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
SIL0, SIL1 = WT(7,10)-0.9, WT(7,12)-0.02           # silence before the twist
# tonal drone, slowly swelling over the whole story; cut to silence before the twist
swell=0.55+0.45*np.clip(t/S['door'],0,1)
drone=(np.sin(2*np.pi*55*t)+0.7*np.sin(2*np.pi*55.5*t)+0.4*np.sin(2*np.pi*82.4*t))*(0.7+0.3*np.sin(2*np.pi*0.06*t))*swell
dis=np.sin(2*np.pi*77.8*t)*win(S['back'],d['total']+5,3)
neon=(np.sin(2*np.pi*100*t)+0.3*np.sin(2*np.pi*200*t))*win(0,S['out']+0.5,0.3)*0.25   # canopy hum, stops at 3:16
gate=1-win(SIL0,SIL1,0.08)
amb=((drone*0.035+dis*0.028+neon*0.02)*gate).astype(np.float32)
def thump(t0,g=0.6,f=45): tt=T(0.7); add(np.sin(2*np.pi*(f-15*tt)*tt)*np.exp(-tt*5),t0,g)
def click(t0,g=0.25,f=900): tt=T(0.06); add(np.sin(2*np.pi*f*tt)*np.exp(-tt*90),t0,g)
def engine(t0,dur,g=0.12):   # tonal low engine purr (no noise)
    tt=T(dur); env=np.minimum(1,tt/0.8)*np.minimum(1,(dur-tt)/0.8)
    add((np.sin(2*np.pi*38*tt)+0.5*np.sin(2*np.pi*76*tt+np.sin(2*np.pi*9*tt)))*env,t0,g)
thump(WT(0,9)-0.05,0.35)                      # Kombi
engine(S['car']-0.6,2.6); engine(WT(2,10),2.6)  # arrives / leaves
thump(WT(2,13)-0.05,0.35)                     # Ohne Licht
tt=T(2.5); add(sum(np.sin(2*np.pi*f*tt) for f in (233.1,246.9))*np.minimum(1,tt/0.3)*np.exp(-tt*1.3),WT(3,11)-0.1,0.05)   # waving sting
thump(WT(4,9)-0.05,0.4)                       # Vorne
hb=S['out']+0.5
while hb<S['door']+5:
    for o in (0,0.22): tt=T(0.15); add(np.sin(2*np.pi*(60-20*tt)*tt)*np.exp(-tt*25),hb+o,0.45)
    hb+=0.75
click(WT(6,3)+0.1,0.35,700); thump(WT(6,3)+0.15,0.25,70)   # door unlatches
tt=T(3.0); add(sum(np.sin(2*np.pi*f*tt) for f in (220,233.1))*np.minimum(1,tt/0.4)*np.exp(-tt*1.0),WT(6,9)-0.1,0.05)  # "Wir warten"
# twist: hard deep accent + dissonant chord
thump(WT(7,12)-0.03,0.9,40)
tt=T(3.4); cl=sum(np.sin(2*np.pi*f*tt*(1+0.02*tt)) for f in (110,116.5,155.6,164.8))*np.minimum(1,tt/0.05)*np.exp(-np.maximum(0,tt-2.2)*3); add(cl,WT(7,12)-0.03,0.06)
out=v+fx+amb; out=out/np.abs(out).max()*0.9
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
