"""Check verified search crawlers without storing request URLs or user agents."""

import json
import os
import subprocess
import sys
from datetime import UTC, datetime, timedelta
from urllib.request import Request, urlopen

QUERY = """
query Crawl($zone: string!, $start: DateTime!, $end: DateTime!) {
  viewer {
    zones(filter: {zoneTag: $zone}) {
      httpRequestsAdaptiveGroups(limit: 100, filter: {
        datetime_geq: $start, datetime_lt: $end,
        verifiedBotCategory: "Search Engine Crawler"
      }) { count dimensions { edgeResponseStatus } }
    }
  }
}
"""


def fetch_groups():
    end = datetime.now(UTC).replace(microsecond=0)
    variables = {
        "zone": os.environ["CLOUDFLARE_ZONE_ID"],
        "start": (end - timedelta(hours=2)).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "end": end.strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    request = Request(
        "https://api.cloudflare.com/client/v4/graphql",
        data=json.dumps({"query": QUERY, "variables": variables}).encode(),
        headers={
            "Authorization": "Bearer " + os.environ["CLOUDFLARE_ANALYTICS_TOKEN"],
            "Content-Type": "application/json",
        },
    )
    with urlopen(request, timeout=25) as response:
        body = json.load(response)
    if body.get("errors"):
        raise ValueError("Cloudflare GraphQL")
    return body["data"]["viewer"]["zones"][0]["httpRequestsAdaptiveGroups"]


def check():
    try:
        groups = fetch_groups()
        total = sum(row["count"] for row in groups)
        blocked = sum(
            row["count"] for row in groups if row["dimensions"]["edgeResponseStatus"] == 403
        )
    except (OSError, ValueError, KeyError, TypeError, IndexError) as error:
        return 2, f"No se pudo consultar Cloudflare ({type(error).__name__})."
    if not total:
        return 0, "Sin solicitudes de rastreadores verificados en la muestra de 2 h."
    return int(
        blocked > 0
    ), f"Rastreadores de búsqueda verificados (2 h): {blocked}/{total} HTTP 403."


if __name__ == "__main__":
    code, message = check()
    print(message, flush=True)
    if code:
        subprocess.run(
            ["/usr/bin/notify-send", "Monedario · Rastreo", message],
            check=False,
            env={k: v for k, v in os.environ.items() if not k.startswith("CLOUDFLARE_")},
        )
    sys.exit(code)
