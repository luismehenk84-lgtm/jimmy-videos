import json,sys,numpy as np,wave
d=json.load(open(sys.argv[1])); SR=44100; out=np.zeros(int(SR*(d['total']+0.3)))
def add(t,sig,g):
    i=int(t*SR); n=min(len(sig),len(out)-i)
    if n>0: out[i:i+n]+=sig[:n]*g
tt=lambda dur: np.arange(int(SR*dur))/SR
penta=[0,2,4,7,9]
for t,k,b in d['events']:
    if k=='bounce':
        semi=penta[b%5]+12*(b//5%3); f=261.63*2**(semi/12); x=tt(.35)
        add(t,(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x)+.2*np.sin(6*np.pi*f*x))*np.exp(-x*12),.22)
    elif k=='boom':
        x=tt(1.6); n=np.random.randn(len(x)); n=np.convolve(n,np.ones(40)/40,'same')
        add(t,n*np.exp(-x*3)*3+np.sin(2*np.pi*55*x*np.exp(-x))*np.exp(-x*2.5),.6)
        for j,f in enumerate([523.25,659.25,783.99,1046.5]):
            x=tt(1.2 if j==3 else .3); add(t+.4+j*.12,(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*np.exp(-x*(3 if j==3 else 8)),.25)
out=out/np.abs(out).max()*.85
w=wave.open(sys.argv[2],'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
