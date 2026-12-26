// Checks perry-runtime with the feature of native hosts, and prints one piece of the result per
// run: the test keeps the last 160 characters of each run.
import { spawn } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const root = process.cwd().split("/.perf")[0];
const dir = "/tmp/perry-host";
const done = `${dir}/done.txt`;
const count = `${dir}/count.txt`;
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(count, "0");
  const script = `cd ${root} && git log --oneline -1 > ${dir}/head.txt
CARGO_TARGET_DIR=${dir}/target cargo check -p perry-runtime --features native-host-objects > ${dir}/log.txt 2>&1
status=$?
{ cat ${dir}/head.txt; echo "exit $status"; grep -c '^error' ${dir}/log.txt; grep -A1 '^error' ${dir}/log.txt | grep -v '^--' | sed 's/ *--> /@/' | sort | uniq -c | head -60; tail -3 ${dir}/log.txt; } > ${dir}/report.txt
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
    const n = Number(readFileSync(count, "utf8"));
    writeFileSync(count, String(n + 1));
    const text = readFileSync(done, "utf8").replace(/\s*\n\s*/g, " ; ").replace(/ +/g, " ");
    console.log(`${n}:${text.slice(n * 150, (n + 1) * 150).replace(/^ | $/g, "~")}`);
  }
}
