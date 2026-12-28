import { execSync } from "node:child_process";
import { readlinkSync } from "node:fs";
// One form per run: FORM=<name> COUNT=<count> runs it. The plain start counts the instructions of each form
// with callgrind in a second process of the same executable, and prints the functions that take the most.
class Point { x = 1; y = 2; z = 3; w = 4; }
class Money { cents = 5; toJSON() { return this.cents; } }
const keep = (_k: string, v: any): any => v;
const point = new Point(), money = new Money(), four = { id: 1, name: "n1", ok: true, tag: null }, numbers = [1, 2, 3, 4, 5, 6, 7, 8], mixed: any = [1, "a", null, true, { id: 1 }, [1]];
const dated = Array.from({ length: 8 }, (_, k) => ({ id: k, at: new Date(0) }));
let sink = 0;
const forms: [string, string, () => any][] = [
  ["instance", "JSON, class instance", () => JSON.stringify(point)],
  ["money", "JSON, class instance with toJSON", () => JSON.stringify(money)],
  ["function", "JSON function, object of 4 keys", () => JSON.stringify(four, keep)],
  ["numbers", "JSON indent, array of 8 numbers", () => JSON.stringify(numbers, null, 2)],
  ["mixed", "JSON indent, array of mixed values", () => JSON.stringify(mixed, null, 2)],
  ["dated", "JSON, array of 8 rows with a Date", () => JSON.stringify(dated)],
];
const wanted = process.env.FORM;
if (wanted) {
  const f = forms.find(([key]) => key === wanted)![2];
  const n = Number(process.env.COUNT);
  for (let i = 0; i < n; i++) sink += f().length;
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
