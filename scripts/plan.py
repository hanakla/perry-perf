"""Resolves the pull requests of a run to commits, and writes the matrix of every job."""
import json, os, re, subprocess as sp

REPO = "hanakla/perry"
CASE = re.compile(r"tests/parity/(?!.*(/_|fixtures/|snapshots/)).*\.(ts|cts|mts|js|cjs|mjs|tsx)$")


def out(*a):
    return sp.run(a, check=True, capture_output=True, text=True).stdout.strip()


def git(*a):
    return out("git", "-C", "perry", *a)


out("git", "clone", "-q", "--filter=blob:none", "--no-checkout", f"https://github.com/{REPO}.git", "perry")
DEFAULTS = dict(checks="units cases parity lint bench", parity="language typescript", shards=6, os="ubuntu-24.04", bench_os="macos-15", rounds=15, ir="")
wanted = os.environ["CHANGES"].split()
if not wanted:
    names = out("git", "diff", "--name-only", "--diff-filter=AMR", f"{os.environ['BASE_REF']}...HEAD").splitlines()
    wanted = sorted({n for f in names for n in re.findall(r"^(?:prs/(?=\d+\.json)|bench/)(\d+)", f)})
if not wanted:
    raise SystemExit("this pull request holds no prs/<number>.json")
files = {n: json.load(open(f"prs/{n}.json")) for n in wanted if n.isdigit() and os.path.exists(f"prs/{n}.json")}
options = {**DEFAULTS, **(next(iter(files.values())).get("options", {}) if len(files) == 1 else {}), **json.loads(os.environ["OPTIONS"] or "{}")}
if set(options) != set(DEFAULTS):
    raise SystemExit(f"unknown options: {sorted(set(options) - set(DEFAULTS))}")
checks = options["checks"].split()
if set(checks) - set(DEFAULTS["checks"].split()):
    raise SystemExit(f"unknown checks: {options['checks']}")

changes = []
for item in wanted:
    if item.isdigit():
        pr = json.loads(out("gh", "api", f"repos/{REPO}/pulls/{item}"))
        name, title, head, base = f"pr{item}", pr["title"], pr["head"]["sha"], pr["base"]["ref"]
        base = f"origin/{base}"
        # The file may pin the commit, so that a run says what it tested.
        head = files.get(item, {}).get("head", head)
    else:
        name, refs = item.split("=", 1)
        head, base = refs.split("..")
        title, head = name, head if re.fullmatch(r"[0-9a-f]{7,40}", head) else f"origin/{head}"
        base = base if re.fullmatch(r"[0-9a-f]{7,40}", base) else f"origin/{base}"
    head = git("rev-parse", head)
    # The parent of a stacked pull request is its base; `main` is what the stack stands on.
    base, main = git("merge-base", base, head), git("merge-base", "origin/main", head)
    files = git("diff", "--name-only", "--diff-filter=AMR", base, head).splitlines()
    crates = sorted({m[1] for f in files if (m := re.match(r"crates/([^/]+)/(src|tests|build)", f))})
    cases = [f for f in files if CASE.match(f)]
    bench = sorted(os.listdir(f"bench/{item}")) if os.path.isdir(f"bench/{item}") else []
    changes.append(dict(name=name, title=title, head=head, base=base, main=main, crates=crates, cases=cases, bench=bench))

shards, run_os, bench_os = options["shards"], options["os"], options["bench_os"]
builds, units, parity, lint = {}, {}, {}, {}
for c in changes:
    sides = (c["head"], c["base"])
    if "units" in checks:
        units.update({(s, k): dict(sha=s, crate=k) for s in sides for k in c["crates"]})
    if "lint" in checks:
        lint.update({s: dict(sha=s, main=c["main"]) for s in sides})
    if "cases" in checks and c["cases"]:
        builds.update({(s, run_os): dict(sha=s, os=run_os) for s in sides})
    if "parity" in checks:
        selectors = options["parity"]
        if selectors == "changed":
            selectors = " ".join(sorted({"/".join(f.split("/")[2:4]) for f in c["cases"]}))
        if selectors:
            builds.update({(s, run_os): dict(sha=s, os=run_os) for s in sides})
            for s in sides:
                parity.update({(s, i): dict(sha=s, index=i, shard=f"{i}/{shards}", selectors=selectors) for i in range(1, shards + 1)})
    if "bench" in checks and c["bench"]:
        builds.update({(s, bench_os): dict(sha=s, os=bench_os) for s in (*sides, c["main"])})

matrices = dict(
    builds=list(builds.values()), units=list(units.values()), parity=list(parity.values()), lint=list(lint.values()),
    cases=[dict(name=c["name"], head=c["head"], base=c["base"], cases=" ".join(c["cases"])) for c in changes if "cases" in checks and c["cases"]],
    bench=[dict(name=c["name"], head=c["head"], base=c["base"], main=c["main"]) for c in changes if "bench" in checks and c["bench"]],
)
json.dump(dict(changes=changes, checks=checks), open("plan.json", "w"), indent=1)
with open(os.environ["GITHUB_OUTPUT"], "a") as f:
    for k, v in matrices.items():
        f.write(f"{k}={json.dumps(v)}\n")
        print(k, len(v))
    for k in ("os", "bench_os", "rounds", "ir"):
        f.write(f"{k}={options[k]}\n")
print(json.dumps(changes, indent=1))
