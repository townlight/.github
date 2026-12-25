// Update keeper: merges Dependabot pull requests when every test is green,
// and opens an issue for the owner when a test fails. See README.md here.
import { pathToFileURL } from "node:url";

const GOOD = new Set(["success", "skipped", "neutral"]);
const BOTS = new Set(["dependabot[bot]", "github-actions[bot]"]);
export const LABEL = "update-alert";
// GitHub Actions. A check with the same name from another app does not count as our test.
const ACTIONS_APP = 15368;
const DAY = 24 * 60 * 60 * 1000;

const NOT_RUN = new Set(["cancelled", "stale", "action_required"]);
const RUN_LIMIT = DAY / 4;

const ours = (c) => c.app?.id === ACTIONS_APP;

/** Who made a commit. Only GitHub itself signs an untouched commit, so an amended one counts as a person. */
export function madeBy(c) {
  const untouched = c.committer?.login === "web-flow" && c.commit?.verification?.verified === true;
  return untouched ? (c.author?.login ?? "unknown") : "changed by hand";
}

/**
 * Decide what to do with one pull request. Pure: no network.
 * runs = workflow runs for the same commit: a job that has not started yet has no check.
 * denied = names of commit statuses that say "failure".
 * reported = this program already told GitHub that these tests passed.
 * action: wait | person | alert | test | update | report | merge
 */
export function decide({ pr, checks, runs = [], commitAuthors, required, dispatched, reported = false, denied = [], behind = false, now = Date.now() }) {
  const done = checks.filter((c) => c.status === "completed");
  const live = done.filter((c) => !NOT_RUN.has(c.conclusion));
  const failed = [...live.filter((c) => !GOOD.has(c.conclusion)), ...denied.map((name) => ({ name }))];
  if (failed.length) {
    return { action: "alert", reason: "failed", names: [...new Set(failed.map((c) => c.name))].sort() };
  }
  // "waiting" = GitHub wants an approval for a run that this program does not need.
  const running = [...checks, ...runs].filter((c) => !["completed", "waiting"].includes(c.status));
  if (running.length) {
    const old = running.filter((c) => now - Date.parse(c.started_at ?? c.run_started_at ?? c.created_at ?? new Date(now).toISOString()) > RUN_LIMIT);
    if (old.length) return { action: "alert", reason: "hanging", names: [...new Set(old.map((c) => c.name))].sort() };
    return { action: "wait", reason: "tests are running" };
  }
  if (commitAuthors.some((a) => !BOTS.has(a))) {
    return { action: "person", reason: "a person added a commit, so a person merges it" };
  }
  // Every check that was cancelled must have another, finished copy.
  const wanted = new Set([...required, ...done.filter((c) => NOT_RUN.has(c.conclusion)).map((c) => c.name)]);
  const missing = [...wanted].filter((name) => !live.some((c) => c.name === name && (ours(c) || !required.includes(name)))).sort();
  const tested = live.some((c) => ours(c) && required.includes(c.name) && c.conclusion === "success");
  const old = pr.mergeable_state === "behind" || (behind && pr.mergeable_state !== "dirty");
  if (missing.length || !tested) {
    // An old branch can lack a test that main has now. Bring it up to date first.
    if (old) return { action: "update", reason: "the branch is behind" };
    if (!dispatched) return { action: "test", reason: "a required test did not run" };
    return { action: "alert", reason: "untested", names: missing.length ? missing : required };
  }
  if (pr.mergeable_state === "dirty" && commitAuthors.includes("github-actions[bot]")) {
    return { action: "alert", reason: "conflict", names: [pr.head?.ref ?? "conflict"] };
  }
  if (old) return { action: "update", reason: "the branch is behind" };
  if (["clean", "unstable", "has_hooks"].includes(pr.mergeable_state)) return { action: "merge", reason: "all tests are green" };
  // GitHub does not count tests that this program started. So it reports the ones that passed.
  if (pr.mergeable_state === "blocked" && dispatched) {
    if (!reported) return { action: "report", reason: "GitHub does not count the tests yet" };
    return { action: "alert", reason: "blocked", names: required };
  }
  // Dependabot repairs conflicts itself. Tell the owner only if it did not within a day.
  if (now - Date.parse(pr.updated_at) > DAY) return { action: "alert", reason: "stuck", names: [pr.mergeable_state] };
  return { action: "wait", reason: `GitHub reports "${pr.mergeable_state}"` };
}

