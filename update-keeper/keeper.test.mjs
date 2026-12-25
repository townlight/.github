import assert from "node:assert/strict";
import { test } from "node:test";
import { decide, madeBy, run } from "./keeper.mjs";

const now = Date.parse("2026-01-02T00:00:00Z");
const ok = (name, conclusion = "success") => ({ name, status: "completed", conclusion, app: { id: 15368 } });
const untouched = (login) => ({ author: { login }, committer: { login: "web-flow" }, commit: { verification: { verified: true } } });
const base = {
  pr: { mergeable_state: "clean", updated_at: "2026-01-01T23:00:00Z" },
  checks: [ok("verify"), ok("CodeQL")],
  commitAuthors: ["dependabot[bot]"],
  required: ["verify"],
  dispatched: false,
  now,
};
const act = (change) => decide({ ...base, ...change }).action;

test("merges only when everything is green", () => {
  assert.equal(act({}), "merge");
  assert.equal(act({ checks: [ok("verify"), ok("other", "failure")] }), "alert");
  assert.equal(act({ checks: [ok("verify"), ok("other", "timed_out")] }), "alert");
  assert.equal(act({ checks: [ok("verify"), { name: "x", status: "in_progress", conclusion: null }] }), "wait");
});
test("reports a failure at once, while other tests still run", () => {
  const d = decide({ ...base, checks: [ok("verify", "failure"), { name: "x", status: "queued", conclusion: null }] });
  assert.deepEqual([d.action, d.names], ["alert", ["verify"]]);
});
test("one failed copy of a check is a failure", () => {
  assert.equal(act({ checks: [ok("verify"), ok("verify", "failure")] }), "alert");
});
test("a cancelled run counts as not run", () => {
  assert.equal(act({ checks: [ok("verify", "cancelled")] }), "test");
  assert.equal(act({ checks: [ok("verify", "cancelled"), ok("verify")] }), "merge");
});
test("never merges without a real required test", () => {
  assert.equal(act({ checks: [] }), "test");
  assert.equal(act({ checks: [ok("CodeQL")] }), "test");
  assert.equal(act({ checks: [ok("verify", "skipped")] }), "test");
  assert.equal(act({ checks: [ok("verify", "skipped")], dispatched: true }), "alert");
  assert.equal(act({ required: ["verify", "msi"], checks: [ok("verify"), ok("msi", "skipped")] }), "merge");
});
test("leaves a pull request alone after a person changed it", () => {
  assert.equal(act({ commitAuthors: ["dependabot[bot]", "someone"] }), "person");
  assert.equal(act({ commitAuthors: ["dependabot[bot]", "github-actions[bot]"] }), "merge");
});
test("a cancelled extra test blocks the merge", () => {
  assert.equal(act({ checks: [ok("verify"), ok("windows", "cancelled")] }), "test");
  assert.equal(act({ checks: [ok("verify"), ok("windows", "cancelled")], dispatched: true }), "alert");
  assert.equal(act({ checks: [ok("verify"), ok("windows", "action_required"), ok("windows")] }), "merge");
});
test("waits for a workflow run whose job has no check yet, but not for ever", () => {
  assert.equal(act({ runs: [{ name: "verify", status: "in_progress", run_started_at: "2026-01-01T23:50:00Z" }] }), "wait");
  assert.equal(act({ runs: [{ name: "verify", status: "queued", created_at: "2026-01-01T10:00:00Z" }] }), "alert");
  assert.equal(act({ runs: [{ name: "verify", status: "waiting" }, { name: "x", status: "completed" }] }), "merge");
});
test("a conflict after our own update is reported at once", () => {
  assert.equal(act({ pr: { ...base.pr, mergeable_state: "dirty" }, commitAuthors: ["dependabot[bot]", "github-actions[bot]"] }), "alert");
});
test("updates an old branch also where GitHub does not ask for it", () => {
  assert.equal(act({ behind: true }), "update");
});
test("reports its own green tests one time, then alerts", () => {
  const blocked = { pr: { ...base.pr, mergeable_state: "blocked" } };
  assert.equal(act(blocked), "wait");
  assert.equal(act({ ...blocked, dispatched: true }), "report");
  assert.equal(act({ ...blocked, dispatched: true, reported: true }), "alert");
  assert.equal(act({ ...blocked, dispatched: true, checks: [ok("verify", "failure")] }), "alert");
  assert.equal(act({ ...blocked, dispatched: true, commitAuthors: ["someone"] }), "person");
});
test("a check from another app never counts as our test", () => {
  const foreign = { ...ok("verify"), app: { id: 1 } };
  assert.equal(act({ checks: [foreign] }), "test");
  assert.equal(act({ checks: [foreign, ok("other")], dispatched: true }), "alert");
  assert.equal(act({ checks: [ok("verify"), { ...ok("scan", "failure"), app: { id: 1 } }] }), "alert");
});
test("a commit that a person amended counts as changed by hand", () => {
  assert.equal(madeBy(untouched("dependabot[bot]")), "dependabot[bot]");
  assert.equal(madeBy({ ...untouched("dependabot[bot]"), committer: { login: "someone" } }), "changed by hand");
  assert.equal(madeBy({ ...untouched("dependabot[bot]"), commit: { verification: { verified: false } } }), "changed by hand");
  assert.equal(act({ commitAuthors: ["changed by hand"] }), "person");
});
test("an old branch is updated before its missing tests start", () => {
  assert.equal(act({ checks: [], behind: true }), "update");
  assert.equal(act({ checks: [ok("verify", "failure")], behind: true }), "alert");
  assert.equal(act({ checks: [], behind: true, dispatched: true }), "update");
});
test("behind, conflict and stuck", () => {
  assert.equal(act({ pr: { ...base.pr, mergeable_state: "behind" } }), "update");
  assert.equal(act({ pr: { ...base.pr, mergeable_state: "dirty" } }), "wait");
  assert.equal(act({ pr: { mergeable_state: "dirty", updated_at: "2025-12-30T00:00:00Z" } }), "alert");
});

