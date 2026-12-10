import hashlib
import json
import subprocess
from pathlib import Path

root=Path("signoff-fixture")
D="docs/editorial/audits/licencia-medica-20261209"
p=root/D/"13-human-signoff.json"
cmd=["python3","-I",f"{D}/evidence/remediation6/verify-signoff.py"]
def run(label,fake,expected,match):
    if fake is not None:
        p.write_text(json.dumps(fake))
    try:
        r=subprocess.run(cmd,cwd=root,text=True,capture_output=True)
        print(f"{label}: exit={r.returncode} | {r.stdout.strip()}",flush=True)
        assert r.returncode==expected and match in r.stdout
    finally:
        if p.exists():
            p.unlink()
def git(*a):
    return subprocess.check_output(["git","-C",str(root),*a])
head=git("rev-parse","HEAD").decode().strip()
fixture={"reviewedCommit":head,"reviewedBy":"FIXTURE SIN REVISIÓN HUMANA","reviewedAt":"INEXISTENTE","decision":"RECHAZADA"}
run("ausencia real",None,1,"no existe")
run("campos nulos",{"reviewedCommit":head},1,"falta el campo")
run("SHA abreviada",dict(fixture,reviewedCommit=head[:8]),1,"SHA completa")
run("SHA inexistente",dict(fixture,reviewedCommit="0"*40),1,"no existe")
run("SHA anterior con cambios",dict(fixture,reviewedCommit=git("rev-parse","6a804eab").decode().strip()),1,"cambiaron archivos")
nonancestor="3ca840b1eac2f88e23c450e8eca4a39de43cc96f"
run("SHA existente ajena a la ascendencia",dict(fixture,reviewedCommit=nonancestor),1,"no es ancestro")
t=json.loads((root/D/"13-human-signoff.template.json").read_text())
r=t["reportsReviewed"][0]
report_digest=hashlib.sha256(git("show",f"{head}:{r['file']}")).hexdigest()
f=next(iter(t["contentBlobs"]))
file_blob=git("rev-parse",f"{head}:{f}").decode().strip()
run("hash de informe alterado",dict(fixture,reportsReviewed=[dict(r,sha256="0"*64)]),1,"sha256 declarado")
run("blob alterado",dict(fixture,contentBlobs={f:"0"*40}),1,"blob declarado")
run("sin informes, blobs ni reauditoría y con decisión rechazada",fixture,0,"FIRMA VÁLIDA")
complete=dict(fixture,reportsReviewed=[dict(r,sha256=hashlib.sha256(git("show",f"{head}:{r['file']}")).hexdigest()) for r in t["reportsReviewed"]],contentBlobs={f:git("rev-parse",f"{head}:{f}").decode().strip() for f in t["contentBlobs"]})
run("plantilla con los hashes y sin PASS",complete,0,"FIRMA VÁLIDA")
target=root/f
old=target.read_bytes()
try:
    target.write_bytes(old+b"\nTexto exclusivamente de la prueba temporal.\n")
    run("cambio local posterior en artículo",complete,0,"FIRMA VÁLIDA")
finally:
    target.write_bytes(old)
assert not p.exists()
assert not git("status","--short").strip()
