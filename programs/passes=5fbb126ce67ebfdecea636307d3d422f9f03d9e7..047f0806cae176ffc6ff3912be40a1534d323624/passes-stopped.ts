function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
// Another case names the binding: the change keeps the declaration.
function recordsShared(op: number, n: number): number { switch (op) { case 0: const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; return rows[0].x * rows[1].y + rows[1].x; default: return rows[0].x; } }
function arrowShared(op: number, n: number): number { switch (op) { case 0: const next = (x: number): number => x + 1; return next(n); default: return next(op); } }
function copiedShared(op: number, n: number): number { const out: number[] = []; for (let i = 0; i < 8; i++) { switch (op) { case 0: const got = collect(n & 7); for (let j = 0; j < got.length; j++) out.push(got[j]); break; default: out.push(got.length); } } return out.length; }
for (const [name, f] of [["recordsShared", recordsShared], ["arrowShared", arrowShared], ["copiedShared", copiedShared]] as [string, (op: number, n: number) => number][]) for (const op of [0, 1]) for (const n of [3, 9]) { try { console.log(name, op, n, f(op, n)); } catch (e) { console.log(name, op, n, (e as Error).name); } }
