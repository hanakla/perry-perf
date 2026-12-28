// A class nested in a class expression extends it by its inner name, while the static elements run.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
const A = class In { v = 1; static make() { return new (class extends In {})().v; } static x = t(() => In.make()); };
const B = class In { v = 2; static make() { const D = class extends In {}; return new D().v; } static x = t(() => In.make()); };
const C = class In { v = 3; static make() { class D extends In {} return new D().v; } static x = t(() => In.make()); };
const D = class In { v = 4; static make() { class M { static go() { return new (class extends In {})().v; } } return M.go(); } static x = t(() => In.make()); };
class E { v = 5; static make() { class M { static go() { return new (class extends E {})().v; } } return M.go(); } static x = t(() => E.make()); }
console.log(A.x, B.x, C.x, D.x, E.x);
