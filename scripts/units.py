"""usage: units.py <commit> <crate>: runs the lib tests of a crate and records the names that failed."""
import json, os, re, subprocess as sp, sys

sha, crate = sys.argv[1:]
os.makedirs("result", exist_ok=True)
# The compiler itself is a program without a library.
target = "--lib" if os.path.exists(f"crates/{crate}/src/lib.rs") else "--bins"
with open("result/log.txt", "w") as f:
    code = sp.run(["cargo", "test", "--no-fail-fast", "--profile", "perry-dev", target, "-p", crate], stdout=f, stderr=sp.STDOUT).returncode
log = open("result/log.txt", errors="replace").read()
passed = [int(n) for n in re.findall(r"^test result: .*?(\d+) passed", log, re.M)]
failed = sorted(set(re.findall(r"^test (\S+) \.\.\. FAILED$", log, re.M)))
json.dump(dict(sha=sha, crate=crate, exit=code, passed=sum(passed), failed=failed, ran=bool(passed)), open("result/units.json", "w"))
print(log[-3000:])
# A failing test is judged against the base by the report; a build that does not finish stops here.
sys.exit(0 if passed else 1)
