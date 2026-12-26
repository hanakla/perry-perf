"""usage: units.py <commit> <crate>: runs the lib tests of a crate, or with `<crate>--<suite>` one file of its
tests/, and records the names that failed."""
import json, os, re, subprocess as sp, sys

sha, name = sys.argv[1:]
crate, _, suite = name.partition("--")
os.makedirs("result", exist_ok=True)
# The compiler itself is a program without a library.
target = ["--test", suite] if suite else ["--lib"] if os.path.exists(f"crates/{crate}/src/lib.rs") else ["--bins"]
if suite and not os.path.exists(f"crates/{crate}/tests/{suite}.rs"):
    json.dump(dict(sha=sha, crate=name, exit=0, passed=0, failed=[], ran=True), open("result/units.json", "w"))
    sys.exit(print("this version has no such file"))
if suite and crate == "perry":
    # Its tests compile programs, which link the archives of the same profile.
    sp.run(["cargo", "build", "--profile", "perry-dev", "-p", "perry", "-p", "perry-runtime-static", "-p", "perry-stdlib-static"], check=True)
    sp.run(["scripts/gc_call_effects/sidecars.sh", "target/perry-dev"], check=True)
    os.environ["PERRY_RUNTIME_DIR"] = os.path.abspath("target/perry-dev")
if crate == "perry-codegen-wasm":
    # The page that its tests imitate lacks a class that the runtime of the Web target makes on load.
    # Without it nearly every test fails on main as well, and none says anything about a change.
    os.environ["NODE_OPTIONS"] = "--require " + os.path.join(os.path.dirname(os.path.abspath(__file__)), "dom-stub.cjs")
with open("result/log.txt", "w") as f:
    code = sp.run(["cargo", "test", "--no-fail-fast", "--profile", "perry-dev", *target, "-p", crate], stdout=f, stderr=sp.STDOUT).returncode
log = open("result/log.txt", errors="replace").read()
passed = [int(n) for n in re.findall(r"^test result: .*?(\d+) passed", log, re.M)]
failed = sorted(set(re.findall(r"^test (\S+) \.\.\. FAILED$", log, re.M)))
json.dump(dict(sha=sha, crate=name, exit=code, passed=sum(passed), failed=failed, ran=bool(passed)), open("result/units.json", "w"))
print(log[-3000:])
# A failing test is judged against the base by the report; a build that does not finish stops here.
sys.exit(0 if passed else 1)
