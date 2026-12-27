const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function* steps(op: number): any { yield 0; switch (op) { case 0: const n = 3; yield n; break; default: yield n; } }
function second(op: number): any { const g = steps(op); g.next(); return g.next().value; }
console.log(t(() => second(1)) + " " + t(() => second(0)));
