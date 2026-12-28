// Time for one call.
const N = 20000; let sink = 0;
function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
// Every use is in the list that declares the binding.
function records(op: number, n: number): number { const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; return rows[0].x * rows[1].y + rows[1].x; }
function element(op: number, n: number): number { const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; const first = rows[0]; return first.x + first.y; }
function arrow(op: number, n: number): number { const next = (x: number): number => x + 1; return next(n); }
function arrowTwice(op: number, n: number): number { const next = (x: number): number => x * 2; return next(n) + next(op); }
function copied(op: number, n: number): number { const out: number[] = []; for (let i = 0; i < 8; i++) { const got = collect(n & 7); for (let j = 0; j < got.length; j++) out.push(got[j]); } return out.length; }
function chained(op: number, n: number): number { const data = [n, 1, 2, 3, 4, 5, 6, 7]; return data.map((x) => x + 1).filter((x) => (x & 1) === 0).length; }
function recordsInCase(op: number, n: number): number { switch (op) { case 0: const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; return rows[0].x * rows[1].y + rows[1].x; default: return op; } }
function arrowInCase(op: number, n: number): number { switch (op) { case 0: const next = (x: number): number => x + 1; return next(n); default: return op; } }
function copiedInCase(op: number, n: number): number { const out: number[] = []; for (let i = 0; i < 8; i++) { switch (op) { case 0: const got = collect(n & 7); for (let j = 0; j < got.length; j++) out.push(got[j]); break; default: out.push(op); } } return out.length; }
// Another case names the binding: the change keeps the declaration.
function recordsShared(op: number, n: number): number { switch (op) { case 0: const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; return rows[0].x * rows[1].y + rows[1].x; default: return rows[0].x; } }
function arrowShared(op: number, n: number): number { switch (op) { case 0: const next = (x: number): number => x + 1; return next(n); default: return next(op); } }
function copiedShared(op: number, n: number): number { const out: number[] = []; for (let i = 0; i < 8; i++) { switch (op) { case 0: const got = collect(n & 7); for (let j = 0; j < got.length; j++) out.push(got[j]); break; default: out.push(got.length); } } return out.length; }
function run_records(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += records(op, i); return t; }
function run_element(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += element(op, i); return t; }
function run_arrow(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += arrow(op, i); return t; }
function run_arrowTwice(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += arrowTwice(op, i); return t; }
function run_copied(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += copied(op, i); return t; }
function run_chained(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += chained(op, i); return t; }
function run_recordsInCase(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += recordsInCase(op, i); return t; }
function run_arrowInCase(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += arrowInCase(op, i); return t; }
function run_copiedInCase(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += copiedInCase(op, i); return t; }
function run_recordsShared(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += recordsShared(op, i); return t; }
function run_arrowShared(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += arrowShared(op, i); return t; }
function run_copiedShared(op: number): number { let t = 0; for (let i = 0; i < N; i++) t += copiedShared(op, i); return t; }
const forms: [string, (op: number) => number][] = [["same: records", run_records], ["same: element", run_element], ["same: arrow", run_arrow], ["same: arrowTwice", run_arrowTwice], ["same: copied", run_copied], ["same: chained", run_chained], ["same: recordsInCase", run_recordsInCase], ["same: arrowInCase", run_arrowInCase], ["same: copiedInCase", run_copiedInCase], ["stops: recordsShared", run_recordsShared], ["stops: arrowShared", run_arrowShared], ["stops: copiedShared", run_copiedShared]];
for (const [name, run] of forms) {
  for (let r = 0; r < 20; r++) sink += run(0);
  let best = 1e9; const end = performance.now() + 250;
  while (performance.now() < end) { const t = performance.now(); sink += run(0); best = Math.min(best, (performance.now() - t) * 1e6 / N); }
  console.log(name.padEnd(28) + best.toFixed(2) + " ns");
}
if (sink === 0.5) console.log(sink);
