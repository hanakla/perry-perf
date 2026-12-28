import { seen } from "./reader-b.ts";
export function make() { return [1].map((n) => new Later(n).v)[0]; }
class Later { v: number; constructor(v: number) { this.v = v; } }
console.log("reader", seen, "owner", make());
