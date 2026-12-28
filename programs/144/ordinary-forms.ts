// The ordinary forms of the three passes: every use is in the declaring list.
function records(n: number): number { const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; return rows[0].x * rows[1].y + rows[1].x; }
function element(n: number): number { const rows = [{ x: n, y: 1 }, { x: n + 1, y: 2 }]; const first = rows[0]; return first.x + first.y; }
function arrowInLoop(n: number): number { let total = 0; for (let i = 0; i < n; i++) { const twice = (x: number): number => x * 2; total += twice(i) + twice(total & 7); } return total; }
function arrow(n: number): number { const next = (x: number): number => x + 1; return next(n) + next(2); }
function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
function copied(n: number): number { const out: number[] = []; for (let i = 0; i < n; i++) { const got = collect(i & 3); for (let j = 0; j < got.length; j++) out.push(got[j]); } return out.length; }
function branch(n: number): number { if (n > 2) { const next = (x: number): number => x + n; const rows = [{ x: n }]; return next(rows[0].x); } return 0; }
console.log(records(3), element(4), arrowInLoop(50), arrow(5), copied(20), branch(4));
for (let i = 0; i < 2; i++) { const next = (x: number): number => x + 1; console.log(next(i)); }
