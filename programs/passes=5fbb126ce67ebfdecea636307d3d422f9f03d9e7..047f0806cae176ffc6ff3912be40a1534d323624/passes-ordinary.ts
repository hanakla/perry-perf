// The forms that the three passes rewrite, on main and with the change.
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
for (const [name, f] of [["records", records], ["element", element], ["arrow", arrow], ["arrowTwice", arrowTwice], ["copied", copied], ["chained", chained], ["recordsInCase", recordsInCase], ["arrowInCase", arrowInCase], ["copiedInCase", copiedInCase]] as [string, (op: number, n: number) => number][]) for (const n of [0, 3, 6, 9]) console.log(name, n, f(0, n));
