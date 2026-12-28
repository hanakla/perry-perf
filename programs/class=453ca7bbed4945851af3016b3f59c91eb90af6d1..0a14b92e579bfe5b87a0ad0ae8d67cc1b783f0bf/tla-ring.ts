// The same in a module that imports itself.
import * as self from "./tla-ring.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
await 0;
export class A { v = 1; static make() { function* f() { yield new A().v; } return [...f()][0]; } static x = t(() => A.make()); }
export class B { v = 2; static make() { class In { static go() { return new B().v; } } return In.go(); } static x = t(() => B.make()); }
await 0;
console.log(A.x, B.x, self.A === A);