const EXPLAIN = {
  failed: "A test failed. The update was NOT merged.",
  untested: "A required test did not run. The update was NOT merged.",
  hanging: "A test has been running for more than 6 hours. The update was NOT merged.",
  conflict: "The update conflicts with the main branch. Write this comment on the pull request: @dependabot recreate",
  stuck: "The update cannot be merged, and nothing repaired it within a day.",
  blocked: "All tests are green, but GitHub still blocks the merge.",
  refused: "GitHub refused a step: the start of the tests, the branch update or the merge. The update was NOT merged.",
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

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * GitHub may send no event when tests end that this program started itself.
 * So after it starts tests it stays and looks again until they end.
 */
export async function run({ maxMinutes = 110, ...options }) {
  const sleep = options.sleep ?? pause;
  for (let minutes = 0; ; minutes += 3) {
    const { testing } = await pass({ ...options, sleep });
    if (!testing || options.dryRun || minutes >= maxMinutes) return;
    await sleep(3 * 60 * 1000);
  }
}

async function pass({ api, repo, owner, required, dispatch, runUrl, dryRun = false, log = console.log, sleep }) {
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
  // Only tests that really ran and passed on this exact commit. A skipped one is not reported.
  const passed = (checks) => required.filter((name) => checks.some((c) => ours(c) && c.name === name && c.conclusion === "success"));

  let updated = false;
  let testing = false;
  const errors = [];
  for (const { number } of open) {
    try {
      const pr = await detail(number);
      const sha = pr.head.sha;
      const checks = await all(`/commits/${sha}/check-runs?filter=latest`, (d) => d.check_runs);
      const commitAuthors = (await all(`/pulls/${number}/commits`)).map(madeBy);
      const runs = await all(`/actions/runs?head_sha=${sha}`, (d) => d.workflow_runs);
      const dispatched = runs.some((r) => r.event === "workflow_dispatch");
      // Newest first, so the first one of each name is the one that counts.
      const statuses = (await all(`/commits/${sha}/statuses`)).filter((s, i, list) => list.findIndex((o) => o.context === s.context) === i);
      const denied = statuses.filter((s) => ["failure", "error"].includes(s.state)).map((s) => s.context);
      const reported = passed(checks).every((name) => statuses.some((s) => s.context === name && s.state === "success"));
      // A repository without strict protection never reports "behind", so compare the branches.
      const behind = (await call("GET", `/compare/${base}...${sha}?per_page=1`)).behind_by > 0;
      const d = decide({ pr, checks, runs, commitAuthors, required, dispatched, reported, denied, behind });
      log(`#${number} ${sha.slice(0, 7)}: ${d.action} (${d.reason}${d.names ? `: ${d.names.join(", ")}` : ""})`);
      if (d.action === "alert") await alert(pr, d.reason, d.names);
      if (dryRun) continue;
      if (d.action === "wait" && dispatched) testing = true;
      if (["test", "merge", "report"].includes(d.action) || (d.action === "update" && !updated)) {
        try {
          if (d.action === "test") {
            await test(pr.head.ref);
            testing = true;
          } else if (d.action === "report") {
            for (const name of passed(checks)) {
              const { html_url: url } = checks.find((c) => ours(c) && c.name === name && c.conclusion === "success");
              await call("POST", `/statuses/${sha}`, { state: "success", context: name, target_url: url, description: "Passed on this commit (started by the update keeper)" });
            }
            testing = true;
          } else if (d.action === "merge") {
            await call("PUT", `/pulls/${number}/merge`, { merge_method: "squash", sha });
          } else {
            // One at a time: each merge makes the other branches old again.
            await call("PUT", `/pulls/${number}/update-branch`, { expected_head_sha: sha });
            updated = true;
            for (let i = 0; i < 20 && (await call("GET", `/pulls/${number}`)).head.sha === sha; i += 1) await sleep(3000);
            // GitHub starts no usable tests for a push made with this token, so start them here.
            await test(pr.head.ref);
            testing = true;
          }
        } catch (error) {
          const changed = error.status === 409 || (error.status === 422 && (await call("GET", `/pulls/${number}`)).head.sha !== sha);
          if (changed) log(`#${number}: changed meanwhile; the next run looks again`);
          else if ([403, 404, 405, 422].includes(error.status)) await alert(pr, "refused", [error.message]);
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
  return { testing };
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
