const run = (f: () => any) => { try { return String(f()); } catch (e: any) { return e.name; } };
function late(C: any = class { m() { return b; } }, b: any = 3) { return new C().m(); }
function method(a: any = new (class { m() { return b; } })().m(), b: any = 3) { return a; }
function field(a: any = new (class { x = b; })().x, b: any = 3) { return a; }
function stat(a: any = (class { static x = b; }).x, b: any = 3) { return a; }
function heritage(a: any = class extends B {}, B: any = Object) { return typeof a; }
function inClosure(a: any = (() => { class C { m() { return b; } } return new C().m(); })(), b: any = 3) { return a; }
console.log([late, method, field, stat, heritage, inClosure].map((f) => f.name + "=" + run(f)).join(" "));
