"""Convierte HTML/XML descargado a texto plano (auditoria delta). Uso: python3 -I 01-totext.py <in> <out>"""
import sys, re, html
raw = open(sys.argv[1], 'rb').read().decode('utf-8', 'replace')
raw = re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>', ' ', raw)
raw = re.sub(r'(?i)<\s*(br|p|li|h[1-6]|tr|div|Texto|EstructuraFuncional)[^>]*>', '\n', raw)
txt = re.sub(r'<[^>]+>', ' ', raw)
txt = html.unescape(html.unescape(txt))
txt = re.sub(r'[ \t\r\xa0]+', ' ', txt)
txt = re.sub(r'\n\s*\n+', '\n', txt)
open(sys.argv[2], 'w').write(txt)
