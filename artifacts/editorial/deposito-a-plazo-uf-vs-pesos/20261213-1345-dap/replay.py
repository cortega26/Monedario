"""Control técnico del redactor. El auditor debe realizar su propio recálculo."""
from decimal import Decimal as D, ROUND_HALF_UP, getcontext
from fractions import Fraction as F
from pathlib import Path
import json,re,sys
getcontext().prec=38
E=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'evidence'
def money(n):
    return '$'+format(int(n.to_integral_value(rounding=ROUND_HALF_UP)),',').replace(',','.')
def pct(n,digits):
    return format(n.quantize(D(1).scaleb(-digits),rounding=ROUND_HALF_UP),'f').replace('.',',')+'%'
rows=[json.loads(x,parse_float=D) for x in (E/'browser.jsonl').read_text().splitlines()]
assert len(rows)==19
for i,x in enumerate(rows,1):
    a,d,r=map(D,[x['amount'],x['days'],x['rate']])
    out=x['output']
    if not x['valid']:
        assert not x['summary'] and re.search('Ingresa|plazo debe',out),x
        print(i,'rechazo',out)
        continue
    interest=a*d*r/36500
    assert out.splitlines()[2]==money(a+interest) and money(a+interest) in x['summary'],x
    assert 'al vencimiento\n'+money(interest) in out,x
    assert pct(r*d/365,3) in out and pct(r,2) in out and pct(r,2) in x['summary'],x
    assert '1 días' not in out and '1095 días' not in out
    print(i,a,d,r,interest,money(a+interest),pct(r*d/365,3))
# Dos factores por el mismo horizonte. Construcción por productos cruzados enteros.
for days,p,u in [(180,8,2),(365,8,2),(1,8,2),(180,2,8),(180,8,8)]:
    g=F((p-u)*days,36500+u*days)
    print('cambio UF de equilibrio',days,p,u,float(100*g))
    for move in [-1,0,1]:
        uf=(1+g+F(move,1000000))*F(36500+u*days,36500)
        pesos=F(36500+p*days,36500)
        assert (uf>pesos)-(uf<pesos)==move
# Casos ya acreditados. Se contrastan solo porque faltaba enlace con texto renderizado.
body=json.loads((E/'article.json').read_text())['text']
f=D(180)/365
for annual in [D('.04'),D('.08')]:
    inflation=annual*f
    for factor in [1+D('.08')*f,(1+D('.02')*f)*(1+inflation)]:
        real=factor/(1+inflation)-1
        balance=money(1000000*factor)
        rate=pct(real*100,2) if real else '0%'
        assert balance in body and rate in body,(balance,rate)
        print(annual,balance,rate)
for value in [pct(8*f,4),pct(100*(D('1.08')**f-1),4),pct(100*(D(1080)/36860),2)]:
    assert value in body,value
    print(value)
for name in ['deposito-a-plazo','deposito-a-plazo-uf-vs-pesos']:
    widths=set()
    for line in (E/(name+'.jsonl')).read_text().splitlines():
        item=json.loads(line)
        assert not item['violations'] and not item['overflow'] and not item['lowCount'] and item['checked']>0
        widths.add(item['width'])
    assert widths=={375,1366}
