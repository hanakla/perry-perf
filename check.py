#!/usr/bin/env python3
"""Tests and measures a pull request of hanakla/perry on GitHub Actions.

  check.py run <fork PR> [--bench FILE]... [--program FILE]... [<option>=<value>]...
      Opens or updates the pull request of hanakla/perry-perf that stands for it, pinned to the
      present head of the fork's branch, and starts the checks. The options are in README.md.
  check.py wait <fork PR>
      Waits for the run of that pull request and prints its report.
  check.py report <fork PR> [<run>]
      Makes the report of a finished run again with the scripts of this checkout.
  check.py log <fork PR> <text>
      Prints the end of the log of the jobs whose name contains the text.
  check.py baseline
      Builds and tests the commit of `upstream-main` alone. After `upstream-main` moves, this runs
      before the pull requests do, so that their runs take the results of main instead of making them.
"""
import json, os, shutil, subprocess as sp, sys, tempfile, time

PERF, FORK = "hanakla/perry-perf", "hanakla/perry"


def run(*a, ok=False, **k):
    r = sp.run(a, capture_output=True, text=True, **k)
    if r.returncode and not ok:
        sys.exit(f"{' '.join(a)}\n{r.stderr.strip() or r.stdout.strip()}")
    return r.stdout.strip()


def api(path):
    return json.loads(run("gh", "api", path))


def perf_pr(number):
    prs = json.loads(run("gh", "pr", "list", "-R", PERF, "--head", f"pr-{number}", "--state", "open", "--json", "number,url,headRefOid"))
    return prs[0] if prs else None


def last_run(number, patient=False):
    pr = perf_pr(number) or sys.exit(f"no pull request for {number}; use `run` first")
    # A run is found by the commit that it reports to. It can wait hours for a runner.
    for _ in range(12 * 60 if patient else 1):
        for s in api(f"repos/{PERF}/commits/{pr['headRefOid']}/statuses"):
            return pr, s["target_url"].rsplit("/", 1)[1]
        time.sleep(60 if patient else 0)
    sys.exit(f"no run has started for {pr['url']}")


def start(number, args):
    options, files, it = {}, [], iter(args)
    for a in it:
        if a in ("--bench", "--program"):
            files.append((a.strip("-").replace("program", "programs"), next(it)))
        else:
            k, v = a.split("=", 1)
            options[k] = int(v) if v.isdigit() else v
    pr, branch = api(f"repos/{FORK}/pulls/{number}"), f"pr-{number}"
    # The API can lag behind a push.
    head = run("git", "ls-remote", f"https://github.com/{FORK}.git", f"refs/heads/{pr['head']['ref']}").split()[0]
    with tempfile.TemporaryDirectory() as work:
        git = lambda *a, ok=False: run("git", "-C", work, *a, ok=ok)
        run("git", "clone", "-q", f"https://github.com/{PERF}.git", work)
        if git("branch", "-r", "--list", f"origin/{branch}"):
            git("checkout", "-q", "-B", branch, f"origin/{branch}")
            git("merge", "-q", "--no-edit", "origin/main")  # a run takes its scripts from the branch
        else:
            git("checkout", "-q", "-B", branch, "origin/main")
        path = f"{work}/prs/{number}.json"
        os.makedirs(os.path.dirname(path), exist_ok=True)
        old = json.load(open(path)).get("options", {}) if os.path.exists(path) else {}
        with open(path, "w") as f:
            json.dump(dict(main=open(f"{work}/upstream-main").read().strip(), head=head, options={**old, **options}), f, indent=2, ensure_ascii=False)
            f.write("\n")
        for folder, name in files:
            os.makedirs(f"{work}/{folder}/{number}", exist_ok=True)
            shutil.copy(name, f"{work}/{folder}/{number}/")
        git("add", "-A")
        if git("status", "--porcelain"):
            git("commit", "-qm", f"test: check hanakla/perry pull request {number} at {head[:8]}\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>")
        elif perf_pr(number) and git("rev-parse", "HEAD") == git("rev-parse", f"origin/{branch}"):
            sys.exit(f"nothing changed since the last run: {perf_pr(number)['url']}")
        git("push", "-q", "origin", branch)
        ref = git("rev-parse", "HEAD")
    below = [q for q in api(f"repos/{FORK}/pulls?state=open&per_page=100") if q["head"]["ref"] == pr["base"]["ref"]]
    link = lambda n: f"[{FORK}#{n}](https://github.com/{FORK}/pull/{n})"
    body = f"""{link(number)}の試験と計測です。

> {pr['title']}

- 本家のmainに、このPRをマージした版をビルドします。
- 比べる相手は、{f"1つ下の{link(below[0]['number'])}です。" if below else '本家のmainです。'}
- 試すコミットは、`prs/{number}.json`に書いてあります。
- 結果は、このPRにコメントで付きます。
- このPRはマージしません。

🤖 Generated with [Claude Code](https://claude.com/claude-code)
"""
    if have := perf_pr(number):
        run("gh", "pr", "edit", have["url"], "--body", body)
        url = have["url"]
    else:
        url = run("gh", "pr", "create", "-R", PERF, "--base", "main", "--head", branch, "--title", f"PR{number}: {pr['title']}", "--body", body)
    # Every run is of `main`, because only the runs of `main` share their caches.
    run("gh", "workflow", "run", "check.yml", "-R", PERF, "--ref", "main", "-f", f"fork_pr={number}", "-f", f"pr={url.rsplit('/', 1)[1]}", "-f", f"ref={ref}")
    print(url, "at", head[:8])


