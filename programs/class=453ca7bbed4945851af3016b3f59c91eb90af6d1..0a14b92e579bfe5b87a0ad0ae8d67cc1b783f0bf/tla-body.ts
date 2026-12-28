// A top-level await, and code in class bodies that reads the inner binding while the static elements run.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
await 0;
const early = [t(() => new A().v), t(() => typeof B)];
class A { v = 1; static make() { function* f() { yield new A().v; } return [...f()][0]; } static x = t(() => A.make()); }
class B { v = 2; static make() { class In { static go() { return new B().v; } } return In.go(); } static x = t(() => B.make()); }
await 0;
console.log(early.join(" "), "|", A.x, B.x, "|", t(() => new A().v), typeof B);
export {};
