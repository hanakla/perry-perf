const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; switch (op) { case 0: const sizes = [10, 20, 30]; out.push(sizes[0]); case 1: out.push(sizes[1]); } return out; }
function* steps(op: number): any { yield 0; const out: number[] = []; switch (op) { case 0: const sizes = [10, 20, 30]; out.push(sizes[0]); case 1: out.push(sizes[1]); } yield out; }
console.log([t(() => run(0)), t(() => run(1)), t(() => [...steps(0)][1]), t(() => [...steps(1)][1])].join(' / '));