function fake({ prs, checks = {}, issues = [], fail = {}, runs = {}, statuses = [] }) {
  const calls = [];
  const call = async (method, path, body) => {
    calls.push([method, path, body]);
    if (fail[`${method} ${path}`]) throw Object.assign(new Error("refused"), { status: fail[`${method} ${path}`] });
    if (method === "PUT" && path.endsWith("/update-branch")) prs.find((p) => path.includes(`/${p.number}/`)).head.sha = "new";
    if (method === "GET" && path === "") return { default_branch: "main" };
    const pr = /^\/pulls\/(\d+)$/.exec(path);
    if (method === "GET" && pr) return structuredClone(prs.find((p) => p.number === Number(pr[1])));
    return {};
  };
  const all = async (path, pick = (d) => d) => {
    if (path.startsWith("/pulls?")) return structuredClone(prs.filter((p) => p.state === "open"));
    if (path.startsWith("/issues?")) return issues;
    if (path.includes("/check-runs")) return pick({ check_runs: checks[path.split("/")[2]] ?? [] });
    if (path.endsWith("/statuses")) return statuses;
    if (path.endsWith("/commits")) return [untouched("dependabot[bot]")];
    return pick({ workflow_runs: runs[/head_sha=(\w+)/.exec(path)?.[1]] ?? [] });
  };
  const go = (extra) => run({ maxMinutes: 0, api: { call, all }, repo: "o/r", owner: "boss", required: ["verify"], dispatch: ["verify.yml"], runUrl: "u", log: () => {}, sleep: async () => {}, ...extra });
  return { calls, go, writes: () => calls.filter(([m]) => m !== "GET").map(([m, p]) => `${m} ${p}`) };
}
const pull = (number, state = "clean", extra = {}) => ({
  number, title: "bump", html_url: "h", state: "open", updated_at: new Date().toISOString(), draft: false, mergeable_state: state,
  user: { login: "dependabot[bot]" }, base: { ref: "main" }, head: { sha: `s${number}`, ref: `dependabot/${number}`, repo: { full_name: "o/r" } }, ...extra,
});

