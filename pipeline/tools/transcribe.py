# usage: python3 transcribe.py EPDIR  -> EPDIR/elwords.json (word timestamps)
import numpy as np, json, sys
from faster_whisper import WhisperModel
d=sys.argv[1]; m=WhisperModel('small',device='cpu',compute_type='int8')
a=np.fromfile(f'{d}/el16.wav',dtype='<i2',offset=44).astype('float32')/32768
segs,_=m.transcribe(a,language='de',word_timestamps=True)
W=[(w.word.strip(),round(w.start,2),round(w.end,2)) for s in segs for w in s.words]
json.dump(W,open(f'{d}/elwords.json','w'),ensure_ascii=False); print(' '.join(w[0] for w in W))
