import wave, json, numpy as np
from scipy import signal
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: x=x.reshape(-1,w.getnchannels()).mean(1)
    return w.getframerate(),x
sr,v=rd('voice.wav'); T=json.load(open('timing.json')); N=int(T['total']*sr)+sr; v=np.pad(v,(0,max(0,N-len(v))))[:N]
out=np.zeros(N,np.float32)
W=lambda li,wi: T['lines'][li]['wt'][wi][0]
def add(x,t,g): i=int(t*sr); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
Tm=lambda d: np.arange(int(d*sr))/sr
GW,GC=25.55,27.9
# hold music: "Für Elise" opening (Beethoven, public domain) as a thin phone-speaker tone, from "Warteschleife" until the train stops
def note(f,d):
    t=Tm(d); s=np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*2*f*t)+0.25*np.sin(2*np.pi*3*f*t); return s*np.exp(-t*3.5)*np.minimum(1,t*80)
E5,Ds5,B4,D5,C5,A4,C4,E4,Gs4=659.3,622.3,493.9,587.3,523.3,440.0,261.6,329.6,415.3
mel=[(E5,.25),(Ds5,.25),(E5,.25),(Ds5,.25),(E5,.25),(B4,.25),(D5,.25),(C5,.25),(A4,.6),(C4,.25),(E4,.25),(A4,.25),(B4,.6),(E4,.25),(Gs4,.25),(B4,.25),(C5,.6)]
t0=W(3,1); end=23.9; tt=t0; k=0
while tt<end:
    f,d=mel[k%len(mel)]; g=0.05 if tt<W(3,3) else 0.11  # louder once the orchestra plays live
    y=note(f,d+0.2); b,a=signal.butter(2,[400/(sr/2),3500/(sr/2)],'band'); y=signal.lfilter(b,a,y) if tt<W(3,3) else y
    add(y,tt,g*(1 if tt<end-0.6 else 0.5)); tt+=d; k+=1
# Luis' gesture, untouched
lsr,lu=rd('/home/claude/jimmy-videos/pipeline/wischmann/geste_luis.wav')
if lsr!=sr: lu=signal.resample(lu,int(len(lu)*sr/lsr))
add(lu,GW,0.6)
for k,(off,ps) in enumerate([(0,1.0),(0.03,0.93),(0.06,1.07),(0.02,0.88),(0.08,1.12),(0.05,0.97),(0.1,1.03)]):
    y=signal.resample(lu,int(len(lu)/ps)); add(y,GC+off,0.26)
# train brakes squeal at the station
t=Tm(1.2); sq=np.sin(2*np.pi*(2400+200*np.sin(t*9))*t)*np.minimum(1,t*10)*np.minimum(1,(1.2-t)*3); add(sq,23.75,0.02)
# soft documentary pad, out at "Doch dann", back after the gestures
t=np.arange(N)/sr; pad=np.zeros(N,np.float32)
for f in [130.8,164.8,196.0,261.6]: pad+=np.sin(2*np.pi*f*t)*(0.6+0.4*np.sin(2*np.pi*0.13*t+f))
env=np.clip(np.minimum(t/1.5,1),0,1)*np.clip((W(3,1)-t)/0.6,0,1)+np.clip((t-30.4)/1.0,0,1)*np.clip((T['total']-t)/1.0,0,1)
out+=pad*env*0.012
m=v+out; m=m/np.abs(m).max()*0.9
w=wave.open('mix.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m*32767).astype(np.int16).tobytes()); w.close(); print('ok', N/sr)
