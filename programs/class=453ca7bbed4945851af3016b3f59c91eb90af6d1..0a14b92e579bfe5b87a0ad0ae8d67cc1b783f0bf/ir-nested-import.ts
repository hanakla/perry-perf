// The same with an import and exports, in no cycle.
import { three } from "./three.ts";
export class Base { static n = 2; v = 1; static make() { function* f() { yield new Base().v; } return [...f()][0]; } static nested() { class In { static go() { return new Base().v + Base.n; } } return In.go(); } }
export function once(): number { class D extends Base { x = three; } return new D().x + new D().v; }
function single(): number { class D extends Base { x = 4; } return new D().x + new D().v; }
export function many(k: number): number { class D extends Base { x = k; } return new D().x; }
let sum = once() + single(); for (let i = 0; i < 50; i++) sum += many(i) + Base.make() + Base.nested();
console.log(sum);
