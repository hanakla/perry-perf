// %ArrayIteratorPrototype%.next does Get for each index below the current length.
let hits: string[] = [];
function one(a?: any): any { return a; }
function none(): string { return "none"; }
class C { m(a?: any): any { return a; } static s(a?: any): any { return a; } }
class P { a: any; constructor(a?: any) { this.a = a; } }
class D extends P { constructor(x: any) { super(...(x as [any])); } }
class M extends C { m(x?: any): any { return super.m(...(x as [any])); } }
const make: [string, () => any][] = [
  ["getter 0", () => { const l: any = [1, 2, 3]; l.__defineGetter__(0, () => (hits.push("0"), 10)); return l; }],
  ["getter 2", () => { const l: any = [1, 2, 3]; l.__defineGetter__(2, () => (hits.push("2"), 30)); return l; }],
  ["grows", () => { const l: any = [1, 2]; let n = 0; l.__defineGetter__(1, () => { hits.push("1"); if (n++ < 1) { l.push(5); l.__defineGetter__(2, () => (hits.push("late 2"), 6)); } return 2; }); return l; }],
  ["shrinks", () => { const l: any = [1, 2, 3, 4]; l.__defineGetter__(1, () => { hits.push("1"); l.length = 3; return 2; }); l.__defineGetter__(2, () => (hits.push("2"), 3)); return l; }],
  ["throws", () => { const l: any = [1, 2, 3]; l.__defineGetter__(1, () => { hits.push("1"); throw new RangeError("g"); }); return l; }],
  ["receiver", () => { const l: any = [1, 2]; l.__defineGetter__(1, function (this: any) { hits.push(String(this === l)); return 2; }); return l; }],
  ["setter only", () => { const l: any = [1, 2]; l.__defineSetter__(1, () => hits.push("set")); return l; }],
  ["plain", () => [1, 2, 3]],
];
const run = (x) => { let i = 0; const r = (one as any)(...x, i++); return `${r} ${i}`; };
const lines: string[] = [];
for (const [, source] of make) {
  let r; try { r = run(source()); } catch (e) { r = (e as Error).name; }
  lines.push(`${String(r)} [${hits.join()}]`); hits = [];
}
console.log(lines.join("; "));
export {};
