"""Single-purpose fictional IND repository. Cannot issue product approval."""

import io
import json
import os
import shutil
import subprocess
import sys
import zipfile
from datetime import UTC, datetime, timedelta
from pathlib import Path

import ind_transport as ind

ROOT = Path(__file__).resolve().parents[1]
FILES = [
    *ind.OPS,
    "scripts/smoke-ind.sh",
    "tests/ind_fixture.py",
    "tests/test_ind_transport.py",
    "docs/backlog/PLAN-ind-stage05.md",
]


def packed(files):
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w") as archive:
        for name, value in files.items():
            archive.writestr(name, value)
        archive.writestr("SHA256SUMS", "".join(f"{ind.sha(v)}  ./{k}\n" for k, v in files.items()))
    return out.getvalue()


def build(work, run, infra, lines):
    dest = work / "in"
    repo = work / "fiction"
    dest.mkdir()
    repo.mkdir()

    # Fictional custody events in UTC, deliberately distinct.
    clock = datetime.now(UTC)

    def before(seconds):
        return (clock - timedelta(seconds=seconds)).astimezone(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")

    git_time = before(7)

    def git(*args):
        return subprocess.check_output(
            [
                "git",
                "-c",
                "user.name=Fixture",
                "-c",
                "user.email=fixture@example.invalid",
                "-c",
                "commit.gpgsign=false",
                *args,
            ],
            cwd=repo,
            env={
                "GIT_AUTHOR_DATE": git_time,
                "GIT_COMMITTER_DATE": git_time,
                "PATH": os.environ["PATH"],
                "GIT_CONFIG_NOSYSTEM": "1",
                "HOME": str(repo),
            },
        )

    def rev(ref):
        return git("rev-parse", ref).decode().strip()

    def commit(title):
        git("add", ".")
        git("commit", "-qm", title)
        return rev("HEAD")

    def save(name, value):
        path = dest / name
        path.write_text(json.dumps(value, indent=2))
        return ind.digest(path)

    git("init", "-q", "-b", "main")
    (repo / "pnpm-lock.yaml").write_text("fixture\n")
    base = commit("fixture governance")
    (repo / "src").mkdir()
    (repo / "src/empty").touch()
    product = commit("fixture product")
    (repo / "doc").write_text("fictional metadata")
    head = commit("fixture documents")
    tree = rev("HEAD:src")
    prior = packed({"revisions.pack": git("pack-objects", "--stdout", "--all")})
    delivery = packed({"delivery": b"fixture only"})
    candidate = {"product": product, "governance": base, "src": tree, "head": head}
    mandate = "Rol ficticio ChatGPT adversarial, instancia nueva, separada de redacción, implementación y sesiones previas. Preflight exclusivo de fixture. Contrasta la autoridad, historia, integridad y capacidades antes de decidir. Sin producto ni auditoría. Tras decisión propia READY y release solo centinela.\n".encode()
    (dest / "01-auditor-prompt.md").write_bytes(mandate)
    scope = dict(
        **candidate,
        base=base,
        priorAuditSHA256=ind.sha(prior),
        previousDeliverySHA256=ind.sha(delivery),
    )
    payload = packed(
        {
            "00-scope.json": json.dumps(scope).encode(),
            "01-auditor-prompt.md": mandate,
            "previous.zip": prior,
            "delivery.zip": delivery,
            "new.pack": git("pack-objects", "--stdout", "--all"),
            "restore.sh": f"echo {base} >.git/shallow\n".encode(),
            "product.patch": git("diff", "--binary", "--full-index", base, product),
            "full.patch": git("diff", "--binary", "--full-index", base, head),
        }
    )
    (dest / "fixture.zip").write_bytes(payload)
    for name in ind.DOCS:
        (dest / name).parent.mkdir(exist_ok=True, parents=True)
        shutil.copyfile(ROOT / name, dest / name)
    git("switch", "-qc", "review")
    for name in FILES:
        (repo / name).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, repo / name)
    revision = commit("fixture transport")
    git("switch", "-q", "main")
    git_time = before(5)
    git("merge", "-q", "--no-ff", "review", "-m", "fixture merge")
    merge = rev("main")
    paths = git("diff", "--name-only", head, merge).decode().splitlines()
    files = {
        k: {
            "reviewed": rev(revision + ":" + k),
            "merged": rev(merge + ":" + k),
            "sha256": ind.digest(repo / k),
        }
        for k in paths
    }
    integration = {
        "repository": "fixture/ind",
        "run": run,
        "pr": 1,
        "revision": revision,
        "merge": merge,
    }
    save(
        "integration.json",
        dict(
            **integration,
            integrationAuthorizedUtc=before(6),
            mergedUtc=before(5),
            observedUtc=before(4),
            certifiedUtc=before(2),
            main=rev("main"),
            base=head,
            reviewedTree=rev(revision + "^{tree}"),
            mergedTree=rev("main^{tree}"),
            files=files,
            required=sorted(ind.GATES),
            checks={
                name: {"id": i, "sha": revision, "conclusion": "success"}
                for i, name in enumerate(sorted(ind.GATES), 1)
            },
        ),
    )
    pending = f"""transition=PENDING
policy={ind.POLICY}
fixture-only. Decisión ficticia única sin efecto formal, limitada a este UUID {run}.
Revisión {revision}, integración {merge}. Contrastar main, blobs, CI, roles y custodia.
Producto ficticio {product}, HEAD {head}, src {tree}, gobernanza {base}.
ZIP {ind.sha(payload)}, mandato {ind.sha(mandate)}.
Lanzador {files["scripts/launch-ind.sh"]["sha256"]}, módulo {files["scripts/ind_transport.py"]["sha256"]}.
Sustituir la etiqueta ChatGPT del mandato ficticio por Codex CLI adversarial. Exigir aprobación, integración, sesión nueva, familia conservadora y controles efectivos según P. Aplicar íntegramente el preflight IND. Sin publicación ni dictamen.
"""
    (dest / "pending.md").write_text(pending)
    (dest / "transition.md").write_text(
        pending.replace("transition=PENDING", "transition=APPROVED")
    )
    a = {
        "scope": "fixture-only",
        "owner": "fixture",
        "uses": "one",
        "utc": before(3),
        "pending": ind.digest(dest / "pending.md"),
        "annex": ind.digest(dest / "transition.md"),
    }
    with (work / (a["pending"] + ".reserved")).open("x") as marker:
        marker.write(run + "\n")
    stamp = ind.now()
    a["record"] = save(
        "approval.json",
        dict(
            **a,
            **candidate,
            **integration,
            origin="fixture/" + run,
            paths=paths,
            policy=ind.POLICY,
            zip=ind.sha(payload),
            mandate=ind.sha(mandate),
            decision="APPROVED",
            reservedUtc=stamp,
            ledger="reserved-" + run,
        ),
    )
    roles = {}
    refs = {}
    for role, ref, model, declared in [
        ("author", head, "unknown", None),
        ("implementer", product, "unknown", None),
        (
            "previous",
            base,
            "Muse Ember 1.1 Free (opencode-go/muse-ember-1.1-free) — actual, NOT ChatGPT/GPT family",
            "Muse (distinct from assigned GPT label; disclosed per ADR-20261213 independence)",
        ),
        (
            "previous",
            revision,
            "Muse Ember 1.1 Free",
            "Muse/Ember (distinta de la familia OpenAI/Codex del implementador segun expediente previo)",
        ),
    ]:
        source = f"fixture/{role}/{ref}"
        row, ref_record = ind.historical_role(role, source, model, declared)
        roles.setdefault(role, []).append(row)
        refs[row["id"]] = ref_record
    source = save(
        "roles.json", {"run": run, "roles": roles, "references": refs, "conflicts": "checked-clear"}
    )
    op = {
        "roles": roles,
        "source": source,
        "conflicts": "checked-clear",
        "context": "manifest-only",
        "utc": stamp,
    }
    infra = {**infra, "utc": stamp}
    infra.pop("probes", None)
    infra["probes"] = save("probes.json", {"run": run, "infrastructure": infra, "lines": lines})
    save(
        "ind.json",
        {
            "version": "ind-v3",
            "mode": "synthetic",
            "policy": ind.POLICY,
            "run": run,
            "approval": a,
            "operator": op,
            "infrastructure": infra,
        },
    )
    (dest / "launch.txt").write_text(f"""mode=synthetic
run={run}
platform=Codex CLI
provider=openai
model={ind.MODEL}
cli={ind.CLI}
launcher={files["scripts/launch-ind.sh"]["sha256"]}
contract={files["scripts/ind_transport.py"]["sha256"]}
policy={ind.POLICY}
annex={a["annex"]}
""")
    manifest(dest)


def manifest(dest):
    (dest / "SHA256SUMS").write_text(
        "".join(
            f"{ind.digest(f)}  {f.relative_to(dest)}\n"
            for f in sorted(dest.rglob("*"))
            if f.is_file() and f.name != "SHA256SUMS"
        )
    )


if __name__ == "__main__":
    build(
        Path(sys.argv[1]),
        sys.argv[2],
        json.loads(Path(sys.argv[3]).read_text()),
        json.loads(Path(sys.argv[4]).read_text()),
    )
