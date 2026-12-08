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
json.dump(dict(lines=lines,total=total),open('timing.json','w'),ensure_ascii=False)
with wave.open('el.wav') as w: sr=w.getframerate(); a=w.readframes(w.getnframes())
with wave.open('voice.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a+b'\x00\x00'*sr)
for l in lines: print(l['i'],l['scene'],round(l['start'],2),l['cap'][:60])
print('total',total)
