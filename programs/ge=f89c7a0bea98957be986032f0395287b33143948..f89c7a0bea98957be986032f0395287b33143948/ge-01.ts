import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|n7|!ReferenceError","2":"!ReferenceError|nNaN|!ReferenceError","3":"!ReferenceError|n7|!ReferenceError","4":"!ReferenceError|n7/1|!ReferenceError","5":"!ReferenceError|n7|!ReferenceError","6":"!ReferenceError|n7/1|!ReferenceError","7":"!ReferenceError|n10|!ReferenceError","8":"!ReferenceError|n7|!ReferenceError","9":"!ReferenceError|n7|!ReferenceError","10":"!ReferenceError|n7|!ReferenceError","11":"!ReferenceError|n7|!ReferenceError","12":"!ReferenceError|n7|!ReferenceError","13":"!ReferenceError|n7|!ReferenceError","14":"!ReferenceError|n2|!ReferenceError","15":"!ReferenceError|n2|!ReferenceError","16":"!ReferenceError|n2|!ReferenceError","17":"!ReferenceError|n13|!ReferenceError","18":"!ReferenceError|n2|!ReferenceError","19":"!ReferenceError|n7|!ReferenceError","20":"!ReferenceError|n7|!ReferenceError"};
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
// call-decl
function* ge_1(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v1 = named;
      yield v1(3, 4);
      return;
    default:
      yield v1(3, 4);
  }
}
function gr_1(at: number): any { const g = ge_1(at); g.next(); return g.next().value; }
check(1, [attempt(() => gr_1(1)), attempt(() => gr_1(0)), attempt(() => gr_1(1))]);
// call-decl-1
function* ge_2(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v2 = named;
      yield v2(3);
      return;
    default:
      yield v2(3);
  }
}
function gr_2(at: number): any { const g = ge_2(at); g.next(); return g.next().value; }
check(2, [attempt(() => gr_2(1)), attempt(() => gr_2(0)), attempt(() => gr_2(1))]);
// call-decl-3
function* ge_3(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v3 = named;
      yield v3(3, 4, 5);
      return;
    default:
      yield v3(3, 4, 5);
  }
}
function gr_3(at: number): any { const g = ge_3(at); g.next(); return g.next().value; }
check(3, [attempt(() => gr_3(1)), attempt(() => gr_3(0)), attempt(() => gr_3(1))]);
// call-args-first
function* ge_4(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v4 = named;
      yield v4(mark(), 4);
      return;
    default:
      yield v4(mark(), 4);
  }
}
function gr_4(at: number): any { const g = ge_4(at); g.next(); return g.next().value; }
check(4, [attempt(() => gr_4(1)), attempt(() => gr_4(0)), attempt(() => gr_4(1))]);
// call-arrow
function* ge_5(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v5 = (a: any, b: any) => a + b;
      yield v5(3, 4);
      return;
    default:
      yield v5(3, 4);
  }
}
function gr_5(at: number): any { const g = ge_5(at); g.next(); return g.next().value; }
check(5, [attempt(() => gr_5(1)), attempt(() => gr_5(0)), attempt(() => gr_5(1))]);
// call-arrow-args
function* ge_6(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v6 = (a: any, b: any) => a + b;
      yield v6(mark(), 4);
      return;
    default:
      yield v6(mark(), 4);
  }
}
function gr_6(at: number): any { const g = ge_6(at); g.next(); return g.next().value; }
check(6, [attempt(() => gr_6(1)), attempt(() => gr_6(0)), attempt(() => gr_6(1))]);
// call-block-arrow
function* ge_7(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
      yield v7(3, 4);
      return;
    default:
      yield v7(3, 4);
  }
}
function gr_7(at: number): any { const g = ge_7(at); g.next(); return g.next().value; }
check(7, [attempt(() => gr_7(1)), attempt(() => gr_7(0)), attempt(() => gr_7(1))]);
// call-fnexpr
function* ge_8(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v8 = function (a: any, b: any) { return a + b; };
      yield v8(3, 4);
      return;
    default:
      yield v8(3, 4);
  }
}
function gr_8(at: number): any { const g = ge_8(at); g.next(); return g.next().value; }
check(8, [attempt(() => gr_8(1)), attempt(() => gr_8(0)), attempt(() => gr_8(1))]);
// call-const-arrow
function* ge_9(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v9 = () => 7;
      yield v9();
      return;
    default:
      yield v9();
  }
}
function gr_9(at: number): any { const g = ge_9(at); g.next(); return g.next().value; }
check(9, [attempt(() => gr_9(1)), attempt(() => gr_9(0)), attempt(() => gr_9(1))]);
// call-method-value
function* ge_10(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v10 = table.add;
      yield v10(3, 4);
      return;
    default:
      yield v10(3, 4);
  }
}
function gr_10(at: number): any { const g = ge_10(at); g.next(); return g.next().value; }
check(10, [attempt(() => gr_10(1)), attempt(() => gr_10(0)), attempt(() => gr_10(1))]);
// call-opt
function* ge_11(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v11 = named;
      yield v11?.(3, 4);
      return;
    default:
      yield v11?.(3, 4);
  }
}
function gr_11(at: number): any { const g = ge_11(at); g.next(); return g.next().value; }
check(11, [attempt(() => gr_11(1)), attempt(() => gr_11(0)), attempt(() => gr_11(1))]);
// spread-decl
function* ge_12(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v12 = named;
      yield v12(...pair);
      return;
    default:
      yield v12(...pair);
  }
}
function gr_12(at: number): any { const g = ge_12(at); g.next(); return g.next().value; }
check(12, [attempt(() => gr_12(1)), attempt(() => gr_12(0)), attempt(() => gr_12(1))]);
// spread-arrow
function* ge_13(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v13 = (a: any, b: any) => a + b;
      yield v13(...pair);
      return;
    default:
      yield v13(...pair);
  }
}
function gr_13(at: number): any { const g = ge_13(at); g.next(); return g.next().value; }
check(13, [attempt(() => gr_13(1)), attempt(() => gr_13(0)), attempt(() => gr_13(1))]);
// spread-rest
function* ge_14(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v14 = restful;
      yield v14(...pair);
      return;
    default:
      yield v14(...pair);
  }
}
function gr_14(at: number): any { const g = ge_14(at); g.next(); return g.next().value; }
check(14, [attempt(() => gr_14(1)), attempt(() => gr_14(0)), attempt(() => gr_14(1))]);
// spread-mixed
function* ge_15(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v15 = named;
      yield v15(1, ...one);
      return;
    default:
      yield v15(1, ...one);
  }
}
function gr_15(at: number): any { const g = ge_15(at); g.next(); return g.next().value; }
check(15, [attempt(() => gr_15(1)), attempt(() => gr_15(0)), attempt(() => gr_15(1))]);
// call-rest
function* ge_16(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v16 = restful;
      yield v16(3, 4);
      return;
    default:
      yield v16(3, 4);
  }
}
function gr_16(at: number): any { const g = ge_16(at); g.next(); return g.next().value; }
check(16, [attempt(() => gr_16(1)), attempt(() => gr_16(0)), attempt(() => gr_16(1))]);
// call-default
function* ge_17(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v17 = defaulted;
      yield v17(3);
      return;
    default:
      yield v17(3);
  }
}
function gr_17(at: number): any { const g = ge_17(at); g.next(); return g.next().value; }
check(17, [attempt(() => gr_17(1)), attempt(() => gr_17(0)), attempt(() => gr_17(1))]);
// call-args-obj
function* ge_18(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v18 = counting;
      yield v18(3, 4);
      return;
    default:
      yield v18(3, 4);
  }
}
function gr_18(at: number): any { const g = ge_18(at); g.next(); return g.next().value; }
check(18, [attempt(() => gr_18(1)), attempt(() => gr_18(0)), attempt(() => gr_18(1))]);
// dot-call
function* ge_19(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v19 = named;
      yield v19.call(null, 3, 4);
      return;
    default:
      yield v19.call(null, 3, 4);
  }
}
function gr_19(at: number): any { const g = ge_19(at); g.next(); return g.next().value; }
check(19, [attempt(() => gr_19(1)), attempt(() => gr_19(0)), attempt(() => gr_19(1))]);
// dot-apply
function* ge_20(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v20 = named;
      yield v20.apply(null, pair as any);
      return;
    default:
      yield v20.apply(null, pair as any);
  }
}
function gr_20(at: number): any { const g = ge_20(at); g.next(); return g.next().value; }
check(20, [attempt(() => gr_20(1)), attempt(() => gr_20(0)), attempt(() => gr_20(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
