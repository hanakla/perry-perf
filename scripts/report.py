"""Puts the results of a run into one Markdown page, one section per change. The head is always judged against its base."""
import glob, json, os
from collections import Counter

plan = json.load(open("results/plan/plan.json"))
checks = plan["checks"]


def load(path):
    return json.load(open(path)) if os.path.exists(path) else None


def names(items):
    return "<br>".join(f"`{i}`" for i in items[:15]) + (f"<br>and {len(items) - 15} more" if len(items) > 15 else "")


def parity(sha):
    # The name of main is the beginning of the name of every change on it.
    files = glob.glob(f"results/result-parity-{sha}-[0-9]/cases.txt") + glob.glob(f"results/result-parity-{sha}-[0-9][0-9]/cases.txt")
    return dict(l.split() for f in files for l in open(f) if len(l.split()) == 2), len(files)


def lint(sha):
    p = f"results/result-lint-{sha}/gates.txt"
    if not os.path.exists(p):
        return None
    gates = {l[7:].strip(): l[2:6].strip() for l in open(p)}
    gates["cargo fmt --check"] = open(f"results/result-lint-{sha}/fmt").read().strip()
    return gates


for c in plan["changes"]:
    head, base = c["head"]["id"], c["base"]["id"]
    parent = f"`{c['base']['change'][:8]}` on the same main" if c["base"]["change"] else "that main"
    print(f"## {c.get('label', c['name'])}: {c['title']}\n\n`{c['commit'][:8]}` merged into the main of PerryTS/perry at `{c['main']['main'][:8]}`. The base is {parent}.\n")
    if c["conflicts"]:
        print(f"❌ It conflicts with that main, so nothing ran: {names(c['conflicts'])}\n")
        continue
    rows = []
    if "units" in checks:
        for k in c["crates"] + c.get("suites", []):
            what = f"tests {k.split('--')[1]}" if "--" in k else f"units {k}"
            h, b = (load(f"results/result-units-{s}-{k}/units.json") for s in (head, base))
            if not h or not h["ran"]:
                rows.append(("❌", what, "did not finish"))
            elif not b or not b["ran"]:
                rows.append(("⚠️", what, f"{h['passed']} passed, {len(h['failed'])} failed; the base did not finish: {names(h['failed'])}"))
            else:
                new = sorted(set(h["failed"]) - set(b["failed"]))
                rows.append(("❌" if new else "✅", what, f"{h['passed']} passed, {len(h['failed'])} failed, {len(b['failed'])} failed on the base" + (f". Only here: {names(new)}" if new else "")))
    if "parity" in checks:
        (h, hn), (b, bn) = parity(head), parity(base)
        bad = lambda d: {k for k, v in d.items() if v not in ("PASS", "SKIPPED", "FLAKY")}
        flaky = sorted(k for k, v in h.items() if v == "FLAKY")
        if not h or not b or hn != bn:
            rows.append(("❌", "parity", f"shards that finished: {hn} of the head, {bn} of the base"))
        else:
            new, gone = sorted(k for k in bad(h) if b.get(k) in ("PASS", "SKIPPED", "FLAKY", None)), sorted(bad(b) - bad(h))
            rows.append(("❌" if new else "✅", "parity", f"{len(h)} cases, {len(bad(h))} fail, {len(bad(b))} fail on the base" + (f". Only here: {names(new)}" if new else "") + (f". Repaired: {names(gone)}" if gone else "") + (f". Passed only when run again: {names(flaky)}" if flaky else "")))
    if "lint" in checks:
        h, b = lint(head), lint(base)
        if not h or not b:
            rows.append(("❌", "lint", "did not finish"))
        else:
            new = sorted(k for k, v in h.items() if v == "FAIL" and b.get(k) != "FAIL")
            rows.append(("❌" if new else "✅", "lint", f"{len(h)} gates, {sum(v == 'FAIL' for v in h.values())} fail, {sum(v == 'FAIL' for v in b.values())} fail on the base" + (f". Only here: {names(new)}" if new else "")))
    if rows:
        print("| | Check | Result |\n|---|---|---|")
        for r in rows:
            print("| " + " | ".join(r) + " |")
        print()
    cases = load(f"results/result-cases-{c['name']}/cases.json")
    if "cases" in checks and c["cases"] + c["extra"]:
        if not cases:
            print("❌ The changed cases did not finish.\n")
        else:
            print("| Changed case | Same as Node, base | Same as Node, head | Forced collections, head | IR matches, base and head |\n|---|---|---|---|---|")
            for r in cases["cases"]:
                cell = lambda s: f"{sum(x['same'] and x['exit'] == 0 for x in s['runs'])} of {len(s['runs'])}" if s["compiled"] else "does not compile"
                forced = Counter(r["forced"].values())
                print(f"| `{r['case'].removeprefix('tests/parity/').removeprefix('.perf/')}` | {cell(r['sides']['base'])} | {cell(r['sides']['head'])} | {', '.join(f'{v} {k}' for k, v in forced.items())}<br>{r.get('collections', '')} | {r['sides']['base'].get('ir', '')} / {r['sides']['head'].get('ir', '')} |")
            print("\n<details><summary>The last line of every run</summary>\n")
            for r in cases["cases"]:
                for side, s in r["sides"].items():
                    print(f"- `{r['case'].rsplit('/', 1)[-1]}` {side}: " + "; ".join(f"{n}× `{t}`" for t, n in Counter(x["last"] for x in s["runs"]).most_common(6)))
            print("\n</details>\n")
    bench = load(f"results/result-bench-{c['name']}/bench.json")
    if "bench" in checks and c["bench"]:
        if not bench:
            print("❌ The measurement did not finish.\n")
        else:
            if bench.get("built"):
                sides = [l for l in ("main", "base", "head") if any(l in d for d in bench["built"].values())]
                print("Size of the executable in bytes, and the fastest of three compiles in seconds.\n\n| Program | " + " | ".join(sides) + " | head against base |\n|---|" + "---:|" * (len(sides) + 1))
                for k, d in bench["built"].items():
                    delta = f"{d['head']['bytes'] - d['base']['bytes']:+d} bytes, {100 * (d['head']['seconds'] / d['base']['seconds'] - 1):+.1f} % time" if {"head", "base"} <= d.keys() else ""
                    print(f"| {k} | " + " | ".join(f"{d[l]['bytes']} / {d[l]['seconds']:.2f} s" if l in d else "" for l in sides) + f" | {delta} |")
                print()
            labels = [l for l in ("main", "base", "head", "node") if any(l in d for d in bench["rows"].values())]
            fewest = min((v[2] for d in bench["rows"].values() for v in d.values() if len(v) > 2), default=bench["rounds"])
            print((f"Slow programs ran as few as {fewest} rounds. " if fewest < bench["rounds"] else "") + f"Smallest number of {bench['rounds']} rounds on `{bench['runner']}`, with the median in brackets. Smaller is faster.\n\n| Form | " + " | ".join(labels) + " | head against base |\n|---|" + "---:|" * (len(labels) + 1))
            for k, d in bench["rows"].items():
                delta = f"{100 * (d['head'][0] / d['base'][0] - 1):+.1f} %" if {"head", "base"} <= d.keys() and d["base"][0] else ""
                print(f"| {k} | " + " | ".join(f"{d[l][0]:.2f} ({d[l][1]:.2f})" if l in d else "" for l in labels) + f" | {delta} |")
            print()
