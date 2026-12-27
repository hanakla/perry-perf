"""usage: bench.py <name> <label>=<commit>...: runs the programs of bench/<number> on every build and
Node in turn. A program prints lines that end in a number, with or without a unit; the smallest number of all rounds counts."""
import json, os, re, statistics as st, subprocess as sp, sys, time

name, sides = sys.argv[1], dict(a.split("=") for a in sys.argv[2:])
rounds, runner = int(os.environ["ROUNDS"]), os.environ["OS"]
folder = f".perf/bench/{name.removeprefix('pr')}"
if sides["main"] == sides["base"]:
    del sides["main"]
os.makedirs("result", exist_ok=True)
rows, built, raw = {}, {}, open("result/raw.txt", "w")
# `bench` in the options names the programs to run, by file name with or without the extension; none means all.
wanted = os.environ.get("PROGRAMS", "").split()
programs = [p for p in sorted(os.listdir(folder)) if not wanted or p in wanted or p.rsplit(".", 1)[0] in wanted]
if not programs:
    sys.exit(f"no program of {folder} is named {wanted}")
for program in programs:
    path, stem = f"{folder}/{program}", program.rsplit(".", 1)[0]
    commands = {}
    for label, sha in sides.items():
        build = os.path.abspath(f".builds/build-{runner}-{sha}-plain")
        exe = os.path.abspath(f"result/../.work-{stem}-{label}")
        sp.run([f"{build}/perry", "compile", path, "-o", exe], check=True, stdout=sp.DEVNULL, env={**os.environ, "PERRY_RUNTIME_DIR": build, "PERRY_NO_AUTO_OPTIMIZE": "1", "PERRY_NO_CACHE": "1"})
        built.setdefault(stem, {})[label] = dict(bytes=os.path.getsize(exe))
        commands[label] = [exe]
    commands["node"] = ["node", "--no-warnings", "--experimental-strip-types", path]
    # A program gets a share of the job's time: a slow one runs fewer rounds, and the report says how many.
    started, budget = time.time(), 60 * float(os.environ.get("MINUTES", 50)) / len(programs)
    for r in range(rounds):
        if r >= 3 and (time.time() - started) / r * (r + 1) > budget:
            print(f"{stem}: {r} of {rounds} rounds fit into {budget / 60:.0f} minutes", flush=True)
            break
        # Another order in every round.
        order = list(commands)[r % len(commands):] + list(commands)[: r % len(commands)]
        for label in order:
            text = sp.run(commands[label], capture_output=True, text=True, check=True, timeout=300).stdout
            raw.write(f"## {stem} {label} round {r}\n{text}")
            for line in text.splitlines():
                m = re.match(r"(.*?)[\s:=]*(?<![\w.])(\d+(?:\.\d+)?) ?(?:(?:ns|us|µs|ms)(?:/\w+)?)?\s*$", line)
                if m and not m[1].startswith("sink"):
                    rows.setdefault(f"{stem}: {m[1]}".rstrip(": "), {}).setdefault(label, []).append(float(m[2]))
json.dump(dict(name=name, runner=runner, rounds=rounds, built=built, rows={k: {l: [min(v), st.median(v), len(v)] for l, v in d.items()} for k, d in rows.items()}), open("result/bench.json", "w"))
for k, d in rows.items():
    print(f"{k:44}", *(f"{l} {min(v):.2f} ({st.median(v):.2f})" for l, v in d.items()))
