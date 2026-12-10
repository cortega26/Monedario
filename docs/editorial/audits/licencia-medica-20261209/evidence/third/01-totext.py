# Convierte HTML/XML descargados a texto plano (uso: python3 -I 01-totext.py <entrada> <salida>)
import sys, re, html
from html.parser import HTMLParser
src, dst = sys.argv[1], sys.argv[2]
raw = open(src, 'rb').read().decode('utf-8', errors='replace')
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.out=[]; s.skip=0
    def handle_starttag(s, t, a):
        if t in ('script','style','noscript'): s.skip+=1
        if t in ('p','br','div','li','tr','h1','h2','h3','h4','td','th','texto','articulo'): s.out.append('\n')
    def handle_endtag(s, t):
        if t in ('script','style','noscript') and s.skip: s.skip-=1
    def handle_data(s, d):
        if not s.skip: s.out.append(d)
p=P(); p.feed(raw)
txt=html.unescape(''.join(p.out))
txt=re.sub(r'[ \t\r\f\v\xa0]+',' ',txt)
txt=re.sub(r'\n\s*\n+','\n',txt)
open(dst,'w').write(txt)
