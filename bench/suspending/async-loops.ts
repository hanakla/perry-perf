// Time for one round of a loop that suspends.
const N = 2000; let sink = 0;
async function deadAwaitInCase(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { switch (op) { case 0: const a = i + 1; await 0; t += a; break; default: t += a; } } return t; }
async function deadAwaitBefore(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { await 0; switch (op) { case 0: const a = i + 1; t += a; break; default: t += a; } } return t; }
async function* deadYield(op: number, n: number): any { for (let i = 0; i < n; i++) { switch (op) { case 0: const a = i + 1; yield a; break; default: yield a; } } }
async function loop(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { const a = i + 1; await 0; t += a; } return t; }
async function objects(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { const o = { x: i, y: i + 1 }; await 0; t += o.x + o.y; } return t; }
async function ownCase(op: number, n: number): Promise<number> { let t = 0; for (let i = 0; i < n; i++) { switch (op) { case 0: { const a = i + 1; await 0; t += a; break; } default: t += op; } } return t; }
async function* counted(op: number, n: number): any { for (let i = 0; i < n; i++) { const a = i + 1; yield a; } }
async function drainDead(op: number, n: number): Promise<number> { let t = 0; for await (const v of deadYield(op, n)) t += v; return t; }
async function drainOwn(op: number, n: number): Promise<number> { let t = 0; for await (const v of counted(op, n)) t += v; return t; }
const forms: [string, (op: number, n: number) => Promise<number>][] = [
  ["dead zone: async, await in the case", deadAwaitInCase], ["dead zone: async, await before the switch", deadAwaitBefore], ["dead zone: async generator", drainDead],
  ["none: async, number", loop], ["none: async, object", objects], ["none: async, own case", ownCase], ["none: async generator", drainOwn],
];
async function main(): Promise<void> {
  for (const [name, f] of forms) {
    for (let r = 0; r < 20; r++) sink += await f(0, N);
    let best = 1e9; const end = performance.now() + 300;
    while (performance.now() < end) { const t = performance.now(); sink += await f(0, N); best = Math.min(best, (performance.now() - t) * 1e6 / N); }
    console.log(name.padEnd(44) + best.toFixed(2) + " ns");
  }
  if (sink === 0.5) console.log(sink);
}
main();
