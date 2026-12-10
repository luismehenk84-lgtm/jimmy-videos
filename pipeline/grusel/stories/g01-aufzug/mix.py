import json, wave, numpy as np
from scipy import signal
d=json.load(open('timing.json')); L=d['lines']; WT=lambda i,k: L[i]['wt'][k][0]; S={}
for l in d['lines']: S.setdefault(l['scene'],l['start'])
with wave.open('voice.wav') as w: sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
N=len(v); fx=np.zeros(N,np.float32); T=lambda s: np.arange(int(s*sr))/sr; t=np.arange(N)/sr
def add(x,t0,g=1.0):
    i=int(t0*sr)
    if 0<=i<N: x=x[:N-i]; fx[i:i+len(x)]+=x*g
# tonal drone (no noise): low detuned sines, slowly swelling, dissonant layer during -7
drone=(np.sin(2*np.pi*55*t)+0.7*np.sin(2*np.pi*55.6*t)+0.4*np.sin(2*np.pi*82.4*t))*(0.6+0.4*np.sin(2*np.pi*0.07*t))
dis=np.sin(2*np.pi*77.8*t)*np.clip((t-WT(5,3))/3,0,1)*np.clip((WT(7,6)+2-t)/2,0,1)
amb=(drone*0.035+dis*0.03).astype(np.float32)
# elevator ding at press, chime at doors opening (detuned, wrong)
def ding(f): tt=T(1.6); return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*2.01*tt))*np.exp(-tt*2.2)
add(ding(880),S['press']+0.6,0.10); add(ding(830),WT(5,3)-0.2,0.14); add(ding(880),WT(7,14),0.10)
# floor ticks going down
for k in [WT(4,0),WT(4,2),WT(4,4)]: tt=T(0.08); add(np.sin(2*np.pi*1200*tt)*np.exp(-tt*60),k-0.1,0.1)
# heartbeat during names/back
hb=WT(6,0)
while hb<WT(7,14):
    for o in (0,0.22): tt=T(0.15); add(np.sin(2*np.pi*(60-20*tt)*tt)*np.exp(-tt*25),hb+o,0.5)
    hb+=0.75
# all lights off: low thump
tt=T(0.6); add(np.sin(2*np.pi*(45-15*tt)*tt)*np.exp(-tt*6),WT(1,21),0.6)
# final sting: rising dissonant cluster on last line
tt=T(3.2); cl=sum(np.sin(2*np.pi*f*tt*(1+0.03*tt)) for f in (220,233.1,311.1,329.6))*np.minimum(1,tt/1.5)*np.exp(-np.maximum(0,tt-2.2)*3); add(cl,WT(9,9)-0.3,0.05)
out=v+fx+amb; out=out/np.abs(out).max()*0.9
with wave.open('mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')
