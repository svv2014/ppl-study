"""Copyright guard for question-bank/: flags any question whose stem, choices or explanation
shares a run of 12+ consecutive words with a source text (NAV CANADA LAKP / weather guide, TC
AIM, CARs, …). Sources are not in the repo: download them as .txt into <sources-dir> using the
sub-folder layout in the glob list below. Hits must be rewritten in our own words.
"""
import sys,re,glob,yaml,json,os
S=sys.argv[1]; REPO=sys.argv[2]; N=12  # usage: check-source-overlap.py <sources-dir> <repo>
srcs=[]
for pat in ['qbank/mt_src/*.txt','qbank/gk_src/*.txt','qbank/al_src/*.txt','dl_aga/*.txt','dl_std421/*.txt','dl_aws/*.txt','dl_aim/*.txt','aim/*.txt','dl_navphr/*.txt','dl_ric/*.txt']:
    srcs+=glob.glob(os.path.join(S,pat))
def toks(t):
    t=t.replace('-\n','')  # hyphenation
    return re.findall(r"[a-z0-9]+",t.lower())
# AIM pdftotext often glued words (no spaces); also index de-spaced char stream
sh={}
glued=[]
for f in srcs:
    tk=toks(open(f,errors='ignore').read())
    name=os.path.basename(os.path.dirname(f))+'/'+os.path.basename(f)
    for i in range(len(tk)-N+1):
        sh.setdefault(' '.join(tk[i:i+N]),name)
    glued.append((name,''.join(re.findall(r"[a-z0-9]",open(f,errors='ignore').read().lower()))))
hits=[]
for f in sorted(glob.glob(os.path.join(REPO,'question-bank/*/*.yaml'))):
    for q in yaml.safe_load(open(f))['questions']:
        found=[]
        for field in ['prompt','explanation']+[f'choice {k}' for k in 'ABCD']:
            text=q['choices'][field[-1]] if field.startswith('choice') else q[field]
            tk=toks(text)
            for i in range(len(tk)-N+1):
                g=' '.join(tk[i:i+N])
                if g in sh: found.append((field,g,sh[g])); break
            else:
                # glued check: 12-word window without spaces, at least 50 chars
                for i in range(len(tk)-N+1):
                    gg=''.join(tk[i:i+N])
                    if len(gg)>=50 and any(gg in c for _,c in glued):
                        src=next(n for n,c in glued if gg in c)
                        found.append((field,' '.join(tk[i:i+N]),src+' (glued)')); break
        if found: hits.append({'id':q['id'],'file':os.path.relpath(f,REPO),'hits':found})
json.dump(hits,open(os.path.join(S,'overlap-hits.json'),'w'),indent=1)
from collections import Counter
print(len(hits),'questions with 12+ word overlap'); print(Counter(h['id'][:3] for h in hits))
print(Counter(x[2].split('/')[0] for h in hits for x in h['hits']))
