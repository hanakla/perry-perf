// Compiles the crashing program with the GC instruments, runs it under a debugger, and prints
// one piece of the report per run: the test keeps the last 160 characters of each run.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const root = process.cwd().split("/.perf")[0];
const dir = "/tmp/perry-trace";
const report = `${dir}/report.txt`;
const count = `${dir}/count.txt`;
const sh = (cmd: string): string => {
  try { return String(execSync(cmd, { encoding: "utf8", maxBuffer: 1 << 26, timeout: 170000 })); } catch (e: any) { return `[${e.status} ${e.signal}] ${e.stdout ?? ""} ${e.stderr ?? ""}`; }
};
const source = `
function* inner() { yield 1; yield 2; }
function* outer() { yield* inner(); }
let a: any; const log: string[] = [];
for (let round = 0; round < 100; round++) { [a] = outer(); log.push(String(a)); }
console.log("end", log.length);
`;
if (!existsSync(report)) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/p.ts`, source);
  const build = `${root}/.builds/head`;
  const env = `PERRY_RUNTIME_DIR=${build} PERRY_NO_AUTO_OPTIMIZE=1 PERRY_NO_CACHE=1 PERRY_GC_INSTRUMENTS=1`;
  const gc = "PERRY_GC_SCHEDULE_SEED=1 PERRY_GC_SCHEDULE_RATE=1 PERRY_GC_PROTECT_FROMSPACE=1 PERRY_GC_PROTECT_FROMSPACE_DEPTH=800";
  let text = "COMPILE " + sh(`cd ${dir} && ${env} ${build}/perry compile p.ts -o p 2>&1 | tail -3`);
  text += "\nRUN " + sh(`cd ${dir}; ${gc} ./p > out.txt 2>&1; echo "status $?"; tail -c 1500 out.txt`);
  text += "\nTOOLS " + sh("ls /usr/bin | grep -E '^(gdb|lldb)' | head -5 | tr '\\n' ' '");
  const lldb = sh("ls /usr/bin/lldb* 2>/dev/null | grep -E 'lldb(-[0-9]+)?$' | tail -1").trim();
  text += "\nTRACE " + (existsSync("/usr/bin/gdb")
    ? sh(`cd ${dir} && ${gc} timeout 120 gdb -batch -ex run -ex 'bt 24' -ex 'info registers rip rax rdi rsi rdx rcx' -ex 'x/6i $pc-12' ./p 2>&1 | tail -c 6000`)
    : sh(`cd ${dir} && ${gc} timeout 120 ${lldb} -b -o run -k 'bt 24' -k 'register read rip rax rdi rsi rdx rcx' -k 'disassemble -c 6' ./p 2>&1 | tail -c 6000`));
  writeFileSync(report, text.replace(/\/home\/runner\/work\/perry-perf\/perry-perf/g, "~").replace(/\s*\n\s*/g, " ; ").replace(/ +/g, " "));
  writeFileSync(count, "0");
}
const n = Number(readFileSync(count, "utf8"));
writeFileSync(count, String(n + 1));
const text = readFileSync(report, "utf8");
console.log(`${n}:${text.slice(n * 150, (n + 1) * 150).replace(/^ | $/g, "~")}`);
