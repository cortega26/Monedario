from pathlib import Path
import re
import subprocess

here=Path(__file__).resolve().parent
fixture=here/"guard-fixture"
logs=here/"mutation-logs"
logs.mkdir(exist_ok=True)
article="src/data/blog/licencia-medica-desde-que-dia-pagan.md"
wizard="src/config/decisionWizards.ts"
registry="src/data/correcciones.json"
cases=[
    ("01","ISAPRE_SEQ",wizard,
     "y, si la COMPIN mantiene el rechazo o la reducción, presenta reposición ante la misma COMPIN (5 días hábiles).\",\n              \"La COMPIN debe resolver",
     "y, si la COMPIN mantiene el rechazo o la reducción, reclama directamente ante la SUSESO.\",\n              \"La COMPIN debe resolver"),
    ("02","DIES_A_QUO",article,
     "El plazo general es de 6 meses desde el término de la licencia; revisa",
     "El plazo general es de 6 meses desde que se notificó la reposición; revisa"),
    ("03","EXCEPCIONES",article,
     "gestiones útiles que suspenden el plazo",
     "gestiones útiles que nunca suspenden el plazo"),
    ("04","DEVOLUCION",article,
     "dentro del segundo día hábil siguiente",
     "dentro del décimo día hábil siguiente"),
    ("05","AFC",article,
     "siempre que se pague al menos un día de subsidio",
     "incluso cuando no se pague ningún día de subsidio"),
    ("06","ISAPRE_SEQ",registry,
     "y, si la COMPIN mantiene el rechazo, reposición ante la misma COMPIN (5 días hábiles)",
     "y, si la COMPIN mantiene el rechazo, puede saltarse la reposición ante la COMPIN"),
    ("07-cobro","EXCEPCIONES",article,
     "**interrumpe** la prescripción",
     "**nunca interrumpe** la prescripción"),
    ("08-fecha-isapre",None,article,
     "desde que recibiste el pronunciamiento de la Isapre. Si la COMPIN",
     "desde la fecha de emisión del pronunciamiento de la Isapre. Si la COMPIN"),
    ("09-afc-continuacion",None,article,
     "en licencias continuadas, el período se considera en conjunto",
     "en licencias continuadas, cada licencia debe generar subsidio por separado"),
    ("10-formula-divisor",None,wizard,
     "dividido por 30; si faltan meses con ingresos",
     "dividido por 90; si faltan meses con ingresos"),
    ("11-faq",None,article,
     "Solo cuando la duración total autorizada supera los 10 días aplica el pago desde el día 1.",
     "Aunque las licencias sean continuadas por el mismo cuadro clínico, la carencia siempre se aplica por separado."),
    ("12-lead",None,article,
     "otra por el mismo cuadro clínico, sus días se suman",
     "otra con idéntico diagnóstico, sus días se suman"),
]
def run(label):
    command=["/home/carlos/.nvm/versions/node/v22.20.0/bin/node","node_modules/vitest/vitest.mjs","run","--no-cache","tests/static-analysis/licencia-medica-claims-guard.test.ts"]
    p=subprocess.run(command,cwd=fixture,capture_output=True,text=True,env={**__import__("os").environ,"NO_COLOR":"1"})
    out=p.stdout+p.stderr
    (logs/f"{label}.txt").write_text(out)
    bits=[line.strip() for line in out.splitlines() if re.match(r"\s*(?:Tests\s|\+\s+\"[A-Z_]+:)",line)]
    print(f"{label} exit={p.returncode}",*bits,sep=" | ",flush=True)
    return p.returncode,out
assert run("baseline")[0]==0
for label,rule,rel,old,new in cases:
    f=fixture/rel
    original=f.read_bytes()
    assert original.count(old.encode())==1, label
    try:
        f.write_bytes(original.replace(old.encode(),new.encode(),1))
        code,out=run(label)
        if rule:
            assert code==1 and re.search(r'\+\s+"'+rule+r':',out), label
        else:
            assert code==0, label
    finally:
        f.write_bytes(original)
assert run("restored")[0]==0
