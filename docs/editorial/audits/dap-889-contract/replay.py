import json,sys
from fractions import Fraction as F
def money(n):return '$'+format(n,',').replace(',','.')
rows=list(map(json.loads,open(sys.argv[1])))
assert len(rows)==43
for j,z in enumerate(rows[:41],1):
 if j in (1,20,32):last=None
 a,d,r=map(lambda v:F(str(v)),z['row'])
 valid=1<=a<2**53 and 1<=d<=1095 and 1<=r*100<=5000 and all(v.denominator==1 for v in [a,d,100*r])
 print(j,z['row'],valid)
 if not valid:
  assert z['error'] and not z['summary']
  continue
 interest=int(a*r*d/36500+F(1,2));total=int(a)+interest
 assert money(total)==z['output'].splitlines()[2] and '→ '+money(total)+' (bruto)' in z['summary']
 assert 'Interés pagado al vencimiento\n'+money(interest)+'\n' in z['output']
 if last is not None:
  badge=('▲ +' if total>last else '▼ −')+money(abs(total-last)) if last!=total else 'Sin cambios'
  assert badge+' vs. cálculo anterior' in z['output']
 last=total
for a,b in [(19,41),(22,42)]:
 assert rows[a]['inputs']==rows[b]['inputs']
 assert rows[a]['output'].splitlines()[2]==rows[b]['output'].splitlines()[2]
print('43 observaciones sin divergencias')