test("merges the exact tested commit", async () => {
  const f = fake({ prs: [pull(1)], checks: { s1: [ok("verify")] } });
  await f.go();
  assert.deepEqual(f.calls.find(([m]) => m === "PUT"), ["PUT", "/pulls/1/merge", { merge_method: "squash", sha: "s1" }]);
});
test("reports only tests that passed on this commit, then merges", async () => {
  const statuses = [];
  const prs = [pull(1, "blocked")];
  const f = fake({ prs, statuses, checks: { s1: [ok("verify"), ok("msi", "skipped"), ok("extra")] }, runs: { s1: [{ name: "verify", event: "workflow_dispatch", status: "completed" }] } });
  await f.go({ required: ["verify", "msi"], maxMinutes: 3, sleep: async (ms) => { if (ms > 60000) prs[0].mergeable_state = "clean"; } });
  assert.deepEqual(f.writes(), ["POST /statuses/s1", "PUT /pulls/1/merge"]);
  assert.equal(f.calls.find(([, p]) => p === "/statuses/s1")[2].context, "verify");
});
test("a failed commit status is an alert and is never overwritten", async () => {
  const f = fake({ prs: [pull(1, "blocked")], checks: { s1: [ok("verify")] }, statuses: [{ context: "verify", state: "failure" }, { context: "verify", state: "success" }], runs: { s1: [{ name: "verify", event: "workflow_dispatch", status: "completed" }] } });
  await f.go();
  assert.ok(f.writes().includes("POST /issues"));
  assert.ok(!f.writes().some((w) => /statuses|merge/.test(w)));
});
test("a merge that stays blocked becomes an alert", async () => {
  const f = fake({ prs: [pull(1, "blocked")], checks: { s1: [ok("verify")] }, statuses: [{ context: "verify", state: "success" }], runs: { s1: [{ name: "verify", event: "workflow_dispatch", status: "completed" }] } });
  await f.go();
  assert.ok(f.writes().includes("POST /issues"));
  assert.ok(!f.writes().some((w) => w.includes("/merge")));
});
test("ignores people, forks, drafts and other branches", async () => {
  const f = fake({ prs: [
    pull(1, "clean", { user: { login: "someone" } }),
    pull(2, "clean", { head: { sha: "s2", ref: "x", repo: { full_name: "evil/r" } } }),
    pull(3, "clean", { draft: true }),
    pull(4, "clean", { base: { ref: "other" } }),
  ], checks: { s1: [ok("verify")], s2: [ok("verify")], s3: [ok("verify")], s4: [ok("verify")] } });
  await f.go();
  assert.deepEqual(f.writes(), []);
});
test("updates one old branch per run and starts its tests", async () => {
  const f = fake({ prs: [pull(1, "behind"), pull(2, "behind")], checks: { s1: [ok("verify")], s2: [ok("verify")] } });
  await f.go();
  assert.deepEqual(f.writes(), ["PUT /pulls/1/update-branch", "POST /actions/workflows/verify.yml/dispatches"]);
});
test("a failure opens one issue that names the owner, and no second one", async () => {
  const f = fake({ prs: [pull(1)], checks: { s1: [ok("verify", "failure")] } });
  await f.go();
  const [, , issue] = f.calls.find(([m, p]) => m === "POST" && p === "/issues");
  assert.match(issue.body, /^@boss A test failed/);
  assert.deepEqual(issue.assignees, ["boss"]);
  const again = fake({ prs: [pull(1)], checks: { s1: [ok("verify", "failure")] }, issues: [{ number: 9, user: { login: "github-actions[bot]" }, body: issue.body }] });
  await again.go();
  assert.deepEqual(again.writes(), []);
});
test("a refused merge becomes an alert", async () => {
  const f = fake({ prs: [pull(1)], checks: { s1: [ok("verify")] }, fail: { "PUT /pulls/1/merge": 403 } });
  await f.go();
  assert.ok(f.writes().includes("POST /issues"));
});
test("closes the alert when the pull request is closed", async () => {
  const f = fake({ prs: [pull(1, "clean", { state: "closed", merged: true })], issues: [{ number: 9, user: { login: "github-actions[bot]" }, body: "<!-- update-keeper pr=1 sha=s1 reason=failed -->" }] });
  await f.go();
  assert.deepEqual(f.writes(), ["POST /issues/9/comments", "PATCH /issues/9"]);
});
test("one broken pull request does not stop the next one", async () => {
  const f = fake({ prs: [pull(1), pull(2)], checks: { s1: [ok("verify")], s2: [ok("verify")] }, fail: { "GET /pulls/1": 500 } });
  await assert.rejects(f.go(), /#1/);
  assert.ok(f.writes().includes("PUT /pulls/2/merge"));
});
test("a refused update does not block the next branch", async () => {
  const f = fake({ prs: [pull(1, "behind"), pull(2, "behind")], checks: { s1: [ok("verify")], s2: [ok("verify")] }, fail: { "PUT /pulls/1/update-branch": 422 } });
  await f.go();
  assert.ok(f.writes().includes("POST /issues"));
  assert.ok(f.writes().includes("PUT /pulls/2/update-branch"));
});
test("a test that cannot start is reported", async () => {
  const f = fake({ prs: [pull(1)], fail: { "POST /actions/workflows/verify.yml/dispatches": 422 } });
  await f.go();
  assert.ok(f.writes().includes("POST /issues"));
});
test("stays after an update, then merges when its tests are green", async () => {
  const checks = { s1: [ok("verify")] };
  const runs = {};
  const prs = [pull(1, "behind")];
  const f = fake({ prs, checks, runs });
  let naps = 0;
  await f.go({ maxMinutes: 30, sleep: async (ms) => {
    if (ms < 60000) return;
    naps += 1;
    runs.new = [{ name: "verify", event: "workflow_dispatch", status: naps === 1 ? "in_progress" : "completed" }];
    if (naps === 2) { checks.new = [ok("verify")]; prs[0].mergeable_state = "clean"; }
  } });
  assert.equal(naps, 2);
  assert.deepEqual(f.writes(), ["PUT /pulls/1/update-branch", "POST /actions/workflows/verify.yml/dispatches", "PUT /pulls/1/merge"]);
  assert.equal(f.calls.find(([, p]) => p === "/pulls/1/merge")[2].sha, "new");
});
