// Functions outside a class, called by generators that are declared in the body of its methods, while the static elements run.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
class A { static n = 1; static make() { function* f() { yield readA(); } return [...f()][0]; } static x = t(() => A.make()); }
function readA() { return A.n; }
class B { static n = 2; static make() { function* f() { yield isB({}); } return [...f()][0]; } static x = t(() => B.make()); }
function isB(v: any) { return v instanceof B; }
class C { static n = 3; static make() { function* f() { const c = typeC(); yield c; } return [...f()][0]; } static x = t(() => C.make()); }
function typeC() { return typeof C; }
class D { static n = 4; static make() { function* f() { writeD(5); yield 5; } return [...f()][0]; } static x = t(() => D.make()); }
function writeD(v: number) { D.n = v; return D.n; }
const E = class In { static n = 6; static make() { function* f() { const v = readE(); yield v; } return [...f()][0]; } static x = t(() => In.make()); };
function readE() { return E.n; }
class F { static n = 7; static make() { function* f() { yield F.n; } return [...f()][0]; } static x = t(() => F.make()); }
class G { v = 8; static make() { function* f() { const v = makeG(); yield v; } return [...f()][0]; } static x = t(() => G.make()); }
function makeG() { return new G().v; }
console.log(A.x, B.x, C.x, D.x, E.x, F.x, G.x, "|", readA(), isB(new B()), typeC(), writeD(5), readE(), makeG());
