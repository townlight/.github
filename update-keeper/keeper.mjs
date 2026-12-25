// Update keeper: merges Dependabot pull requests when every test is green,
// and opens an issue for the owner when a test fails. See README.md here.
import { pathToFileURL } from "node:url";

const GOOD = new Set(["success", "skipped", "neutral"]);
const BOTS = new Set(["dependabot[bot]", "github-actions[bot]"]);
export const LABEL = "update-alert";
const DAY = 24 * 60 * 60 * 1000;

/**
 * Decide what to do with one pull request. Pure: no network.
 * action: wait | person | alert | test | update | merge
 */
export function decide({ pr, checks, commitAuthors, required, dispatched, now = Date.now() }) {
  const live = checks.filter((c) => c.conclusion !== "cancelled" && c.conclusion !== "stale");
  const failed = live.filter((c) => c.status === "completed" && !GOOD.has(c.conclusion));
  if (failed.length) {
    return { action: "alert", reason: "failed", names: [...new Set(failed.map((c) => c.name))].sort() };
  }
  if (live.some((c) => c.status !== "completed")) return { action: "wait", reason: "tests are running" };
  if (commitAuthors.some((a) => !BOTS.has(a))) {
    return { action: "person", reason: "a person added a commit, so a person merges it" };
  }
  const missing = required.filter((name) => !live.some((c) => c.name === name));
  const tested = live.some((c) => required.includes(c.name) && c.conclusion === "success");
  if (missing.length || !tested) {
    if (!dispatched) return { action: "test", reason: "a required test did not run" };
    return { action: "alert", reason: "untested", names: missing.length ? missing : required };
  }
  if (pr.mergeable_state === "behind") return { action: "update", reason: "the branch is behind" };
  if (["clean", "unstable", "has_hooks"].includes(pr.mergeable_state)) return { action: "merge", reason: "all tests are green" };
  // Dependabot repairs conflicts itself. Tell the owner only if it did not within a day.
  if (now - Date.parse(pr.updated_at) > DAY) return { action: "alert", reason: "stuck", names: [pr.mergeable_state] };
  return { action: "wait", reason: `GitHub reports "${pr.mergeable_state}"` };
}

const EXPLAIN = {
  failed: "A test failed. The update was NOT merged.",
  untested: "A required test did not run. The update was NOT merged.",
  stuck: "The update cannot be merged, and Dependabot did not repair it within a day.",
  refused: "All tests are green, but GitHub refused the merge or the branch update.",
};

export function alertText({ owner, pr, reason, names, runUrl }) {
  return {
    title: `Update PR #${pr.number} needs you: ${pr.title}`.slice(0, 250),
    marker: `<!-- update-keeper pr=${pr.number} sha=${pr.head.sha} reason=${reason} -->`,
    body: [
      `@${owner} ${EXPLAIN[reason]}`,
      "",
      `- Pull request: #${pr.number}`,
      `- What: ${names.map((n) => `\`${String(n).replaceAll("`", "'")}\``).join(", ")}`,
      `- Tests: ${pr.html_url}/checks`,
      `- This check: ${runUrl}`,
      "",
      "This issue closes by itself when the pull request is merged or closed.",
    ].join("\n"),
  };
}

