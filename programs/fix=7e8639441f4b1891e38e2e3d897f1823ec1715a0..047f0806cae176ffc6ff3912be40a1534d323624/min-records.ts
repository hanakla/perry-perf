const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; switch (op) { case 0: const rows = [{ x: 1 }, { x: 2 }]; out.push(rows[0].x); case 1: out.push(rows[1].x); } return out; }
function* steps(op: number): any { yield 0; const out: number[] = []; switch (op) { case 0: const rows = [{ x: 1 }, { x: 2 }]; out.push(rows[0].x); case 1: out.push(rows[1].x); } yield out; }
console.log([t(() => run(0)), t(() => run(1)), t(() => [...steps(0)][1]), t(() => [...steps(1)][1])].join(' / '));
