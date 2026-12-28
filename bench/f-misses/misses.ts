import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";
// FORM=<name> COUNT=<count> runs one form. Started by Node without FORM, it compiles itself with the
// builds of the job, keeps the symbols, and prints the instructions of each function of each form.
class Point { x = 1; y = 2; z = 3; w = 4; }
class Money { cents = 5; toJSON() { return this.cents; } }
const keep = (_k: string, v: any): any => v;
const point = new Point(), money = new Money(), four = { id: 1, name: "n1", ok: true, tag: null }, numbers = [1, 2, 3, 4, 5, 6, 7, 8], mixed: any = [1, "a", null, true, { id: 1 }, [1]];
const dated = Array.from({ length: 8 }, (_, k) => ({ id: k, at: new Date(0) }));
let sink = 0;
const forms: [string, string, () => any][] = [
  ["dated", "JSON, array of 8 rows with a Date", () => JSON.stringify(dated)],
];
const wanted = process.env.FORM;
const sh = (command: string): string => String(execSync(command, { encoding: "utf8", maxBuffer: 1 << 28 }));
if (wanted) {
  const f = forms.find(([key]) => key === wanted)![2];
  const n = Number(process.env.COUNT);
  for (let i = 0; i < n; i++) sink += f().length;
  if (sink === 0.5) console.log(sink);
} else if (process.release.name === "node" && typeof (process.versions as any).v8 === "string" && process.execPath.endsWith("node")) {
  sh("command -v valgrind || (sudo apt-get update && sudo apt-get install -y valgrind) > /tmp/apt.txt 2>&1");
  const builds = readdirSync(".builds").filter((b) => b.endsWith("-plain") && b.split("-").length > 6);
  const tables = builds.map((b) => {
    const build = process.cwd() + "/.builds/" + b, exe = "/tmp/misses-" + b;
    sh(`PERRY_KEEP_SYMBOLS=1 PERRY_RUNTIME_DIR=${build} PERRY_NO_AUTO_OPTIMIZE=1 PERRY_NO_CACHE=1 ${build}/perry compile .perf/bench/misses/misses.ts -o ${exe} 2>&1`);
    const count = (key: string, n: number): Map<string, number[]> => {
      const out = `/tmp/out.${b}.${key}.${n}`;
      sh(`FORM=${key} COUNT=${n} valgrind --tool=callgrind --cache-sim=yes --branch-sim=yes --callgrind-out-file=${out} ${exe} > /tmp/log 2>&1`);
      const found = new Map<string, number[]>();
      for (const line of sh(`callgrind_annotate --threshold=100 --show=Ir,I1mr,D1mr,D1mw,ILmr,Bcm,Bim ${out} 2>&1`).split("\n")) {
        const m = line.match(/^\s*((?:(?:[\d,]+|\.)\s*(?:\([^)]*\))?\s+){7})(\S.*)$/);
        if (!m) continue;
        const cells = m[1].replace(/\([^)]*\)/g, " ").trim().split(/\s+/).map((c) => (c === "." ? 0 : Number(c.replaceAll(",", ""))));
        const name = m[2].replace(/ \[[^\]]*\]$/, "").replace(/^\?\?\?:/, "").replace(/'\d+$/, "").replace(/17h[0-9a-f]{16}E|::h[0-9a-f]{16}/, "");
        const old = found.get(name) ?? cells.map(() => 0);
        found.set(name, cells.map((c, at) => c + old[at]));
      }
      return found;
    };
    return new Map(forms.map(([key]) => {
      const few = count(key, 1000), many = count(key, 4000);
      return [key, new Map([...many].map(([f, c]) => [f, c.map((x, at) => (x - (few.get(f)?.[at] ?? 0)) / 3000)]))] as [string, Map<string, number[]>];
    }));
  });
  console.log("sink builds " + builds.join(" "));
  for (const [key] of forms) {
    const names = new Set(tables.flatMap((t) => [...t.get(key)!.keys()]));
    for (const name of names) {
      const cells = tables.map((t) => t.get(key)!.get(name) ?? [0, 0, 0, 0, 0, 0, 0]);
      if (cells.some((c) => c.some((x) => x >= 0.5))) console.log("sink " + key + " | " + cells.map((c) => c.map((x) => x.toFixed(1)).join(" ")).join(" | ") + " | " + name.slice(0, 160));
    }
  }
  console.log("named builds  " + builds.length);
} else console.log("named builds  0");
