// Valid programs: a loop in a function calls a method that holds a closure, so the compiler copies the closure into the function.
class A { v = 1; run() { return (() => new A().v)(); } static x = new A().run(); }
class B { v = 2; run() { const f = () => new B().v; return f(); } static x = 0; static { const o = new B(); B.x = o.run(); } }
class C { static n = 3; run() { return [0].map(() => C.n)[0]; } static x = new C().run(); }
class D { v = 4; run() { return () => new D().v; } static x = new D().run()(); }
class E { static n = 5; run() { return (() => E.n)(); } static x = 0; static { for (let i = 0; i < 2; i++) { const o = new E(); E.x += o.run(); } } }
function a(k: number) { let s = 0; for (let i = 0; i < k; i++) { const o = new A(); s += o.run(); } return s; }
function b(k: number) { let s = 0; for (let i = 0; i < k; i++) { const o = new B(); s += o.run(); } return s; }
function c(k: number) { let s = 0; for (let i = 0; i < k; i++) { const o = new C(); s += o.run(); } return s; }
function d(k: number) { let s = 0; for (let i = 0; i < k; i++) { const o = new D(); s += o.run()(); } return s; }
function e(k: number) { const o = new E(); if (k > 5) { console.log("many"); } let s = 0; for (let i = 0; i < k; i++) s += o.run(); return s; }
console.log(A.x, B.x, C.x, D.x, E.x, "|", a(2), b(2), c(2), d(2), e(2));
