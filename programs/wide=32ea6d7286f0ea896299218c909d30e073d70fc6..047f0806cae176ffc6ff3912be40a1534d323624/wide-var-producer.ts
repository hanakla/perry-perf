function collect(k: number): number[] { const res: number[] = []; for (let i = 0; i < k; i++) res.push(i * 2); return res; }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function run(op: number) { const out: number[] = []; if (op === 0) { var got = collect(3); for (let j = 0; j < got.length; j++) out.push(got[j]); } out.push(got!.length); return out; }
console.log([t(() => run(0)), t(() => run(1))].join(' / '));
