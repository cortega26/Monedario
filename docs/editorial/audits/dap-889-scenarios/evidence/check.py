from pathlib import Path as P
import json
p=P(__file__).parent
a,b=[list(map(json.loads,(p/(key+'.jsonl')).read_text().splitlines())) for key in ('8296bd8','eb48826')]
assert len(a)==len(b)==50 and a[:43]==b[:43]
assert b[41]['summary']==b[19]['summary'] and b[42]['summary']==b[22]['summary']
for j in [43,44,45,46,49]:
 assert b[j]['error'] and b[j]['summary']==None and b[j]['inputs']==b[19]['inputs']
for j in [44,45,46]:assert a[j]['summary']
for j in [47,48]:assert b[j]['summary']==a[j]['summary']
old=(p/'8296bd8.txt').read_text()
new=(p/'eb48826.txt').read_text()
assert r'$3.560\t$3.559' in old and r'$3.560\t$3.560' in new and new.count('Escenario rechazado')==5
print('43 iguales, cinco rechazos, dos decimales válidos, comparación recalculada')
