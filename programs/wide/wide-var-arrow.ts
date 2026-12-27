const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; if (op === 0) { var next = (x: number) => x + 1; out.push(next(4)); } out.push(next!(5)); return out; }
console.log([t(() => run(0)), t(() => run(1))].join(' / '));
