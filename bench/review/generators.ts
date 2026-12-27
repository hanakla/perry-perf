// Time for one resume (or one call, for the async forms).
const N = 2000; let sink = 0;
function* counter(n: number): any { let total = 0; for (let i = 0; i < n; i++) { total += i; yield total; } }
function* walk(items: number[]): any { for (const item of items) { const doubled = item * 2; if (doubled >= 0) yield doubled; } }
function* closures(n: number): any { for (let i = 0; i < n; i++) { const add = (v: number) => v + i; yield add(1); } }
function* switchAlone(n: number): any { for (let i = 0; i < n; i++) { switch (i & 1) { case 0: { const a = i + 1; yield a; break; } default: { const b = i + 2; yield b; } } } }
function* switchShared(op: number, n: number): any { yield 0; switch (op) { case 0: const step = n & 3; for (let i = 0; i < n; i++) yield i + step; break; default: yield step; } }
function* switchLoop(n: number): any { for (let i = 0; i < n; i++) { switch (i & 1) { case 0: const a = i + 1; yield a; break; default: yield i; if (i < 0) yield a; } } }
function drain(g: any): number { let t = 0; for (const v of g) t += v; return t; }
function drainNext(g: any): number { let t = 0; for (let r = g.next(); !r.done; r = g.next()) t += r.value; return t; }
const items: number[] = []; for (let i = 0; i < N; i++) items.push(i);
const forms: [string, () => number][] = [
  ["counter, for-of", () => drain(counter(N))],
  ["counter, next()", () => drainNext(counter(N))],
  ["walk of an array", () => drain(walk(items))],
  ["closure per step", () => drain(closures(N))],
  ["switch, const in a block", () => drain(switchAlone(N))],
  ["switch, const a later case names", () => drain(switchShared(0, N))],
  ["the same switch in a loop", () => drain(switchLoop(N))],
];
for (const [name, f] of forms) {
  for (let r = 0; r < 100; r++) sink += f();
  let best = 1e9; const end = performance.now() + 300;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 5; r++) sink += f(); best = Math.min(best, (performance.now() - t) / 5 * 1e6 / N); }
  console.log(name.padEnd(36) + best.toFixed(2) + " ns");
}
if (sink === 0.5) console.log(sink);
