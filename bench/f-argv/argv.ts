// The case argv-options itself, 60 times on each build and on Node in turn: every output, error output and exit code.
import { execSync, spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
if (process.release.name === "node" && process.execPath.endsWith("node")) {
  const file = "tests/parity/node-suite/worker_threads/worker-lifecycle/argv-options.ts";
  const builds = readdirSync(".builds").filter((b) => b.endsWith("-plain") && b.split("-").length > 5);
  const sides: [string, string, string[]][] = [["node", process.execPath, ["--no-warnings", "--experimental-strip-types", file]]];
  for (const b of builds) {
    const build = process.cwd() + "/.builds/" + b;
    execSync(`PERRY_RUNTIME_DIR=${build} PERRY_NO_AUTO_OPTIMIZE=1 PERRY_NO_CACHE=1 ${build}/perry compile ${file} -o /tmp/argv-${b} 2>&1`);
    sides.push([b, "/tmp/argv-" + b, []]);
  }
  for (let round = 0; round < 60; round++) for (let i = 0; i < sides.length; i++) {
    const [name, command, args] = sides[(i + round) % sides.length];
    const r = spawnSync(command, args, { encoding: "utf8", timeout: 60000 });
    console.log("sink " + JSON.stringify({ round, name, status: r.status, signal: r.signal, stdout: r.stdout, stderr: r.stderr }));
  }
  console.log("argv builds  " + builds.length);
} else console.log("argv builds  0");
