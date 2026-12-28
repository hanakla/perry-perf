// Valid programs: a method that holds a closure is called on a local instance, which the compiler can inline.
class A { v = 1; run() { return (() => new A().v)(); } static x = (() => { const o = new A(); return o.run(); })(); }
class B { v = 2; run() { const f = () => new B().v; return f(); } static x = 0; static { const o = new B(); B.x = o.run(); } }
class C { static n = 3; run() { return [0].map(() => C.n)[0]; } static x = (() => { const o = new C(); return o.run(); })(); }
class D { v = 4; run() { return () => new D().v; } static x = (() => { const o = new D(); return o.run()(); })(); }
class E { v = 5; run(k: number) { const f = (n: number) => new E().v + n; return f(k); } static x = (() => { const o = new E(); let s = 0; for (let i = 0; i < 2; i++) s += o.run(i); return s; })(); }
function a() { const o = new A(); return o.run(); }
function b() { const o = new B(); return o.run(); }
function c() { const o = new C(); return o.run(); }
function d() { const o = new D(); return o.run()(); }
function e() { const o = new E(); return o.run(0); }
const once = new A();
console.log(A.x, B.x, C.x, D.x, E.x, "|", a(), b(), c(), d(), e(), a() + b() + c() + d() + e(), once.run());
