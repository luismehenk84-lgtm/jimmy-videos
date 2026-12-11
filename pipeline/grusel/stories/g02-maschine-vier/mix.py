import json, wave, numpy as np
d=json.load(open('timing.json')); L=d['lines']; WT=lambda i,k: L[i]['wt'][k][0]; S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); fx=np.zeros(N,np.float32); T=lambda s: np.arange(int(s*sr))/sr; t=np.arange(N)/sr
def add(x,t0,g=1.0):
    i=int(t0*sr)
    if 0<=i<N: x=x[:N-i]; fx[i:i+len(x)]+=x*g
win=lambda a,b,f=1.0: np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
# tonal drone, slowly swelling; dissonant layer from the jacket reveal on
drone=(np.sin(2*np.pi*55*t)+0.7*np.sin(2*np.pi*55.6*t)+0.4*np.sin(2*np.pi*82.4*t))*(0.6+0.4*np.sin(2*np.pi*0.07*t))
dis=np.sin(2*np.pi*77.8*t)*win(WT(5,8),d['total']+5,3)
# washing machine hum (tonal, no noise) while machines run
hum=(np.sin(2*np.pi*98*t)+0.5*np.sin(2*np.pi*147*t))*(0.7+0.3*np.sin(2*np.pi*1.6*t))*win(S['night'],WT(4,6),0.5)*0.5
amb=(drone*0.035+dis*0.03+hum*0.02).astype(np.float32)
def thump(t0,g=0.6,f=45): tt=T(0.6); add(np.sin(2*np.pi*(f-15*tt)*tt)*np.exp(-tt*6),t0,g)
def beep(t0,g=0.12,f=1760): tt=T(0.22); add(np.sin(2*np.pi*f*tt)*np.minimum(1,tt*200)*np.exp(-tt*4),t0,g)
def click(t0,g=0.25): tt=T(0.06); add(np.sin(2*np.pi*900*tt)*np.exp(-tt*90),t0,g)
thump(WT(1,21)-0.05)                          # NEIN
click(WT(3,7)+0.1); thump(WT(3,7)+0.15,0.3,70) # door shut
beep(WT(3,9),0.08,1320)                        # start
for k in range(int((WT(4,6)-S['run'])*2)): click(S['run']+k*0.5,0.08)   # clock racing
for o in (0,0.5,1.0): beep(WT(4,8)-0.05+o)     # three beeps
click(WT(5,0)+0.3,0.3)                         # door unlatches
tt=T(3.0); add(sum(np.sin(2*np.pi*f*tt) for f in (233.1,246.9))*np.minimum(1,tt/0.3)*np.exp(-tt*1.2),WT(5,8)-0.1,0.05)  # reveal sting
hb=WT(6,0)
while hb<WT(6,14)+0.5:
    for o in (0,0.22): tt=T(0.15); add(np.sin(2*np.pi*(60-20*tt)*tt)*np.exp(-tt*25),hb+o,0.5)
    hb+=0.8
thump(WT(7,6)-0.1,0.4)                         # jeans gone
tt=T(3.2); cl=sum(np.sin(2*np.pi*f*tt*(1+0.03*tt)) for f in (220,233.1,311.1,329.6))*np.minimum(1,tt/1.5)*np.exp(-np.maximum(0,tt-2.2)*3); add(cl,WT(9,6)-0.4,0.05)
beep(WT(9,6)+0.2,0.06,880)
out=v+fx+amb; out=out/np.abs(out).max()*0.9
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
