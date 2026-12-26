// Checks perry-runtime with the feature of native hosts, and prints one piece of the result per
// run: the test keeps the last 160 characters of each run.
import { spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const root = process.cwd().split("/.perf")[0];
const dir = "/tmp/perry-host";
const done = `${dir}/done.txt`;
const count = `${dir}/count.txt`;
// Only the run that makes the directory starts the check. Its toolchain has a home of its own:
// other steps of the job use the common one at the same time.
let first = true;
try { mkdirSync(dir); } catch { first = false; }
if (first) {
  writeFileSync(count, "0");
  const script = `cd ${root}
export RUSTUP_HOME=${dir}/rustup CARGO_HOME=${dir}/cargo
for try in 1 2 3; do rustup toolchain install > ${dir}/tool.txt 2>&1 && break; done
git worktree add --detach ${dir}/main a0230e4a3a90242dfc0e99834f95d85f668c58be > ${dir}/tree.txt 2>&1
echo "toolchain $(rustc --version 2>&1 | tail -1)" > ${dir}/report.txt
for side in main head; do
  if [ $side = main ]; then cd ${dir}/main; else cd ${root}; fi
  CARGO_TARGET_DIR=${dir}/target cargo check -p perry-runtime --features native-host-objects > ${dir}/$side.log 2>&1
  echo "$side exit $? errors $(grep -c '^error' ${dir}/$side.log) warnings $(grep -c '^warning' ${dir}/$side.log)"
  git log --oneline -1
  grep -A1 '^error' ${dir}/$side.log | grep -v '^--' | sed 's/ *--> /@/' | sort | uniq -c | cut -c1-300 | head -20
  tail -2 ${dir}/$side.log
done >> ${dir}/report.txt 2>&1
mv ${dir}/report.txt ${done}`;
  spawn("bash", ["-c", script], { detached: true, stdio: "ignore" }).unref();
  console.log("started");
} else {
  const until = Date.now() + 160000;
  while (!existsSync(done) && Date.now() < until) {
    const pause = Date.now() + 1000;
    while (Date.now() < pause);
  }
  if (!existsSync(done)) console.log("pending");
  else {
    const n = existsSync(count) ? Number(readFileSync(count, "utf8")) : 0;
    writeFileSync(count, String(n + 1));
    const text = readFileSync(done, "utf8").replace(/\s*\n\s*/g, " ; ").replace(/ +/g, " ");
    console.log(`${n}:${text.slice(n * 150, (n + 1) * 150).replace(/^ | $/g, "~")}`);
  }
}
