"""usage: cases.py <name> <case>...: for each changed parity case, the output against Node on the
base and the head, repeated, and on the head with forced collections."""
import json, os, re, shutil, subprocess as sp, sys, time
from collections import Counter

name, cases = sys.argv[1], sys.argv[2:]
rounds, pattern = int(os.environ["ROUNDS"]), os.environ.get("IR", "")
root = os.getcwd()
result = []
SCHEDULES = {f"seed {s}": dict(PERRY_GC_SCHEDULE_SEED=str(s)) for s in (1, 2, 3, 7, 42)}
SCHEDULES["every poll"] = dict(PERRY_GC_SCHEDULE_SEED="1", PERRY_GC_SCHEDULE_RATE="1", PERRY_GC_PROTECT_FROMSPACE_DEPTH="800")


def run(cmd, env=None, cwd=None, timeout=180):
    t = time.time()
    try:
        r = sp.run(cmd, capture_output=True, env={**os.environ, **(env or {})}, cwd=cwd, timeout=timeout)
        return r.returncode, r.stdout.decode(errors="replace"), r.stderr.decode(errors="replace"), time.time() - t
    except sp.TimeoutExpired:
        return "timeout", "", "", timeout


for case in cases:
    work = f"{root}/.work/{case.replace('/', '-')}"
    os.makedirs(work, exist_ok=True)
    folder = os.path.dirname(f"{root}/{case}")
    node = run(["node", "--no-warnings", "--experimental-strip-types", f"{root}/{case}"], cwd=folder)
    own = case.startswith(".perf/programs/")
    row = dict(case=case, node=node[0], sides={}, forced={})
    for side in ("base", "head"):
        build, exe = f"{root}/.builds/{side}", f"{work}/{side}"
        ir = f"{work}/ir-{side}"
        os.makedirs(ir, exist_ok=True)
        env = dict(PERRY_RUNTIME_DIR=build, PERRY_NO_AUTO_OPTIMIZE="1", PERRY_NO_CACHE="1")
        c = run([f"{build}/perry", "compile", f"{root}/{case}", "-o", exe, *(["--trace", "llvm"] if pattern or own else [])], env, ir, 600)
        s = row["sides"][side] = dict(compiled=c[0] == 0, runs=[])
        if own and c[0] == 0:
            # The IR and the machine code of a program that the run brought, for reading by hand.
            kept = f"{root}/result/code/{os.path.basename(case)}/{side}"
            os.makedirs(kept, exist_ok=True)
            for folder_, _, names in os.walk(ir):
                for n in names:
                    if n.endswith(".ll"):
                        shutil.copy(os.path.join(folder_, n), kept)
            # The machine code of the program's own functions, from a second executable that keeps its symbols.
            named = f"{work}/{side}-symbols"
            sp.run([f"{build}/perry", "compile", f"{root}/{case}", "-o", named], env={**os.environ, **env, "PERRY_DEBUG_SYMBOLS": "1"}, cwd=ir, stdout=sp.DEVNULL, stderr=sp.DEVNULL, timeout=600)
            if os.path.exists(named):
                stem = re.sub(r"\W", "_", os.path.basename(case))
                text = sp.run(["objdump", "-d", "--no-show-raw-insn", named], capture_output=True, text=True).stdout
                # objdump parts the functions with an empty line; the name of a function of the program holds the file's name.
                own_code = [f for f in text.split("\n\n") if re.match(rf"[0-9a-f]+ <[^>]*{re.escape(stem)}[^>]*>:", f)]
                open(f"{kept}/{os.path.basename(case)}.s", "w").write("\n\n".join(own_code) + "\n")
    # The two sides take turns, so that a slow minute of the runner meets both.
    for _ in range(rounds):
        for side, s in row["sides"].items():
            if s["compiled"]:
                r = run([f"{work}/{side}"], cwd=folder)
                s["runs"].append(dict(exit=r[0], same=r[1] == node[1], seconds=round(r[3], 2), last=(r[1].strip().splitlines() or [""])[-1][:160]))
    build = f"{root}/.builds/head"
    c = run([f"{build}/perry", "compile", f"{root}/{case}", "-o", f"{work}/gc"], dict(PERRY_RUNTIME_DIR=build, PERRY_NO_AUTO_OPTIMIZE="1", PERRY_NO_CACHE="1", PERRY_GC_INSTRUMENTS="1"), work, 600)
    for label, env in SCHEDULES.items():
        if c[0] != 0:
            row["forced"][label] = "does not compile"
            continue
        r = run([f"{work}/gc"], {**env, "PERRY_GC_PROTECT_FROMSPACE": "1"}, folder, 300)
        # Exit 70 is the runtime's own word that no collection ran inside a loop: the schedule tested nothing.
        row["forced"][label] = "same" if r[0] == 0 and r[1] == node[1] else "no test (no collection in a loop)" if r[0] == 70 else f"exit {r[0]}" if r[0] else "differs"
        if label == "every poll":
            m = re.findall(r"forced_collections=\d+.*", r[2])
            row["collections"] = m[-1][:160] if m else ""
    result.append(row)
    print(json.dumps(row, indent=1))
os.makedirs("result", exist_ok=True)
json.dump(dict(name=name, cases=result), open("result/cases.json", "w"))
