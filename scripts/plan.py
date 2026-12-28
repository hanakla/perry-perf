"""Resolves the pull requests of a run to commits, and writes the matrix of every job."""
import hashlib, json, os, re, subprocess as sp

UPSTREAM, FORK = "PerryTS/perry", "hanakla/perry"
CASE = re.compile(r"tests/parity/(?!.*(/_|fixtures/|snapshots/)).*\.(ts|cts|mts|js|cjs|mjs|tsx)$")


def out(*a):
    return sp.run(a, check=True, capture_output=True, text=True).stdout.strip()


def git(*a):
    return out("git", "-C", "perry", *a)


out("git", "clone", "-q", "--filter=blob:none", "--no-checkout", f"https://github.com/{UPSTREAM}.git", "perry")
git("remote", "add", "fork", f"https://github.com/{FORK}.git")
git("fetch", "-q", "--filter=blob:none", "fork")
CHECKS = "units cases parity lint bench"
# A run tests the changed cases and measures. The whole of the checks is named for the run that a review reads.
DEFAULTS = dict(checks="cases bench", parity="language typescript", shards=6, os="ubuntu-24.04-arm", bench_os="ubuntu-24.04-arm", rounds=15, ir="", bench="", ir_count="")
wanted = os.environ["CHANGES"].split()
if not wanted:
    names = out("git", "diff", "--name-only", "--diff-filter=AMR", "origin/main...HEAD").splitlines()
    wanted = sorted({n for f in names for n in re.findall(r"^(?:prs/(?=\d+\.json)|bench/|programs/)(\d+)", f)})
if not wanted:
    raise SystemExit("this pull request holds no prs/<number>.json")
files = {n: json.load(open(f"prs/{n}.json")) for n in wanted if n.isdigit() and os.path.exists(f"prs/{n}.json")}
options = {**DEFAULTS, **(next(iter(files.values())).get("options", {}) if len(files) == 1 else {}), **json.loads(os.environ["OPTIONS"] or "{}")}
if set(options) != set(DEFAULTS):
    raise SystemExit(f"unknown options: {sorted(set(options) - set(DEFAULTS))}")
checks = options["checks"].split()
if set(checks) - set(CHECKS.split()):
    raise SystemExit(f"unknown checks: {options['checks']}")


def version(main, change):
    """What a job checks out: the main of PerryTS/perry with one commit of the fork merged into it."""
    if change == git("merge-base", main, change):
        return dict(id=main[:10], main=main, change="")
    return dict(id=f"{main[:10]}-{change[:10]}", main=main, change=change)


RUNNERS = {"ubuntu-24.04": "linux-x64", "ubuntu-24.04-arm": "linux-arm64", "macos-15": "macos-arm64"}
open_prs = {q["head"]["ref"]: q["number"] for q in json.loads(out("gh", "api", f"repos/{FORK}/pulls?state=open&per_page=100"))}
changes = []
for item in wanted:
    pin = files.get(item, {})
    if item.isdigit():
        pr = json.loads(out("gh", "api", f"repos/{FORK}/pulls/{item}"))
        # The file pins the commits, so that a run says what it tested.
        name, title, head, base = f"pr{item}", pr["title"], pin.get("head", pr["head"]["sha"]), f"fork/{pr['base']['ref']}"
        label, below = f"#{item}", f"#{open_prs[pr['base']['ref']]}" if pr["base"]["ref"] in open_prs else name
    else:
        name, refs = item.split("=", 1)
        label = below = f"#{os.environ['FORK_PR']} {name}"
        head, base = (r if re.fullmatch(r"[0-9a-f]{7,40}", r) else f"fork/{r}" for r in refs.split(".."))
        title = name
    main, head = git("rev-parse", pin.get("main", open("upstream-main").read().strip())), git("rev-parse", head)
    # The parent of a stacked pull request is its base.
    base = git("merge-base", base, head)
    # A branch that stands on a newer main than its base branch is compared with that main:
    # the commits of PerryTS/perry between the two are not its changes.
    on_main = git("merge-base", main, head)
    if sp.run(["git", "-C", "perry", "merge-base", "--is-ancestor", base, on_main]).returncode == 0:
        base = on_main
    paths = git("diff", "--name-only", "--diff-filter=AMR", base, head).splitlines()
    crates = sorted({m[1] for f in paths if (m := re.match(r"crates/([^/]+)/(src|tests|build)", f))})
    cases = [f for f in paths if CASE.match(f)]
    suites = sorted(f"{m[1]}--{m[2]}" for f in paths if (m := re.fullmatch(r"crates/([^/]+)/tests/([^/]+)\.rs", f)))
    bench = sorted(os.listdir(f"bench/{item}")) if os.path.isdir(f"bench/{item}") else []
    extra = [f".perf/programs/{item}/{f}" for f in sorted(os.listdir(f"programs/{item}"))] if os.path.isdir(f"programs/{item}") else []
    merge = sp.run(["git", "-C", "perry", "merge-tree", "--write-tree", "--name-only", "--no-messages", main, head], capture_output=True, text=True)
    conflicts = merge.stdout.split("\n")[1:-1] if merge.returncode else []
    stdlib_changed = any(p.startswith(("crates/perry-stdlib/", "crates/perry-runtime/", "crates/perry-abi/", "Cargo.toml", "Cargo.lock")) for p in paths)
    changes.append(dict(name=name, title=title, main=version(main, main), base=version(main, base), head=version(main, head),
                        commit=head, label=label, below=below, crates=crates, suites=suites, cases=cases, extra=extra, bench=bench, conflicts=conflicts, stdlib_changed=stdlib_changed))

