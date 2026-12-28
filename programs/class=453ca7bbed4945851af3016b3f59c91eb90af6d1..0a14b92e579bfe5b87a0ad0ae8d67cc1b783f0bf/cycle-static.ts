// In an import cycle: an exported function calls a static method whose generator reads the inner binding.
import * as self from "./cycle-static.ts";
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
export function make() { return C.m(); }
export class C { static n = 1; static m() { function* g() { yield C.n; } return g().next().value; } static x = t(() => C.m()); }
export function build() { return D.m(); }
export class D { v = 2; static m() { function* g() { const d = new D(); yield d.v; } return [...g()][0]; } static x = t(() => D.m()); }
console.log(C.x, D.x, make(), build(), self.C === C);
