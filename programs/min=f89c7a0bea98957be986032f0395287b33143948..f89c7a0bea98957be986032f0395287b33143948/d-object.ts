const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const early = t(() => count({ a: 1 }));
const keys = Object.keys;
function count(o: object): number { return keys(o).length; }
console.log(early + " " + t(() => count({ a: 1 })));
