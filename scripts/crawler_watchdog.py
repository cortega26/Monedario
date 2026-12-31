"""Desktop fallback for delayed crawler-health schedules. No Cloudflare secrets."""

import json
import subprocess
import sys
from datetime import UTC, datetime, timedelta

REPO = "cortega26/Monedario"
WORKFLOW = "crawler-health.yml"


def gh(*args):
    return subprocess.run(
        ["/usr/bin/gh", *args], check=True, capture_output=True, text=True, timeout=15
    ).stdout


def latest(path, field):
    items = json.loads(gh("api", f"repos/{REPO}/actions/{path}&per_page=1"))[field]
    if not isinstance(items, list):
        raise ValueError("Invalid GitHub response")
    if not items:
        return None
    if not isinstance(items[0], dict):
        raise ValueError("Invalid GitHub item")
    return items[0]


def age(item, now):
    elapsed = now - datetime.fromisoformat(item["created_at"])
    if elapsed < timedelta(0):
        raise ValueError("Check system clock")
    return elapsed


def check(now):
    # Only a completed sample (including a detected incident) saves a cursor.
    cursor = latest(
        "caches?ref=refs/heads/main&key=crawler-v1-&sort=created_at&direction=desc",
        "actions_caches",
    )
    if cursor is not None and age(cursor, now) <= timedelta(minutes=75):
        return f"Registro remoto reciente: {cursor['created_at']}."

    run = latest(f"workflows/{WORKFLOW}/runs?branch=main", "workflow_runs")
    if run is not None:
        elapsed = age(run, now)
        if run["status"] != "completed":
            if elapsed > timedelta(minutes=30):
                raise RuntimeError("El monitor remoto lleva más de 30 min pendiente.")
            return "Monitor remoto en curso."
        if timedelta(minutes=5) <= elapsed < timedelta(minutes=30):
            raise RuntimeError("La última ejecución terminó sin guardar el registro de rastreo.")
        if elapsed < timedelta(minutes=5):
            return "Se espera el próximo intervalo antes de reintentar."

    gh("workflow", "run", WORKFLOW, "--repo", REPO, "--ref", "main")
    return "Registro remoto ausente o atrasado. Ejecución solicitada en main."


def main():
    try:
        print(check(datetime.now(UTC)))
        return 0
    except RuntimeError as error:
        message = str(error)
    except (OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError) as error:
        message = f"No se pudo comprobar o activar el monitor remoto ({type(error).__name__})."
    print(message, file=sys.stderr, flush=True)
    subprocess.run(["/usr/bin/notify-send", "Monedario · Rastreo", message], check=False)
    return 1


if __name__ == "__main__":
    sys.exit(main())
