// A function outside the class, read through a function declared in the class body, while the static elements run.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
class C { static n = 1; static own = t(() => { function f() { return C.n; } return f(); }); static far = t(() => { function f() { return outside(); } return f(); }); static far2 = t(() => { function f() { return () => outside(); } return f()(); }); static far3 = t(() => { function f() { return isOne({}); } return f(); }); }
function outside() { return C.n; }
function isOne(v: any) { return v instanceof C; }
const E = class In { static n = 2; static own = t(() => { function f() { return In.n; } return f(); }); static far = t(() => { function f() { return outer(); } return f(); }); };
function outer() { return E.n; }
console.log(C.own, C.far, C.far2, C.far3, "|", E.own, E.far, "|", t(outside), t(outer));
