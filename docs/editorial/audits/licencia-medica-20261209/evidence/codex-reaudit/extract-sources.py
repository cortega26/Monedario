from bs4 import BeautifulSoup
from pathlib import Path
import re
from xml.etree import ElementTree as ET

dest=Path("text")
dest.mkdir(exist_ok=True)
for html in sorted(Path("raw").glob("*.html")):
    d=BeautifulSoup(html.read_bytes(),"html.parser")
    for s in d(["script","style","noscript"]):
        s.decompose()
    view=d.select_one("main") or d
    lines=[" ".join(s.split()) for s in view.stripped_strings if s.strip()]
    (dest/(html.stem+".txt")).write_text("\n".join(lines)+"\n")
for xml in sorted(Path("raw").glob("*.xml")):
    root=ET.parse(xml).getroot()
    for element in root.iter():
        if element.tag.endswith("Articulo"):
            number=element.get("numero","")
            for child in element:
                if child.tag.endswith("Texto"):
                    t="\n".join(" ".join(x.split()) for x in "".join(child.itertext()).splitlines() if x.strip())
                    if t:
                        with (dest/(xml.stem+".txt")).open("a") as f:
                            f.write(f"\n--- {number} {element.attrib} ---\n{t}\n")
