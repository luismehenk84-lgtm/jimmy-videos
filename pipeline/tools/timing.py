# usage: python3 timing.py EPDIR ['{"lineIdx": "WordPrefix" | seconds}']
# Aligns script.py LINES to elwords.json, writes timing.json (captions span until next line) and voice.wav (UNTOUCHED audio + 1 s).
import json, re, difflib, sys, wave, subprocess, os
d=sys.argv[1]; os.chdir(d); sys.path.insert(0,d)
from script import LINES
over=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
W=json.load(open('elwords.json')); norm=lambda s: re.sub(r'[^a-zäöüß0-9]','',s.lower())
wt=[norm(w[0]) for w in W]; lt=[]; lid=[]
for i,(sc,txt,cap) in enumerate(LINES):
    for tok in (cap or txt).split():
        n=norm(tok)
        if n: lt.append(n); lid.append(i)
span={}
for a,b,n in difflib.SequenceMatcher(None,lt,wt,autojunk=False).get_matching_blocks():
    for k in range(n): i=lid[a+k]; span.setdefault(i,b+k); span[i]=min(span[i],b+k)
starts=[]
for i in range(len(LINES)):
    if str(i) in over:
        v=over[str(i)]; starts.append(next(w[1] for w in W if w[0].startswith(v)) if isinstance(v,str) else v)
    elif i in span: starts.append(W[span[i]][1])
    else: starts.append(None)
for i,s in enumerate(starts):  # fill gaps
    if s is None: starts[i]=(starts[i-1] or 0)+1.0
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','el.wav']).decode())
total=dur+1.0; lines=[]
for i,(sc,txt,cap) in enumerate(LINES):
    st=max(0.05,starts[i]); nxt=starts[i+1] if i+1<len(LINES) else total-0.3
    lines.append(dict(i=i,scene=sc,cap=cap or txt,start=st,dur=nxt-st-0.05))
# --- per-word caption timing from whisper (keeps captions in sync with the voice) ---
toks=[]  # (line, word_index, norm)
for i,l in enumerate(lines):
    for k,w in enumerate(l['cap'].split()): toks.append((i,k,norm(w)))
wt2=[None]*len(toks); ti=[j for j,t in enumerate(toks) if t[2]]
sm=difflib.SequenceMatcher(None,[toks[j][2] for j in ti],wt,autojunk=False)
for a,b,n in sm.get_matching_blocks():
    for k in range(n): wt2[ti[a+k]]=(W[b+k][1],W[b+k][2])
# words whisper split/merged differently: try prefix match inside the gap
for j,t in enumerate(toks):
    if wt2[j] is None and t[2]:
        for w in W:
            if (norm(w[0]).startswith(t[2][:4]) or t[2].startswith(norm(w[0])[:4])) and len(norm(w[0]))>2 and abs(w[1]-lines[t[0]]['start'])<lines[t[0]]['dur']+1:
                if all(x is None or x[0]<=w[1] for x in wt2[:j]) and all(x is None or x[0]>=w[1] for x in wt2[j+1:]): wt2[j]=(w[1],w[2]); break
# interpolate the rest between known neighbours
for j in range(len(toks)):
    if wt2[j] is None:
        p=next((x for x in reversed(wt2[:j]) if x),None); q_i=next((m for m in range(j+1,len(toks)) if wt2[m]),None)
        a=p[1] if p else lines[toks[j][0]]['start']; b=wt2[q_i][0] if q_i is not None else a+0.4
        gap=(q_i if q_i is not None else j+1)-j+ (0)
        miss=[m for m in range(j,(q_i if q_i is not None else len(toks)))]
        for r,m in enumerate(miss):
            s0=a+(b-a)*r/len(miss); wt2[m]=(s0,a+(b-a)*(r+1)/len(miss))
for j,(i,k,_) in enumerate(toks):
    lines[i].setdefault('wt',[]).append([round(wt2[j][0],3),round(wt2[j][1],3)])
json.dump(dict(lines=lines,total=total),open('timing.json','w'),ensure_ascii=False)
with wave.open('el.wav') as w: sr=w.getframerate(); a=w.readframes(w.getnframes())
with wave.open('voice.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a+b'\x00\x00'*sr)
for l in lines: print(l['i'],l['scene'],round(l['start'],2),l['cap'][:60])
print('total',total)
