// ArgumentListEvaluation left to right, on every route a spread call can take.
const log: string[] = [];
function two(a?: any, b?: any): string { return `${String(a)}|${String(b)}`; }
class C { m(a?: any, b?: any): string { return two(a, b); } static s(a?: any, b?: any): string { return two(a, b); } }
class P { a: any; b: any; constructor(a?: any, b?: any) { this.a = a; this.b = b; } }
function Old(this: any, a?: any, b?: any) { this.a = a; this.b = b; }
const sources: [string, () => any][] = [
  ["array", () => [1]],
  ["number", () => 5],
  ["undefined", () => undefined],
  ["not callable", () => ({ [Symbol.iterator]: 1 })],
  ["next throws", () => ({ [Symbol.iterator]: () => ({ next() { throw new RangeError("n"); } }) })],
  ["done throws", () => ({ [Symbol.iterator]: () => ({ next: () => ({ get done(): boolean { throw new RangeError("d"); } }) }) })],
  ["value throws", () => ({ [Symbol.iterator]: () => ({ next: () => ({ done: false, get value(): any { throw new RangeError("v"); } }) }) })],
  ["not an object", () => ({ [Symbol.iterator]: () => ({ next: () => 1 }) })],
];
const name = (e: unknown) => (e as Error).name;
// `this` before super().
class B { }
const early: string[] = [];
class E extends B { constructor(x: any) { try { (two as any)(...x, this); } catch (e) { early.push(name(e)); } try { new (P as any)(...x, this); } catch (e) { early.push(name(e)); } super(); } }
for (const [, make] of sources) new E(make());
console.log(early.map((n) => n.slice(0, 3)).join());
export {};
