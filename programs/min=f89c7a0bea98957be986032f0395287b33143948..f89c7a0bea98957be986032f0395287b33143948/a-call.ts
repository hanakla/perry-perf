function add(a: number, b: number): number { return a + b; }
function run(op: number): number { switch (op) { case 0: const f = add; return f(1, 2); default: return f(3, 4); } }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
console.log([t(() => run(1)), t(() => run(0))].join(" "));
