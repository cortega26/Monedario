from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path
import hashlib
import subprocess

base = "https://www.suseso.gob.cl/"
references = {
    "reposicion": base+"622/w3-propertyvalue-774962.html",
    "isapre": base+"622/w3-propertyvalue-774963.html",
    "reclamacion": base+"622/w3-propertyvalue-774964.html",
    "reclamos-intro": base+"622/w3-propertyvalue-774961.html",
    "circular3917.pdf": base+"612/articles-785798_archivo_01.pdf",
    "circular3926": base+"612/w3-article-790656.html",
    "cobro": base+"622/w3-propertyvalue-768479.html",
    "cobro-excepciones": base+"622/w3-propertyvalue-768480.html",
    "art155": base+"622/w3-propertyvalue-221588.html",
    "art40": base+"622/w3-propertyvalue-196247.html",
    "art19": base+"612/w3-propertyvalue-196176.html",
    "resolucion": base+"622/w3-propertyvalue-774939.html",
    "cesantia": base+"622/w3-propertyvalue-768477.html",
    "continuidad": base+"622/w3-propertyvalue-768470.html",
    "dictamen34891": base+"612/w3-article-39628.html",
    "pregunta19931": base+"606/w3-article-19931.html",
    "pregunta19935": base+"606/w3-article-19935.html",
    "guia-suseso": base+"605/w3-article-784808.html",
    "base": base+"622/w3-propertyvalue-768464.html",
    "base32": base+"622/w3-propertyvalue-768467.html",
    "dl3500-art17": base+"612/w3-article-490777.html",
    "chileatiende": "https://www.chileatiende.gob.cl/fichas/682",
    "ley19880.xml": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=210676",
    "dfl44.xml": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=4252",
    "ley19728.xml": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=184979",
    "dfl1.xml": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=249177",
    "afp": "https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html",
    "salud": "https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/",
    "utm": "https://www.sii.cl/valores_y_fechas/utm/utm2026.htm",
    "iusc": "https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm",
}
raw=Path("raw")
raw.mkdir(exist_ok=True)
def fetch(item):
    label, url = item
    dest=raw/(label if "." in label else label+".html")
    p=subprocess.run(["curl","-fsSL","--retry","1","--max-time","22","-A","Mozilla/5.0 (compatible; editorial verification)","-w","%{http_code} %{size_download} %{content_type} %{url_effective}","-o",str(dest),url],text=True,capture_output=True)
    h=hashlib.sha256(dest.read_bytes()).hexdigest() if dest.exists() else "-"
    err=" ".join(p.stderr.split())
    return f"{datetime.now().astimezone().isoformat(timespec='seconds')} {label} exit={p.returncode} {p.stdout} sha256={h} {err}"
with ThreadPoolExecutor(max_workers=12) as pool:
    for result in pool.map(fetch,references.items()):
        print(result,flush=True)
