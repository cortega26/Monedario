"""Convierte HTML/XML a texto plano (sin ejecutar nada del contenido)."""
import html, re, sys
src, dst = sys.argv[1], sys.argv[2]
raw = open(src, "rb").read().decode("utf-8", "replace")
raw = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", raw)
raw = re.sub(r"(?i)<br\s*/?>|</p>|</li>|</h\d>|</tr>|</div>|</Texto>|</EstructuraFuncional>", "\n", raw)
raw = re.sub(r"(?s)<[^>]+>", " ", raw)
raw = html.unescape(html.unescape(raw))
raw = re.sub(r"[ \t\r\f\v ]+", " ", raw)
raw = re.sub(r"\n\s*\n+", "\n", raw)
open(dst, "w", encoding="utf-8").write(raw.strip() + "\n")
