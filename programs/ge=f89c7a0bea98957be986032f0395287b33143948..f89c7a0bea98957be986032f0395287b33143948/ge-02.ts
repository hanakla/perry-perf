import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError","22":"!ReferenceError|n7|!ReferenceError","23":"!ReferenceError|n7|!ReferenceError","24":"!ReferenceError|n7|!ReferenceError","25":"!ReferenceError|n2|!ReferenceError","26":"!ReferenceError|snamed|!ReferenceError","27":"!ReferenceError|s2,3|!ReferenceError","28":"!ReferenceError|s2,1|!ReferenceError","29":"!ReferenceError|n3|!ReferenceError","30":"!ReferenceError|n7|!ReferenceError","31":"!ReferenceError|n2|!ReferenceError","32":"!ReferenceError|n2|!ReferenceError","33":"!ReferenceError|n1|!ReferenceError","34":"!ReferenceError|n5|!ReferenceError","35":"!ReferenceError|n2|!ReferenceError","36":"!ReferenceError|n1|!ReferenceError","37":"!ReferenceError|n3|!ReferenceError","38":"!ReferenceError|n4|!ReferenceError","39":"!ReferenceError|n7|!ReferenceError","40":"!ReferenceError|sobject|!ReferenceError"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
async function attemptAsync(f: () => Promise<any>): Promise<string> { try { return show(await f()); } catch (e) { return "!" + (e as any)?.name; } }
function mark(): number { marks++; return 3; }
function named(a: any, b?: any): any { return a + b; }
function named2(a: any): any { return a + 1; }
function restful(...r: any[]): any { return r.length; }
function defaulted(a: any, b: any = 10): any { return a + 10; }
function counting(): any { return arguments.length; }
function tagger(s: any, ...r: any[]): any { return s.length + r.length; }
function id(a: any): any { return a; }
function ignore(a: any): any { return 1; }
function second(a: any, b: any): any { return b; }
function empty(a: any): void {}
const ignoreArrow = (a: any): any => 1;
const aliasNamed = named;
const aliasKeys = Object.keys;
function typedAdd(a: number, b: number): number { return a + b; }
function typedLess(a: number, b: number): boolean { return a < b; }
function typedStr(a: string): string { return a + "z"; }
function* genFn(): any { yield 1; }
async function asyncFn(): Promise<number> { return 1; }
class Point {
  static count = 4;
  static make(x: number): Point { return new Point(x); }
  static seven(): number { return 7; }
  x: number;
  constructor(x: number) { this.x = x; }
  get(): number { return this.x; }
  five(): number { return 5; }
  nothing(): void {}
  ignore(a: any): number { return 1; }
  get half(): number { return this.x / 2; }
}
function OldPoint(this: any, x: number): void { this.x = x; }
const point = new Point(2);
let bad = "";
let ids = "";
let count = 0;
function show(v: any): string {
  const t = typeof v;
  if (t === "bigint") return "n" + v;
  if (t === "symbol" || t === "function") return t;
  if (v !== null && t === "object") return "obj";
  return t[0] + String(v);
}
function attempt(f: () => any): string {
  const before = marks;
  let r: string;
  try { r = show(f()); } catch (e) { r = "!" + ((e as any)?.name ?? "none"); }
  return marks === before ? r : r + "/" + (marks - before);
}
function check(id: number, got: string[]): void {
  count++;
  const g = got.join("|");
  if (process.env.TDZ_PRINT) { console.log("#" + id + " " + g); return; }
  if (g !== want[id]) { ids += " " + id; bad += " " + id + "=" + g.replaceAll("!ReferenceError", "R").slice(0, 14); }
  console.log("done " + id);
}
// dot-bind
function* ge_21(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v21 = named;
      yield v21.bind(null, 3)(4);
      return;
    default:
      yield v21.bind(null, 3)(4);
  }
}
function gr_21(at: number): any { const g = ge_21(at); g.next(); return g.next().value; }
check(21, [attempt(() => gr_21(1)), attempt(() => gr_21(0)), attempt(() => gr_21(1))]);
// arrow-dot-call
function* ge_22(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v22 = (a: any, b: any) => a + b;
      yield v22.call(null, 3, 4);
      return;
    default:
      yield v22.call(null, 3, 4);
  }
}
function gr_22(at: number): any { const g = ge_22(at); g.next(); return g.next().value; }
check(22, [attempt(() => gr_22(1)), attempt(() => gr_22(0)), attempt(() => gr_22(1))]);
// arrow-dot-apply
function* ge_23(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v23 = (a: any, b: any) => a + b;
      yield v23.apply(null, pair as any);
      return;
    default:
      yield v23.apply(null, pair as any);
  }
}
function gr_23(at: number): any { const g = ge_23(at); g.next(); return g.next().value; }
check(23, [attempt(() => gr_23(1)), attempt(() => gr_23(0)), attempt(() => gr_23(1))]);
// reflect-apply
function* ge_24(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v24 = named;
      yield Reflect.apply(v24, null, pair);
      return;
    default:
      yield Reflect.apply(v24, null, pair);
  }
}
function gr_24(at: number): any { const g = ge_24(at); g.next(); return g.next().value; }
check(24, [attempt(() => gr_24(1)), attempt(() => gr_24(0)), attempt(() => gr_24(1))]);
// fn-length
function* ge_25(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v25 = named;
      yield v25.length;
      return;
    default:
      yield v25.length;
  }
}
function gr_25(at: number): any { const g = ge_25(at); g.next(); return g.next().value; }
check(25, [attempt(() => gr_25(1)), attempt(() => gr_25(0)), attempt(() => gr_25(1))]);
// fn-name
function* ge_26(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v26 = named;
      yield v26.name;
      return;
    default:
      yield v26.name;
  }
}
function gr_26(at: number): any { const g = ge_26(at); g.next(); return g.next().value; }
check(26, [attempt(() => gr_26(1)), attempt(() => gr_26(0)), attempt(() => gr_26(1))]);
// as-callback
function* ge_27(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v27 = named2;
      yield [1, 2].map(v27 as any).join();
      return;
    default:
      yield [1, 2].map(v27 as any).join();
  }
}
function gr_27(at: number): any { const g = ge_27(at); g.next(); return g.next().value; }
check(27, [attempt(() => gr_27(1)), attempt(() => gr_27(0)), attempt(() => gr_27(1))]);
// sort-callback
function* ge_28(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v28 = (a: any, b: any) => b - a;
      yield [1, 2].sort(v28).join();
      return;
    default:
      yield [1, 2].sort(v28).join();
  }
}
function gr_28(at: number): any { const g = ge_28(at); g.next(); return g.next().value; }
check(28, [attempt(() => gr_28(1)), attempt(() => gr_28(0)), attempt(() => gr_28(1))]);
// tag
function* ge_29(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v29 = tagger;
      yield v29`a${1}b`;
      return;
    default:
      yield v29`a${1}b`;
  }
}
function gr_29(at: number): any { const g = ge_29(at); g.next(); return g.next().value; }
check(29, [attempt(() => gr_29(1)), attempt(() => gr_29(0)), attempt(() => gr_29(1))]);
// alias-of-alias
function* ge_30(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v30 = aliasNamed;
      yield v30(3, 4);
      return;
    default:
      yield v30(3, 4);
  }
}
function gr_30(at: number): any { const g = ge_30(at); g.next(); return g.next().value; }
check(30, [attempt(() => gr_30(1)), attempt(() => gr_30(0)), attempt(() => gr_30(1))]);
// new-class
function* ge_31(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v31 = Point;
      yield new (v31 as any)(2).x;
      return;
    default:
      yield new (v31 as any)(2).x;
  }
}
function gr_31(at: number): any { const g = ge_31(at); g.next(); return g.next().value; }
check(31, [attempt(() => gr_31(1)), attempt(() => gr_31(0)), attempt(() => gr_31(1))]);
// new-class-bare
function* ge_32(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v32 = Point;
      yield new v32(2).x;
      return;
    default:
      yield new v32(2).x;
  }
}
function gr_32(at: number): any { const g = ge_32(at); g.next(); return g.next().value; }
check(32, [attempt(() => gr_32(1)), attempt(() => gr_32(0)), attempt(() => gr_32(1))]);
// new-class-spread
function* ge_33(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v33 = Point;
      yield new v33(...(one as [number])).x;
      return;
    default:
      yield new v33(...(one as [number])).x;
  }
}
function gr_33(at: number): any { const g = ge_33(at); g.next(); return g.next().value; }
check(33, [attempt(() => gr_33(1)), attempt(() => gr_33(0)), attempt(() => gr_33(1))]);
// new-classexpr
function* ge_34(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v34 = class { x = 5; };
      yield new v34().x;
      return;
    default:
      yield new v34().x;
  }
}
function gr_34(at: number): any { const g = ge_34(at); g.next(); return g.next().value; }
check(34, [attempt(() => gr_34(1)), attempt(() => gr_34(0)), attempt(() => gr_34(1))]);
// new-fn
function* ge_35(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v35 = OldPoint;
      yield new (v35 as any)(2).x;
      return;
    default:
      yield new (v35 as any)(2).x;
  }
}
function gr_35(at: number): any { const g = ge_35(at); g.next(); return g.next().value; }
check(35, [attempt(() => gr_35(1)), attempt(() => gr_35(0)), attempt(() => gr_35(1))]);
// new-noargs
function* ge_36(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v36 = Point;
      yield (new (v36 as any), 1);
      return;
    default:
      yield (new (v36 as any), 1);
  }
}
function gr_36(at: number): any { const g = ge_36(at); g.next(); return g.next().value; }
check(36, [attempt(() => gr_36(1)), attempt(() => gr_36(0)), attempt(() => gr_36(1))]);
// static-method
function* ge_37(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v37 = Point;
      yield v37.make(3).x;
      return;
    default:
      yield v37.make(3).x;
  }
}
function gr_37(at: number): any { const g = ge_37(at); g.next(); return g.next().value; }
check(37, [attempt(() => gr_37(1)), attempt(() => gr_37(0)), attempt(() => gr_37(1))]);
// static-field
function* ge_38(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v38 = Point;
      yield v38.count;
      return;
    default:
      yield v38.count;
  }
}
function gr_38(at: number): any { const g = ge_38(at); g.next(); return g.next().value; }
check(38, [attempt(() => gr_38(1)), attempt(() => gr_38(0)), attempt(() => gr_38(1))]);
// static-pure
function* ge_39(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v39 = Point;
      yield v39.seven();
      return;
    default:
      yield v39.seven();
  }
}
function gr_39(at: number): any { const g = ge_39(at); g.next(); return g.next().value; }
check(39, [attempt(() => gr_39(1)), attempt(() => gr_39(0)), attempt(() => gr_39(1))]);
// proto
function* ge_40(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v40 = Point;
      yield typeof v40.prototype;
      return;
    default:
      yield typeof v40.prototype;
  }
}
function gr_40(at: number): any { const g = ge_40(at); g.next(); return g.next().value; }
check(40, [attempt(() => gr_40(1)), attempt(() => gr_40(0)), attempt(() => gr_40(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
