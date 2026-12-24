"""Ejecutar desde raíz tras build. Escribe en el directorio que recibe."""
from pathlib import Path
import hashlib,json,sys,re,subprocess
from xml.etree import ElementTree as ET
from bs4 import BeautifulSoup as Soup
import yaml
out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
slug='deposito-a-plazo-uf-vs-pesos'
post='posts/'+slug+'/'
tool='calculadoras/deposito-a-plazo/'
def save(name,x):
    (out/name).write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n')
def read(path):
    return Path(path).read_text()
files=['dist/rss.xml','dist/llms.txt','dist/llms-full.txt']
a=read('src/data/blog/'+slug+'.md')
lead=yaml.safe_load(a.split('---',2)[1])['articleLead']
urls={s['href'] for s in lead['officialSources']}
assert len(urls)==9 and str(lead['validAsOf'])=='2026-12-13'
for name,path in [('article',post),('calculator',tool)]:
    files.append('dist/'+path+'index.html')
    doc=Soup(read(files[-1]),'html.parser')
    canonical=doc.select_one('link[rel=canonical]')['href']
    assert canonical=='https://monedario.cl/'+path and len(doc.select('h1'))==1
    meta=[m.attrs for m in doc.select('meta[name],meta[property]')]
    assert not any('noindex' in str(m).lower() for m in meta)
    ld=[json.loads(t.string) for t in doc.select('script[type="application/ld+json"]')]
    text=(doc.article if name=='article' else doc.main).get_text(' ',strip=True)
    links=sorted(set(t['href'] for t in doc.select('main a[href]')))
    data=dict(canonical=canonical,title=doc.title.text,meta=meta,structured=ld,links=links,text=text)
    save(name+'.json',data)
    assert not re.search('neto después de impuestos|monto neto al vencimiento|tasa TIR|ja2047',json.dumps(data,ensure_ascii=False),re.I)
    if name=='article':
        blog=next(j for j in ld if j.get('@type')=='BlogPosting')
        assert set(blog['citation'])==set(blog['isBasedOn'])==urls and urls<=set(links)
        assert all(x in text for x in ['2,93%','3 días hábiles bancarios','7 días corridos','90 días corridos','20 UTM','reinviertes'])
    else:
        faqs=next(j for j in ld if j.get('@type')=='FAQPage')['mainEntity']
        assert all(q['name'] in text and q['acceptedAnswer']['text'] in text for q in faqs)
        assert len(faqs)==5 and 'Verificado: 2011' not in text
full=read(files[2]);start=full.index('- URL original: https://monedario.cl/'+post)
section=full[full.rfind('\n## ',0,start):full.rfind('\n## ',start,full.index('- URL original:',start+20))]
assert '2,93%' in section and '3 días hábiles bancarios' in section
item=next((ET.tostring(i,encoding='unicode') for i in ET.parse(files[0]).iter('item') if post in str(i.findtext('link'))),None)
assert item
save('feeds.json',dict(llmsFull=section,rss=item,llms=[l for l in read(files[1]).splitlines() if 'deposito-a-plazo' in l]))
files.append('dist/guias/ahorro-e-inversion/index.html')
hub=Soup(read(files[-1]),'html.parser').main.get_text(' ',strip=True)
assert 'Estima el interés simple y el saldo bruto' in hub and 'monto neto al vencimiento' not in hub
save('build-hashes.json',{f:hashlib.sha256(Path(f).read_bytes()).hexdigest() for f in files})
pattern=r'(?i)dep[oó]sitos? (?:a )?plazo|\bdaps?\b|deposito-a-plazo'
variants=r'(?i)\b(?:7|90) d[ií]as|net[oa]|efectiv[oa]|20 UTM|4 ?%|retenci[oó]n|re[sf]cate|anticipad|tir\b|3[.,]945|2[.,]93|reinv'
found={}
for f in subprocess.check_output(['git','ls-files','src'],text=True).splitlines():
    if Path(f).suffix not in ['.md','.mdx','.astro','.ts','.json','.mjs']:continue
    s=read(f)
    if not re.search(pattern,s):continue
    lines=s.splitlines()
    for i,line in enumerate(lines):
        if re.search(pattern,line):
            found[f+'#'+str(i+1)]=[l.strip() for l in lines[max(0,i-2):i+4] if re.search(pattern+'|(?:'+variants[4:]+')',l)]
save('related.json',found)