shards, run_os, bench_os = options["shards"], options["os"], options["bench_os"]
# A result is taken from an earlier run only if that run made it the same way: the tag is part of its artifact's name.
tag = lambda *made: hashlib.sha1(" ".join(map(str, made)).encode()).hexdigest()[:8]
builds, instr_builds, units, parity, lint = {}, {}, {}, {}, {}
testable = [c for c in changes if not c["conflicts"]]
for c in testable:
    sides = (c["head"], c["base"])
    # The name of a job says which pull request it is of; a commit can have a job for each of two.
    who = {c["main"]["id"]: "main (baseline)", c["base"]["id"]: f"{c['below']} (baseline)" if c["base"]["change"] else "main (baseline)", c["head"]["id"]: c["label"]}
    def add_build(runner, parts, profile, *versions):
        for v in versions:
            for part in parts:
                target = instr_builds if part == "instr" else builds
                key = (v["id"], runner, part)
                need_stdlib = (v["change"] == "") or c["stdlib_changed"]
                prev = target.get(key)
                # `prod` (full LTO for bench) upgrades `fast` (test-only); `need_stdlib` is OR'd across consumers.
                eff_profile = "prod" if (profile == "prod" or (prev and prev["profile"] == "prod")) else "fast"
                eff_stdlib = need_stdlib or bool(prev and prev["stdlib"])
                target[key] = dict(
                    **v,
                    main_id=c["main"]["id"],
                    os=runner,
                    part=part,
                    profile=eff_profile,
                    stdlib=eff_stdlib,
                    title=f"{'build-gc' if part == 'instr' else 'build'} | {who[v['id']]} | {RUNNERS[runner]}",
                )
    if "units" in checks:
        units.update({(s["id"], k): dict(**s, crate=k, family=k.split("--")[0], tag=tag(run_os), title=f"{'tests' if '--' in k else 'units'} | {who[s['id']]} | {k.split('--')[-1]}") for s in sides for k in c["crates"] + c["suites"]})
    if "lint" in checks:
        lint.update({s["id"]: dict(**s, title=f"lint | {who[s['id']]}") for s in sides})
    if "cases" in checks and c["cases"] + c["extra"]:
        add_build(run_os, ("plain",), "fast", *sides)
        # Only the forced collections of the head's cases use the runtime with the GC instruments.
        add_build(run_os, ("instr",), "fast", c["head"])
    if "parity" in checks:
        selectors = options["parity"]
        if selectors == "changed":
            selectors = " ".join(sorted({"/".join(f.split("/")[2:4]) for f in c["cases"]}))
        if selectors:
            # Some parity cases compile against the runtime with the GC instruments, on the base as on the head.
            add_build(run_os, ("plain", "instr"), "fast", *sides)
            for s in sides:
                parity.update({(s["id"], i): dict(**s, index=i, shard=f"{i}/{shards}", selectors=selectors, count=options["ir_count"], tag=tag(run_os, selectors, shards, "instr", *filter(None, [options["ir_count"]])), title=f"parity | {who[s['id']]} | {i}/{shards}") for i in range(1, shards + 1)})
    if "bench" in checks and c["bench"]:
        add_build(bench_os, ("plain",), "prod", *sides, c["main"])