def wait(number):
    pr, run_id = last_run(number, patient=True)
    while (r := api(f"repos/{PERF}/actions/runs/{run_id}"))["status"] != "completed":
        jobs = api(f"repos/{PERF}/actions/runs/{run_id}/jobs?per_page=100")["jobs"]
        rest = [j for j in jobs if not j["name"].startswith(("report", "release"))]
        # The report job is small but waits for a runner like any other. Its inputs are all there
        # once the other jobs have ended, so the report is made here instead.
        if len(rest) > 1 and all(j["status"] == "completed" for j in rest) and all(j["conclusion"] != "cancelled" for j in rest):
            print(r["html_url"], "the report job has no runner yet; this report is made here")
            return report(number, run_id)
        # Every session shares the 5000 requests an hour of one account; a wait asks twice in three minutes.
        time.sleep(180)
    print(r["html_url"], r["conclusion"])
    comments = [c["body"] for c in api(f"repos/{PERF}/issues/{pr['number']}/comments?per_page=100") if run_id in c["body"]]
    print(comments[-1] if comments else "the run left no report")


def report(number, run_id=None):
    run_id = run_id or last_run(number)[1]
    with tempfile.TemporaryDirectory() as work:
        run("gh", "run", "download", run_id, "-R", PERF, "-D", f"{work}/results")
        for d in os.listdir(f"{work}/results"):
            if ".tag-" in d:
                os.rename(f"{work}/results/{d}", f"{work}/results/{d.split('.tag-')[0]}")
        for name, artifact in json.load(open(f"{work}/results/plan/plan.json")).get("known", {}).items():
            with open(f"{work}/known.zip", "wb") as f:
                sp.run(["gh", "api", f"repos/{PERF}/actions/artifacts/{artifact}/zip"], check=True, stdout=f)
            shutil.unpack_archive(f"{work}/known.zip", f"{work}/results/{name}")
        print(run(sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "scripts/report.py"), cwd=work))


def log(number, text):
    _, run_id = last_run(number)
    for job in api(f"repos/{PERF}/actions/runs/{run_id}/jobs?per_page=100")["jobs"]:
        if text in job["name"]:
            print(f"== {job['name']}: {job['status']} {job['conclusion']}")
            print("\n".join(run("gh", "api", f"repos/{PERF}/actions/jobs/{job['id']}/logs", ok=True).splitlines()[-80:]))


def baseline():
    main = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "upstream-main")).read().strip()
    run("gh", "workflow", "run", "check.yml", "-R", PERF, "--ref", "main", "-f", "fork_pr=0", "-f", f"changes=main={main}..{main}",
        "-f", f"title=baseline of main {main[:8]}", "-f", 'options={"checks": "parity lint"}')
    print("started the baseline of", main[:8])


match sys.argv[1:]:
    case ["run", number, *args]:
        start(number, args)
    case ["wait", number]:
        wait(number)
    case ["report", number, *run_id]:
        report(number, *run_id)
    case ["log", number, text]:
        log(number, text)
    case ["baseline"]:
        baseline()
    case _:
        sys.exit(__doc__)
