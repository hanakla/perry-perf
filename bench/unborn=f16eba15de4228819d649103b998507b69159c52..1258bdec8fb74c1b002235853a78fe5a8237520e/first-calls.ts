// ns per call for the first 100 method calls of each kind in a program that names no prototype. Each row runs once.
const pick = (x: any): any => x;
const zero = () => 0;
const p = pick(Promise.resolve(1)), s = pick("abcdef"), n = pick(1.5), b = pick(true), m = pick(new Map([[1, 1]])), a = pick([1, 2, 3]);
let sink: any = 0;
const rows: [string, () => void][] = [
  ["first_then", () => { for (let i = 0; i < 100; i++) sink = p.then(zero); }],
  ["first_catch", () => { for (let i = 0; i < 100; i++) sink = p.catch(zero); }],
  ["first_finally", () => { for (let i = 0; i < 100; i++) sink = p.finally(zero); }],
  ["first_string", () => { for (let i = 0; i < 100; i++) sink = s.valueOf(); }],
  ["first_number", () => { for (let i = 0; i < 100; i++) sink = n.valueOf(); }],
  ["first_boolean", () => { for (let i = 0; i < 100; i++) sink = b.valueOf(); }],
  ["first_array", () => { for (let i = 0; i < 100; i++) sink = a.forEach(zero, 1); }],
  ["first_map", () => { for (let i = 0; i < 100; i++) sink = m.forEach(zero); }],
];
const times = rows.map(([name, run]) => { const t = performance.now(); run(); return [name, (performance.now() - t) * 1e4] as [string, number]; });
for (const [name, time] of times) console.log(name, time.toFixed(2));
if (sink === "x") console.log("sink", 0);