function client(token, repo) {
  const base = `https://api.github.com/repos/${repo}`;
  async function call(method, path, body) {
    const res = await fetch(path.startsWith("https:") ? path : base + path, {
      method,
      headers: {
        authorization: `Bearer ${token}`,
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        "user-agent": "update-keeper",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) {
      const error = new Error(`${method} ${path}: ${res.status} ${data?.message ?? ""}`);
      error.status = res.status;
      throw error;
    }
    return data;
  }
  async function all(path, pick = (d) => d) {
    const out = [];
    for (let page = 1; ; page += 1) {
      const items = pick(await call("GET", `${path}${path.includes("?") ? "&" : "?"}per_page=100&page=${page}`));
      out.push(...items);
      if (items.length < 100) return out;
    }
  }
  return { call, all };
}

export async function run({ api, repo, owner, required, dispatch, runUrl, dryRun = false, log = console.log, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) }) {
  const { call, all } = api;
  const base = (await call("GET", "")).default_branch;
  const isUpdate = (p) => p.user.login === "dependabot[bot]" && p.head.repo?.full_name === repo && p.base.ref === base && !p.draft;
  const open = (await all("/pulls?state=open&sort=created&direction=asc")).filter(isUpdate);
  const issues = (await all(`/issues?state=open&labels=${LABEL}`)).filter((i) => !i.pull_request && i.user.login === "github-actions[bot]");
  const issueFor = (n) => issues.find((i) => i.body?.includes(`<!-- update-keeper pr=${n} `));

  async function detail(n) {
    for (let i = 0; ; i += 1) {
      const pr = await call("GET", `/pulls/${n}`);
      if (pr.mergeable_state !== "unknown" || i === 5) return pr;
      await sleep(3000);
    }
  }
  async function alert(pr, reason, names) {
    const { title, marker, body } = alertText({ owner, pr, reason, names, runUrl });
    const old = issueFor(pr.number);
    if (old?.body.includes(marker)) return log(`#${pr.number}: already reported`);
    if (dryRun) return log(`#${pr.number}: would alert (${reason}: ${names})`);
    if (old) {
      await call("PATCH", `/issues/${old.number}`, { title, body: `${body}\n\n${marker}` });
      await call("POST", `/issues/${old.number}/comments`, { body });
      return undefined;
    }
    try {
      await call("POST", "/labels", { name: LABEL, color: "b60205", description: "An automatic update needs a person" });
    } catch (error) {
      if (error.status !== 422) throw error; // 422: the label exists
    }
    return call("POST", "/issues", { title, body: `${body}\n\n${marker}`, labels: [LABEL], assignees: [owner] });
  }
  async function test(ref) {
    for (const file of dispatch) await call("POST", `/actions/workflows/${file}/dispatches`, { ref });
  }

  let updated = false;
  const errors = [];
  for (const { number } of open) {
    try {
      const pr = await detail(number);
      const sha = pr.head.sha;
      const checks = await all(`/commits/${sha}/check-runs?filter=latest`, (d) => d.check_runs);
      const commitAuthors = (await all(`/pulls/${number}/commits`)).map((c) => c.author?.login ?? "unknown");
      const dispatched = (await all(`/actions/runs?head_sha=${sha}&event=workflow_dispatch`, (d) => d.workflow_runs)).length > 0;
      const d = decide({ pr, checks, commitAuthors, required, dispatched });
      log(`#${number} ${sha.slice(0, 7)}: ${d.action} (${d.reason}${d.names ? `: ${d.names.join(", ")}` : ""})`);
      if (d.action === "alert") await alert(pr, d.reason, d.names);
      if (dryRun) continue;
      if (d.action === "test") await test(pr.head.ref);
      if (d.action === "merge" || (d.action === "update" && !updated)) {
        try {
          if (d.action === "merge") {
            await call("PUT", `/pulls/${number}/merge`, { merge_method: "squash", sha });
          } else {
            // One at a time: each merge makes the other branches old again.
            updated = true;
            await call("PUT", `/pulls/${number}/update-branch`, { expected_head_sha: sha });
            for (let i = 0; i < 20 && (await call("GET", `/pulls/${number}`)).head.sha === sha; i += 1) await sleep(3000);
            // GitHub starts no tests for a push made with this token, so start them here.
            await test(pr.head.ref);
          }
        } catch (error) {
          if (error.status === 409) log(`#${number}: changed meanwhile; the next run looks again`);
          else if ([403, 405, 422].includes(error.status)) await alert(pr, "refused", [error.message]);
          else throw error;
        }
      }
    } catch (error) {
      errors.push(`#${number}: ${error.message}`);
    }
  }

  for (const issue of issues) {
    const n = Number(/<!-- update-keeper pr=(\d+) /.exec(issue.body ?? "")?.[1]);
    if (!n || dryRun) continue;
    const pr = await call("GET", `/pulls/${n}`);
    if (pr.state !== "closed") continue;
    await call("POST", `/issues/${issue.number}/comments`, { body: `Pull request #${n} is ${pr.merged ? "merged" : "closed"}.` });
    await call("PATCH", `/issues/${issue.number}`, { state: "closed" });
  }
  if (errors.length) throw new Error(errors.join("\n"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const env = process.env;
  const list = (v) => v.split(",").map((s) => s.trim()).filter(Boolean);
  const required = list(env.REQUIRED ?? "");
  if (!required.length) throw new Error("REQUIRED is empty: name at least one required check.");
  await run({
    api: client(env.GH_TOKEN, env.GITHUB_REPOSITORY),
    repo: env.GITHUB_REPOSITORY,
    owner: env.ALERT_USER,
    required,
    dispatch: list(env.DISPATCH ?? ""),
    runUrl: `https://github.com/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`,
    dryRun: env.DRY_RUN === "true",
  });
}