# A run of the main alone is the baseline of that main. It also builds the compiler that the measurements compare with.
baseline = changes[0]["main"]["id"] if all(c["head"]["id"] == c["main"]["id"] for c in changes) else ""
if baseline:
    for c in testable:
        builds[(c["main"]["id"], bench_os, "plain")] = dict(
            **c["main"], main_id=c["main"]["id"], os=bench_os, part="plain", profile="prod", stdlib=True,
            title=f"build | main (baseline) | {RUNNERS[bench_os]}",
        )


def caches():
    keys, page = set(), 1
    while found := json.loads(out("gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/caches?per_page=100&page={page}"))["actions_caches"]:
        keys |= {c["key"] for c in found}
        page += 1
    return keys


# A result that an earlier run has made is taken from its artifact: no job starts for it.
# The cache says that the job finished; an artifact alone can be of a job that did not.
finished, known = caches(), {}


def active_runs():
    runs = f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/runs?per_page=100&status="
    return [r["display_title"] for status in ("queued", "in_progress") for r in json.loads(out("gh", "api", runs + status))["workflow_runs"]]


# While the baseline of a main runs, a run on that main stops here and uses no runner.
# The baseline starts it again when it ends, and then the results of main are there to take.
for main in sorted({c["main"]["main"] for c in changes} if not baseline else ()):
    if f"baseline-v1-{main[:10]}" not in finished and any(f"baseline of main {main[:8]}" in t for t in active_runs()):
        with open(os.environ["GITHUB_OUTPUT"], "a") as f:
            f.write(f"parked={main[:10]}\n")
        raise SystemExit(f"waiting for the baseline of main {main[:8]}; this run starts again when it ends")
for jobs, key, name in (
    (units, lambda j: f"units-v1-{run_os}-{j['id']}-{j['crate']}", lambda j: f"result-units-{j['id']}-{j['crate']}"),
    (lint, lambda j: f"lint-v1-{j['id']}", lambda j: f"result-lint-{j['id']}"),
    (parity, lambda j: f"parity-v4-{run_os}-{j['id']}-{j['shard']}-{j['selectors']}" + (f"-ir-{j['tag']}" if j["count"] else ""), lambda j: f"result-parity-{j['id']}-{j['index']}"),
):
    for k, job in list(jobs.items()):
        if key(job) not in finished:
            continue
        stored = name(job) + (f".tag-{job['tag']}" if "tag" in job else "")
        artifacts = json.loads(out("gh", "api", f"repos/{os.environ['GITHUB_REPOSITORY']}/actions/artifacts?per_page=1&name={stored}"))["artifacts"]
        if artifacts and not artifacts[0]["expired"]:
            known[name(job)] = artifacts[0]["id"]
            del jobs[k]

both = lambda c: dict(name=c["name"], **c["head"], head_id=c["head"]["id"], base_id=c["base"]["id"], main_id=c["main"]["id"])
matrices = dict(
    builds=list(builds.values()), instr_builds=list(instr_builds.values()),
    units=list(units.values()), parity=list(parity.values()), lint=list(lint.values()),
    cases=[dict(**both(c), title=f"cases | {c['label']}", cases=" ".join(c["cases"] + c["extra"])) for c in testable if "cases" in checks and c["cases"] + c["extra"]],
    bench=[dict(**both(c), title=f"bench | {c['label']}") for c in testable if "bench" in checks and c["bench"]],
)
json.dump(dict(changes=changes, checks=checks, known=known), open("plan.json", "w"), indent=1)
with open(os.environ["GITHUB_OUTPUT"], "a") as f:
    for k, v in matrices.items():
        f.write(f"{k}={json.dumps(v)}\n")
        print(k, len(v))
    print("known", len(known))
    f.write(f"baseline={baseline}\n")
    # `bench` is the matrix of the measurement above; the programs that the options pick have a name of their own.
    f.write(f"bench_programs={options['bench']}\n")
    for k in ("os", "bench_os", "rounds", "ir"):
        f.write(f"{k}={options[k]}\n")
print(json.dumps(changes, indent=1))
