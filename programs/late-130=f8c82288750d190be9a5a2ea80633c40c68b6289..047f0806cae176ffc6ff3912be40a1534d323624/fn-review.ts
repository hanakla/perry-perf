// The two inputs of the review.
const r: string[] = [];
try { class C { v = 1; static make() { function f() { return class extends C {}; } return f(); } static x = typeof C.make(); } r.push(C.x); } catch (e) { r.push(String(e)); }
class C2 { v = 1; static make() { function f() { return class extends C2 {}; } return f(); } static x = (() => { try { return typeof C2.make(); } catch (e) { return String(e); } })(); }
const N = class Inner { v = 1; static make() { function f() { return new Inner().v; } return f(); } static x = (() => { try { return Inner.make(); } catch (e) { return String(e); } })(); };
console.log(r.join(), "|", C2.x, "|", N.x);
