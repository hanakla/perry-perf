function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; switch (op) { case 0: const got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); case 1: out.push(got.length); } return out; }
function* steps(op: number): any { yield 0; const out: number[] = []; switch (op) { case 0: const got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); case 1: out.push(got.length); } yield out; }
console.log([t(() => run(0)), t(() => run(1)), t(() => [...steps(0)][1]), t(() => [...steps(1)][1])].join(' / '));
