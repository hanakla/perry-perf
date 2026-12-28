import { execSync } from "node:child_process";
import { readlinkSync } from "node:fs";
// One form per run: FORM=<name> COUNT=<count> runs it. The plain start counts the instructions of each form
// with callgrind in a second process of the same executable, and prints the functions that take the most.
const literal: any = { k0: 0, k1: 1, k2: 2, k3: 3 }, target: any = { k0: 0, k1: 0, k2: 0, k3: 0 }, buffer: any = new ArrayBuffer(4);
let sink = 0;
const forms: [string, string, () => any][] = [
  ["same", "assign onto the same keys", () => Object.assign(target, literal)],
  ["fresh", "assign({}, literal)", () => Object.assign({}, literal)],
  ["buffer", "spread ArrayBuffer", () => ({ ...buffer })],
];
const wanted = process.env.FORM;
if (wanted) {
  const f = forms.find(([key]) => key === wanted)![2];
  const n = Number(process.env.COUNT);
  for (let i = 0; i < n; i++) sink += f() ? 1 : 0;
  if (sink === 0.5) console.log(sink);
} else {
  const exe = readlinkSync("/proc/" + process.pid + "/exe");
  if (!exe.endsWith("/node")) {
    execSync("command -v valgrind || (sudo apt-get update && sudo apt-get install -y valgrind) > /tmp/apt.txt 2>&1", { encoding: "utf8" });
    const functions = (key: string, n: number): Map<string, number> => {
      const out = "/tmp/steps." + process.pid + "." + key + "." + n;
      execSync("FORM=" + key + " COUNT=" + n + " valgrind --tool=callgrind --callgrind-out-file=" + out + " " + exe + " > /tmp/steps.log 2>&1 || true", { encoding: "utf8" });
      const text = String(execSync("callgrind_annotate --threshold=100 " + out + " 2>&1 || true", { encoding: "utf8", maxBuffer: 1 << 28 }));
      const found = new Map<string, number>();
      for (const line of text.split("\n")) {
        const m = line.match(/^\s*([\d,]+)\s*(?:\([^)]*\))?\s+(\S.*)$/);
        if (!m) continue;
        const name = m[2].replace(/ \[[^\]]*\]$/, "").replace(/^.*?:/, "");
        found.set(name, (found.get(name) ?? 0) + Number(m[1].replaceAll(",", "")));
      }
      return found;
    };
    for (const [key, name] of forms) {
      const few = functions(key, 2000), many = functions(key, 8000);
      const each: [string, number][] = [...many].map(([f, count]) => [f, (count - (few.get(f) ?? 0)) / 6000]);
      each.sort((a, b) => b[1] - a[1]);
      for (const [f, count] of each.slice(0, 40)) console.log("sink " + key + " | " + f.slice(0, 150) + " | " + count.toFixed(1));
      const total = each.find(([f]) => /PROGRAM TOTALS/.test(f));
      console.log("instructions, " + name + "  " + (total ? total[1] : 0).toFixed(1));
    }
  }
}
