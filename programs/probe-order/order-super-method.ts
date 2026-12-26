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
const short = (s: string): string => s.replace("RangeError", "R").replace("TypeError", "T").replace("ReferenceError", "Ref");
const run = (x) => { let n = -1; class D extends C { m(): string { let i = 0; try { return super.m(...(x as [any]), i++); } finally { n = i; } } } let r; try { r = new D().m(); } catch (e) { r = name(e); } return `${r} ${n}`; };
console.log(sources.map(([, make]) => short(run(make()))).join("; "));
export {};
