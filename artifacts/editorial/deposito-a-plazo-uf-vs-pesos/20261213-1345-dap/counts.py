"""Recuento sin inferir cierre ni severidad."""
import json,sys
from collections import Counter
from pathlib import Path
p=Path(__file__).parent
rows=json.loads((p/'defectos.json').read_text())
prior=[i for i in rows if i['history']!='antecedente del primer ciclo']
assert len(set(i['id'] for i in rows))==len(rows)
print('Pendientes por ID del dictamen anterior',len(prior))
for key in ('surface','severity'):
    print(key,dict(Counter(i[key] for i in prior)))
print('Incluyendo antecedentes separados',len(rows))
if len(sys.argv)>1:
    result=json.loads(Path(sys.argv[1]).read_text())
    for key in ['claims','defects']:
        entries=result[key]
        assert len({x['id'] for x in entries})==len(entries)
        print(key,len(entries),dict(Counter(x['status'] for x in entries)))
    print('Superficie de defectos',dict(Counter(x['surface'] for x in result['defects'])))
