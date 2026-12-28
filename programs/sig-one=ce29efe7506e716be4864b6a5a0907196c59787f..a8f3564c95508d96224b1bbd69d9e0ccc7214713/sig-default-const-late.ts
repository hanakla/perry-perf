// The default constructs a class, after its declaration alone.
const t = (f: () => unknown): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const uses = [() => withDefault()];
const run = () => { for (const f of uses) console.log(t(f)); };
const C = class { x = 1; };
function withDefault(n = new C().x) { return n; }
run();
