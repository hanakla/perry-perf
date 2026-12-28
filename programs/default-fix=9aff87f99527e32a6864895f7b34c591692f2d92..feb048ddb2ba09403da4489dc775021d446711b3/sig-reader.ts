// A default that reads a const alias; another closure constructs a later class.
const t = (f: () => unknown): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const uses = [() => new Reader().read({ a: 1 }), () => withDefault()];
const run = () => { for (const f of uses) console.log(t(f)); };
class Reader { read(o: object) { return keys(o).length; } }
run();
const keys = Object.keys;
function withDefault(n = keys({ a: 1 }).length) { return n; }
run();
