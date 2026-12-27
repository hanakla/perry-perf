const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; for (const limits = [{ n: 2 + op }]; out.length < limits[0].n; ) out.push(limits[0].n); return out; }
console.log([t(() => run(0)), t(() => run(1))].join(' / '));
