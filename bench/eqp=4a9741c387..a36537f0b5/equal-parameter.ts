// Time of `===` between an element of a string[] and a declared string, per comparison.
const N = 2000; let sink = 0;
const short: string[] = ["a", "be", "see", "four"]; short.push("five" + short.length); const long: string[] = ["alphabet", "betatron", "gammaray", "deltawing"]; long.push("omega" + long.length);
function find(list: string[], name: string): number { for (let i = 0; i < list.length; i++) if (list[i] === name) return i; return -1; }
function count(list: string[], name: string): number { let t = 0; for (let i = 0; i < N; i++) if (list[i & 3] === name) t++; return t; }
function differ(list: string[], name: string): number { let t = 0; for (let i = 0; i < N; i++) if (list[i & 3] !== name) t++; return t; }
function flipped(list: string[], name: string): number { let t = 0; for (let i = 0; i < N; i++) if (name === list[i & 3]) t++; return t; }
function finds(list: string[], name: string): number { let t = 0; for (let i = 0; i < N / 4; i++) t += find(list, name); return t; }
const cases: [string, () => number][] = [
  ["search, short", () => finds(short, "four")], ["search, long", () => finds(long, "deltawing")], ["count, short", () => count(short, "see")], ["count, long", () => count(long, "gammaray")],
  ["!==, short", () => differ(short, "see")], ["!==, long", () => differ(long, "gammaray")], ["parameter first, short", () => flipped(short, "see")], ["parameter first, long", () => flipped(long, "gammaray")],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
