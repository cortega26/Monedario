from collections import Counter
from pathlib import Path
import hashlib
import re
import subprocess

repo=Path("/tmp/monedario-audit5")
prefix=Path("docs/editorial/audits/licencia-medica-20261209/evidence")
audit=repo/prefix
def git(*a):
    return subprocess.run(["git","-C",str(repo),*map(str,a)],capture_output=True)
def sha(data):
    return hashlib.sha256(data).hexdigest()
def manifest(path):
    return dict((fn,h) for h,fn in (l.split(maxsplit=1) for l in path.read_text().splitlines()))
proof=(audit/"remediation6/manifest-integrity.md").read_text()
recorded={}
section=None
for l in proof.splitlines():
    if l.startswith("## evidence/"):
        section=l.split("/")[1].split(":")[0]
        recorded[section]={}
    elif l.startswith("- `"):
        n,h=re.search(r"`([^`]+)` sha256 `([0-9a-f]+)…`",l).groups()
        recorded[section][n]=h
print("tracked HTML at HEAD:",[p for p in git("ls-tree","-r","--name-only","HEAD",prefix).stdout.decode().splitlines() if p.endswith(".html")])
previous_removed=set(git("diff-tree","--no-commit-id","--name-only","--diff-filter=D","-r","6c7d6cf2","--",prefix).stdout.decode().splitlines())
recoverables=set()
fresh={sha(p.read_bytes()):p.name for p in Path("raw").iterdir() if p.is_file()}
for stage in ("delta","third","fourth"):
    root=audit/stage
    entries=manifest(root/"02-sources-sha256.txt")
    listed=manifest(root/"02-sources-sha256.present.txt")
    sources=root/"sources"
    old=git("show",f"6a804eab:{prefix}/{stage}/02-sources-sha256.txt")
    assert old.returncode==0 and old.stdout==(root/"02-sources-sha256.txt").read_bytes()
    actual={p.name:sha(p.read_bytes()) for p in sources.iterdir() if p.is_file()}
    absent=entries.keys()-actual.keys()
    assert all(entries[n]==actual[n] for n in listed)
    assert listed == actual == {n:h for n,h in entries.items() if n not in absent}
    assert len(recorded[stage])==len(absent) and all(entries[n].startswith(recorded[stage][n]) for n in absent)
    cmd=subprocess.run(["sha256sum","-c","../02-sources-sha256.present.txt"],cwd=sources,capture_output=True,text=True)
    (Path.cwd()/f"{stage}-sha256sum.txt").write_text(cmd.stdout+cmd.stderr)
    assert cmd.returncode==0
    no_path=0
    match=0
    exact_fresh=[]
    for n in sorted(absent):
        p=f"{prefix}/{stage}/sources/{n}"
        if stage=="delta":
            v=git("show",f"47aa5012:{p}")
            assert v.returncode==0 and sha(v.stdout)==entries[n] and p in previous_removed
            recoverables.add(entries[n])
            match+=1
        else:
            h=git("log","--all","HEAD","--format=%H","--",p)
            assert h.returncode==0 and not h.stdout
            no_path+=1
        if entries[n] in fresh:
            exact_fresh.append((n,fresh[entries[n]]))
    copies=[n for n in absent if entries[n] in recoverables] if stage!="delta" else []
    print(f"{stage} historical={len(entries)} present={len(listed)} missing={len(absent)} historical_delta_matches={match} no_git_path={no_path} identical_delta_blobs={len(copies)} exact_fresh={len(exact_fresh)}")
    if copies:
        print("identical_delta:",", ".join(sorted(copies)))
    if exact_fresh:
        print("fresh:",", ".join(n for n,_ in exact_fresh))
root=audit/"remediation6"
entries=manifest(root/"SHA256SUMS.txt")
actual={p.name:sha(p.read_bytes()) for p in (root/"sources").iterdir() if p.is_file()}
missing_hashes=actual.keys()-entries.keys()
bad=[n for n,h in entries.items() if actual.get(n)!=h]
print(f"remediation6 declared={len(entries)} present={len(actual)} unmanifested={sorted(missing_hashes)} hashes_incorrect={bad}",flush=True)
assert not bad
v=subprocess.run(["sha256sum","-c","../SHA256SUMS.txt"],cwd=root/"sources")
assert v.returncode==0
