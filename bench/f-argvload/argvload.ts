// The case argv-options on both builds, 1000 times each with 12 processes at once, as a loaded CI machine runs it.
import { execSync, spawn } from "node:child_process";
import { readdirSync } from "node:fs";
if (process.release.name === "node" && process.execPath.endsWith("node")) {
  const file = "tests/parity/node-suite/worker_threads/worker-lifecycle/argv-options.ts";
  const sides: [string, string, string[]][] = [];
  for (const b of readdirSync(".builds").filter((b) => b.endsWith("-plain") && b.split("-").length > 5)) {
    const build = process.cwd() + "/.builds/" + b;
    execSync(`PERRY_RUNTIME_DIR=${build} PERRY_NO_AUTO_OPTIMIZE=1 PERRY_NO_CACHE=1 ${build}/perry compile ${file} -o /tmp/load-${b} 2>&1`);
    sides.push([b, "/tmp/load-" + b, []]);
  }
  const want = String(execSync(`${process.execPath} --no-warnings --experimental-strip-types ${file}`, { encoding: "utf8" }));
  const sorted = (s: string): string => s.split("\n").sort().join("\n");
  const counts: Record<string, Record<string, number>> = {};
  const jobs = Array.from({ length: 1000 * sides.length }, (_, i) => sides[(i + Math.floor(i / sides.length)) % sides.length]);
  const started = Date.now();
  let next = 0;
  const worker = async (): Promise<void> => {
    while (next < jobs.length && Date.now() - started < 200000) {
      const [name, command, args] = jobs[next++];
      const r: any = await new Promise((done) => {
        const child = spawn(command, args); let stdout = "", stderr = "";
        child.stdout.on("data", (d) => (stdout += d)); child.stderr.on("data", (d) => (stderr += d));
        child.on("close", (status, signal) => done({ status, signal, stdout, stderr }));
      });
      const kind = r.status !== 0 || r.signal || r.stderr ? "exit or error output" : r.stdout === want ? "same" : sorted(r.stdout) === sorted(want) ? "order" : "content";
      (counts[name] ??= {})[kind] = (counts[name][kind] ?? 0) + 1;
      if (kind !== "same") console.log("sink " + JSON.stringify({ name, kind, ...r }));
    }
  };
  await Promise.all(Array.from({ length: 12 }, worker));
  console.log("sink counts " + JSON.stringify(counts));
  console.log("argv builds  " + sides.length);
} else console.log("argv builds  0");
