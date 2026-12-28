// The same appends to a local variable, to a property and to a module variable.
const N = 1000; let sink = 0;
const fill = <T>(make: (i: number) => T): T[] => Array.from({ length: N }, (_, i) => make(i));
type Row = { id: number; name: string; note: string | null };
const rows: Row[] = JSON.parse(JSON.stringify(fill((i) => ({ id: i, name: "user-" + i, note: i % 5 ? "note " + i : null }))));
const names = fill((i) => "name" + i), words = fill((i) => "word" + (i * 7)), numbers = fill((i) => i * 7);
const at = (s: string): number => s.charCodeAt(s.length >> 1);
class Out { s = ""; add(x: string): void { this.s += x; } }
let held = "";
const cases: [string, () => number][] = [
  ['local s += "x"', () => { let s = ""; for (let i = 0; i < N; i++) s += "x"; return at(s); }],
  ['property s += "x"', () => { const o = { s: "" }; for (let i = 0; i < N; i++) o.s += "x"; return at(o.s); }],
  ['module s += "x"', () => { held = ""; for (let i = 0; i < N; i++) held += "x"; return at(held); }],
  ['method add("x")', () => { const o = new Out(); for (let i = 0; i < N; i++) o.add("x"); return at(o.s); }],
  ["local s += string[i]", () => { let s = ""; for (let i = 0; i < N; i++) s += names[i]; return at(s); }],
  ["property s += string[i]", () => { const o = { s: "" }; for (let i = 0; i < N; i++) o.s += names[i]; return at(o.s); }],
  ["local s += number[i]", () => { let s = ""; for (let i = 0; i < N; i++) s += numbers[i]; return at(s); }],
  ["property s += number[i]", () => { const o = { s: "" }; for (let i = 0; i < N; i++) o.s += numbers[i]; return at(o.s); }],
  ["local s = s + a + b", () => { let s = ""; for (let i = 0; i < N; i++) s = s + names[i] + words[i]; return at(s); }],
  ["property s = s + a + b", () => { const o = { s: "" }; for (let i = 0; i < N; i++) o.s = o.s + names[i] + words[i]; return at(o.s); }],
  ['local s += a + ","', () => { let s = ""; for (let i = 0; i < N; i++) s += names[i] + ","; return at(s); }],
  ['property s += a + ","', () => { const o = { s: "" }; for (let i = 0; i < N; i++) o.s += names[i] + ","; return at(o.s); }],
  ["local JSON rows", () => { let s = "["; for (const r of rows) s += `{"id":${r.id},"name":"${r.name}","note":${r.note === null ? "null" : `"${r.note}"`}},`; return at(s); }],
  ["property JSON rows", () => { const o = { s: "[" }; for (const r of rows) o.s += `{"id":${r.id},"name":"${r.name}","note":${r.note === null ? "null" : `"${r.note}"`}},`; return at(o.s); }],
  ["local, 20 short appends", () => { let t = 0; for (let j = 0; j < N; j += 20) { let s = ""; for (let i = j; i < j + 20; i++) s += names[i]; t += at(s); } return t; }],
  ["property, 20 short appends", () => { let t = 0; for (let j = 0; j < N; j += 20) { const o = { s: "" }; for (let i = j; i < j + 20; i++) o.s += names[i]; t += at(o.s); } return t; }],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let best = 1e9; const end = performance.now() + 250;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 5; r++) sink += f(); best = Math.min(best, (performance.now() - t) / 5 * 1e6 / N); }
  console.log(name.padEnd(40) + best.toFixed(2));
}
if (sink === 0.5) console.log(sink);
