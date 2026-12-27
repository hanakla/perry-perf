const o: any = {};
function run(op: number): void { switch (op) { case 0: const KEY = "name"; o[KEY] = 1; break; default: o[KEY] = 2; } }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
console.log([t(() => run(1)), JSON.stringify(o)].join(" "));
