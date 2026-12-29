"""Check verified search crawlers without storing request URLs or user agents."""

import json
import os
import re
import subprocess
import sys
import time
from datetime import UTC, datetime, timedelta
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

WINDOWS = {"googlebot": 12, "bingbot": 6}

QUERY = """
query Crawl($zone: string!, $start: DateTime!, $end: DateTime!, $googlebot: DateTime!, $bingbot: DateTime!) {
  viewer {
    zones(filter: {zoneTag: $zone}) {
      httpRequestsAdaptiveGroups(limit: 100, filter: {
        datetime_geq: $start, datetime_lt: $end,
        verifiedBotCategory: "Search Engine Crawler"
      }) { count dimensions { edgeResponseStatus } }
      googlebot: httpRequestsAdaptiveGroups(limit: 1, filter: {
        datetime_geq: $googlebot, datetime_lt: $end,
        verifiedBotCategory: "Search Engine Crawler", userAgent_like: "%Googlebot%"
      }) { count }
      bingbot: httpRequestsAdaptiveGroups(limit: 1, filter: {
        datetime_geq: $bingbot, datetime_lt: $end,
        verifiedBotCategory: "Search Engine Crawler", userAgent_like: "%bingbot%"
      }) { count }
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
    for bot, hours in WINDOWS.items():
        variables[bot] = (end - timedelta(hours=hours)).strftime("%Y-%m-%dT%H:%M:%SZ")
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
    return body["data"]["viewer"]["zones"][0]


def record_sample(path, now):
    previous = int(path.read_text()) if path.exists() else now
    temp = path.with_suffix(".tmp")
    temp.write_text(str(now))
    temp.replace(path)
    return now - previous > 7200


def request_count(row):
    count = row["count"]
    if type(count) is not int or count < 0:
        raise ValueError("invalid count")
    return count


def check():
    try:
        total = 0
        incidents = []
        sample = fetch_groups()
        alerts = []
        for bot, hours in WINDOWS.items():
            if not isinstance(sample[bot], list):
                raise ValueError("invalid bot sample")
            if not sum(request_count(row) for row in sample[bot]):
                alerts.append(f"Sin actividad verificada de {bot} en {hours} h.")
        for row in sample["httpRequestsAdaptiveGroups"]:
            count = request_count(row)
            status = row["dimensions"]["edgeResponseStatus"]
            if type(status) is not int:
                raise ValueError("invalid sample")
            total += count
            if count and (status in (403, 429) or 500 <= status <= 599):
                incidents.append((status, count))
    except (OSError, ValueError, KeyError, TypeError, IndexError, AttributeError) as error:
        return 2, f"No se pudo consultar Cloudflare ({type(error).__name__})."
    if not total:
        alerts.append("Sin solicitudes de rastreadores verificados en la muestra de 2 h.")
    alerts.extend(f"{count}/{total} HTTP {status}" for status, count in incidents)
    if alerts:
        return 1, " ".join(alerts)
    return 0, f"Buscadores verificados (2 h): {total} solicitudes sin 403, 429 ni 5xx."


SITE = "https://monedario.cl"
PAGES = ("/", "/calculadoras/conversor-utm/")
INDEX = "/sitemap-index.xml"


class PageSignals(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.directives = []

    def handle_starttag(self, tag, attrs):
        fields = {key: value or "" for key, value in attrs}
        if tag == "link" and "canonical" in fields.get("rel", "").lower().split():
            self.canonicals.append(fields.get("href"))
        if tag == "meta" and fields.get("name", "").lower() in ("robots", "googlebot", "bingbot"):
            self.directives.append(fields.get("content", ""))


def read_public(path):
    request = Request(
        SITE + path, headers={"User-Agent": "MonedarioHealth/1.0 (+https://monedario.cl/)"}
    )
    with urlopen(request, timeout=8) as response:
        if response.status != 200 or response.url != SITE + path:
            raise ValueError("unexpected response")
        body = response.read(2000001)
        if len(body) > 2000000:
            raise ValueError("oversized response")
        return body.decode("utf-8"), response.headers.get_all("X-Robots-Tag", [])


def validate_public(path, body, headers):
    if path == "/robots.txt":
        rules = RobotFileParser()
        rules.parse(body.splitlines())
        if SITE + INDEX not in (rules.site_maps() or []):
            yield "Sitemap ausente de robots.txt"
        for bot in ("Googlebot", "Bingbot"):
            for page in PAGES:
                if not rules.can_fetch(bot, SITE + page):
                    yield f"robots.txt bloquea {bot} en {page}"
    elif path == INDEX:
        locations = [
            node.text for node in ElementTree.fromstring(body).findall("./{*}sitemap/{*}loc")
        ]
        if locations != [SITE + "/sitemap-0.xml"]:
            yield "Cambió la estructura del índice de sitemaps"
    elif path == "/sitemap-0.xml":
        urls = {node.text for node in ElementTree.fromstring(body).findall("./{*}url/{*}loc")}
        for page in PAGES:
            if SITE + page not in urls:
                yield f"Falta en sitemap: {page}"
    else:
        signals = PageSignals()
        signals.feed(body)
        if signals.canonicals != [SITE + path]:
            yield f"Canonical incorrecta en {path}"
        if re.search(r"\b(noindex|none)\b", " ".join(headers + signals.directives), re.I):
            yield f"Exclusión de índice en {path}"


def public_issues():
    issues = []
    for path in ("/robots.txt", INDEX, "/sitemap-0.xml", *PAGES):
        try:
            issues.extend(validate_public(path, *read_public(path)))
        except HTTPError as error:
            issues.append(f"{path}: HTTP {error.code}")
        except (OSError, ValueError, ElementTree.ParseError) as error:
            issues.append(f"{path}: verificación incompleta ({type(error).__name__})")
    return issues


def monitor():
    now = int(time.time())
    code, message = check()
    messages = [message]
    if code != 2 and "STATE_DIRECTORY" in os.environ:
        try:
            if record_sample(Path(os.environ["STATE_DIRECTORY"]) / "last", now):
                code = 1
                messages.append("Intervalo superior a 2 h sin cobertura completa.")
        except (OSError, ValueError) as error:
            code = 2
            messages.append(f"Error de registro de cobertura ({type(error).__name__}).")
    issues = public_issues()
    if issues:
        code = max(code, 1)
        messages.extend(issues)
    return code, "\n".join(messages)


def main(*, remote):
    code, message = monitor()
    print(message, flush=True)
    if code and not remote:
        subprocess.run(
            ["/usr/bin/notify-send", "Monedario · Rastreo", message],
            check=False,
            env={k: v for k, v in os.environ.items() if not k.startswith("CLOUDFLARE_")},
        )
    return code


if __name__ == "__main__":
    sys.exit(main(remote=os.environ.get("GITHUB_ACTIONS") == "true"))
