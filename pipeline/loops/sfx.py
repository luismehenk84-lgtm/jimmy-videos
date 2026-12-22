import json,sys,numpy as np,wave
d=json.load(open(sys.argv[1])); SR=44100; T=d['total']+0.3; out=np.zeros(int(SR*T))
def add(t,sig,g=1.0):
    i=int(t*SR); n=min(len(sig),len(out)-i)
    if n>0: out[i:i+n]+=sig[:n]*g
def tone(f,dur,dec,harm=(1,)):
    tt=np.arange(int(SR*dur))/SR; s=sum(np.sin(2*np.pi*f*h*tt)/(k+1) for k,h in enumerate(harm)); return s*np.exp(-tt*dec)
scale=[523.25,587.33,659.25,783.99,880.0,1046.5,1174.66,1318.5]
last={}; bi=0
for t,k,n in d['events']:
    if k=='bounce':
        if t-last.get(n,-1)<0.08: continue
        last[n]=t; f=scale[bi%len(scale)]; bi+=1; add(t,tone(f,0.25,18,(1,2,3)),0.18)
    elif k=='clack':
        if t-last.get('c',-1)<0.05: continue
        last['c']=t; add(t,tone(1800,0.04,90)*np.random.uniform(.5,1),0.06)
    elif k=='out':
        tt=np.arange(int(SR*0.45))/SR; f=600*np.exp(-tt*4); add(t,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*5),0.35)
    elif k=='win':
        for j,f in enumerate([523.25,659.25,783.99,1046.5]): add(t+j*0.12,tone(f,1.4 if j==3 else .3,3 if j==3 else 8,(1,2,3,4)),0.3)
out=out/max(1e-9,np.abs(out).max())*0.85
w=wave.open(sys.argv[2],'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
