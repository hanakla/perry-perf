// Valid programs: a function declared in a class body uses the class while a static element runs.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
class R { v = 10; static make() { function f() { return new R().v; } return f(); } static x = t(() => R.make()); }
class S { static make() { function f() { return class extends S {}; } return typeof f(); } static x = t(() => S.make()); }
class T { static n = 12; static make() { function f() { function g() { return T.n; } return g(); } return f(); } static x = t(() => T.make()); }
class U { v = 13; static x = ""; static { function f() { class D { static go() { return new U().v; } } return D.go(); } U.x = t(f); } }
class W { v = 14; static make() { function* f() { yield new W().v; } return [...f()][0]; } static x = t(() => W.make()); }
class X { v = 15; run() { function f() { return new X().v; } return f(); } static x = t(() => new X().run()); }
class Y { v = 16; static make() { function f() { return (() => new Y().v)(); } return f(); } static x = t(() => Y.make()); }
class AA { static n = 17; static make() { function f() { return [0].map(() => AA.n)[0]; } return f(); } static x = t(() => AA.make()); }
const V = class Inner { v = 5; static make() { function f() { return new Inner().v; } return f(); } static x = t(() => Inner.make()); };
const Z = class Inner { static n = 6; static make() { function f() { return () => Inner.n; } return f()(); } static x = t(() => Inner.make()); };
console.log(R.x, S.x, T.x, U.x, W.x, X.x, Y.x, AA.x, "|", V.x, Z.x);
