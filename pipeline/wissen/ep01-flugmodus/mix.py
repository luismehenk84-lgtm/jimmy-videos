import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); N=int(T['total']*sr)+sr//2; v=np.pad(v,(0,max(0,N-len(v))))[:N]
L=[l['start'] for l in T['lines']]; W=lambda a,b:T['lines'][a]['wt'][b][0]
out=np.zeros(N,np.float32); t=np.arange(N)/sr
def add(x,t0,g): i=int(t0*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
def bp(n,lo,hi): b,a=signal.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return signal.lfilter(b,a,n)
# calm documentary pad (no noise)
pad=np.zeros(N,np.float32)
for f in [110,164.8,220,277.2]: pad+=np.sin(2*np.pi*f*t)*(0.5+0.5*np.sin(2*np.pi*0.07*t+f))
out+=pad*0.010*np.minimum(1,t/1.0)*np.clip((T['total']+0.3-t)/1.0,0,1)
# soft whoosh at scene changes
rng=np.random.default_rng(2)
for c in [L[3],L[4],L[6],L[9],L[10],L[11]]:
    d=0.5; tt=np.arange(int(d*sr))/sr; n=bp(rng.standard_normal(len(tt)),400,2500)*np.sin(np.pi*tt/d)**2; add(n,c-0.25,0.05)
# toggle clicks
for c in [W(0,8),L[11]+0.2]:
    tt=np.arange(int(0.04*sr))/sr; add(np.sin(2*np.pi*1800*tt)*np.exp(-tt*120),c,0.25)
# GSM-style "dit-dit" buzz in the headset (217 Hz frame bursts)
b0=W(6,8)-0.15; b1=L[9]-0.1; tt=np.arange(int((b1-b0)*sr))/sr
burst=signal.square(2*np.pi*217*tt,duty=0.12)*(signal.square(2*np.pi*2.2*tt,duty=0.55)>0)
add(bp(burst,150,3000).astype(np.float32),b0,0.06)
# many phones: stacked buzz
c0=L[10]+0.3; tt=np.arange(int((L[11]-c0)*sr))/sr; add(bp(signal.square(2*np.pi*217*tt,duty=0.12),150,3000)*np.minimum(1,tt/0.6),c0,0.05)
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok')
