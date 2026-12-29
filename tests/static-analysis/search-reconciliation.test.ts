import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { JSON_SCHEMA, load } from "js-yaml";
import { expect, it } from "vitest";

const workflow = load(
  fs.readFileSync(".github/workflows/data-signals.yml", "utf8"),
  { schema: JSON_SCHEMA }
) as {
  jobs: Record<string, {
    needs: string;
    permissions: Record<string, string>;
    if: string;
    outputs: Record<string, string>;
    steps: { if?: string; id?: string; run?: string; with?: Record<string, string> }[];
  }>;
};

it("solo reconcilia capturas persistidas y no puede modificar issues", () => {
  const { fetch, reconcile } = workflow.jobs;
  expect(reconcile.needs).toBe("fetch");
  expect(reconcile.permissions).toEqual({ contents: "read" });
  expect(reconcile.if).toContain("needs.fetch.outputs.revision != ''");
  const revision = fetch.steps.findIndex(s => s.id === "revision");
  const push = fetch.steps.findIndex(s => s.run?.includes("git push origin"));
  expect(push).toBeGreaterThan(-1);
  expect(revision).toBeGreaterThan(push);
  expect(fetch.steps[revision].if).toContain("dry_run != 'true'");
  expect(fetch.steps[revision].run).toContain("git rev-parse HEAD");
  expect(fetch.outputs.revision).toContain("steps.revision.outputs.sha");
  expect(reconcile.steps[0].with?.ref).toBe("${{ needs.fetch.outputs.revision }}");
  const name = reconcile.steps.at(-1)?.with?.["artifact-name"];
  expect(name).toContain("github.run_id");
  expect(name).toContain("github.run_attempt");
});

it("reproduce lunes, jueves y reintento sin sobrescribir la revisión anterior", () => {
  const command = workflow.jobs.reconcile.steps.find(s => s.id === "report")!.run!;
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "gsc-reconcile-"));
  try {
    fs.mkdirSync(path.join(root, "scripts"));
    fs.copyFileSync("scripts/build-weekly-search-report.mjs", path.join(root, "scripts/build-weekly-search-report.mjs"));
    for (const folder of ["scripts/lib", "docs"]) {
      fs.symlinkSync(path.resolve(folder), path.join(root, folder), "dir");
    }
    const dir = path.join(root, "output/operations/data-signals/gsc");
    fs.mkdirSync(dir, { recursive: true });
    const week = "2026-W16";
    function capture(label: string, start: number, days: number) {
      const date = (i: number) => "2026-04-" + String(start + i).padStart(2, "0");
      for (const kind of ["pages", "queries"]) {
        fs.writeFileSync(path.join(dir, label + "-" + kind + ".json"), JSON.stringify({
          week: label, source: "gsc", schemaVersion: 1, data: [],
          window: { from: date(0), to: date(6) },
          fetchedAt: "2026-04-23T00:00:00Z",
          propertyDaily: kind === "pages" ? Array.from({ length: days }, (_, i) => ({
            date: date(i), clicks: 1, impressions: 10,
          })) : undefined,
        }));
      }
    }
    capture("2026-W15", 6, 7);
    function run(id: string, days: number) {
      capture(week, 13, days);
      const out = path.join(root, id, week);
      execFileSync("bash", ["-ec", command], {
        cwd: root,
        env: { ...process.env, WEEK: week, REPORT_DIR: out, REVISION: id.repeat(40),
          GITHUB_STEP_SUMMARY: path.join(root, id + ".md") },
      });
      return path.join(out, "weekly-search-scorecard.json");
    }
    const read = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));
    const monday = run("1", 6);
    const thursday = run("2", 7);
    expect(read(monday).comparison.status).toBe("unavailable");
    expect(read(thursday).comparison.status).toBe("available");
    expect(read(run("3", 7)).comparison).toEqual(read(thursday).comparison);
    expect(fs.readFileSync(path.join(root, "2.md"), "utf8")).toContain("2".repeat(40));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
