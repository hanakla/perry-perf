// The class is constructed after its declaration alone.
const t = (f: () => unknown): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const uses = [() => withDefault()];
const run = () => { for (const f of uses) console.log(t(f)); };
class Reader { read(o: object) { return keys(o).length; } }
run();
const keys = Object.keys;
function withDefault(n = keys({ a: 1 }).length) { return n; }
run();
console.log(new Reader().read({ a: 1 }));
