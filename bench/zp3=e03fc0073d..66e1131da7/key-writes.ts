// Time of a store under an element of a string[]: a count, a new key and a key of a class.
const N = 2000; let sink = 0;
class Row { alpha = 0; beta = 0; gamma = 0; delta = 0; [key: string]: any; }
const words: string[] = []; for (let i = 0; i < 64; i++) words.push(["alpha", "beta", "gamma", "delta"][i & 3]);
const many: string[] = []; for (let i = 0; i < 512; i++) many.push("word number " + i);
function f0(names: string[]): number { const o: Record<string, number> = {}; for (let i = 0; i < N; i++) o[names[i & 63]] = i; return o[names[0]]; }
function f1(names: string[]): number { const o: any = {}; for (let i = 0; i < N; i++) o[names[i & 63]] = i; return o[names[0]]; }
function f2(names: string[]): number { const o: Record<string, number> = {}; for (let i = 0; i < N; i++) o[names[i & 63]] = (o[names[i & 63]] || 0) + 1; return o[names[0]]; }
function f3(names: string[]): number { const o: any = { alpha: 0, beta: 0, gamma: 0, delta: 0 }; for (let i = 0; i < N; i++) o[names[i & 63]]++; return o[names[0]]; }
function f4(names: string[]): number { const o: any = { alpha: 0, beta: 0, gamma: 0, delta: 0 }; for (let i = 0; i < N; i++) o[names[i & 63]] += 2; return o[names[0]]; }
function f5(names: string[]): number { const o = new Row(); for (let i = 0; i < N; i++) o[names[i & 63]] = i; return o.alpha; }
function f6(names: string[]): number { const o: Record<string, number> = {}; for (let i = 0; i < N; i++) o[many[i & 511]] = i; return o[many[0]]; }
function f7(names: string[]): number { const o: { [key: string]: string[] } = {}; for (let i = 0; i < N; i++) (o[names[i & 63]] ??= []).push("x"); return o[names[0]].length; }
function f8(names: string[]): number { const o: any = {}; for (let i = 0; i < N; i++) o[names[i & 63].trim()] = i; return o[names[0]]; }
function f9(names: string[]): number { const o: any = {}; for (let i = 0; i < N; i++) o[names[i & 63][0]] = i; return o[names[0][0]]; }
function f10(names: string[]): number { const o: any = {}; for (let i = 0; i < N; i++) { const k = names[i & 63]; o[k] = i; } return o[names[0]]; }
function f11(names: string[]): number { const o: any = {}; for (let i = 0; i < N / 64; i++) for (const k of names) o[k] = i; return o[names[0]]; }
const cases: [string, () => number][] = [
  ["Record, o[x] = v", () => f0(words)], ["any, o[x] = v", () => f1(words)], ["count", () => f2(words)], ["o[x]++", () => f3(words)], ["o[x] += 2", () => f4(words)],
  ["class", () => f5(words)], ["512 keys", () => f6(words)], ["o[x] ??= []", () => f7(words)], ["o[x.trim()] = v", () => f8(words)], ["o[x[0]] = v", () => f9(words)],
  ["let, o[k] = v", () => f10(words)], ["for of, o[k] = v", () => f11(words)],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
