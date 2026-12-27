function nested(op: number): number[] { const out: number[] = []; const v = [{ x: 1 }, { x: 2 }]; switch (op) { case 0: const first = v[0]; out.push(first.x); case 1: out.push(first.x + 1); } return out; }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
console.log(t(() => nested(0)) + " / " + t(() => nested(1)));
