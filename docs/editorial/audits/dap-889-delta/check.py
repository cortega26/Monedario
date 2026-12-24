from fractions import Fraction as F
import json,sys,re
from pathlib import Path
def clp(x):return '$'+format(int(x+F(1,2)),',').replace(',','.')
prev=None
bad=[]
for j,line in enumerate(open(sys.argv[1]),1):
 x=json.loads(line);a,d,r=[F(str(x[k])) for k in ('amount','days','rate')]
 valid=a.denominator==d.denominator==(r*100).denominator==1 and 0<a<2**53 and 1<=d<=1095 and F(1,100)<=r<=50
 assert bool(x['summary'])==valid
 if not valid:
  assert x.get('error') or x['output']
  print(j,'rechazo');continue
 i=a*d*r/36500;t=i+a
 lines=x['output'].splitlines()
 actual=[lines[lines.index('Interés pagado al vencimiento')+1],lines[2]]
 want=[clp(i),clp(t)]
 if prev is not None:
  delta=next(z for z in lines if 'vs. cálculo anterior' in z)
  actual.append(delta.split(' vs.')[0])
  want.append(('▲ +' if t>prev else '▼ −')+clp(abs(t-prev)) if t!=prev else 'Sin cambios')
 prev=t
 print(j,i,t,want,actual)
 if want!=actual or want[1] not in x['summary']:bad.append(j)
print('Divergencias',bad)
assert not bad
