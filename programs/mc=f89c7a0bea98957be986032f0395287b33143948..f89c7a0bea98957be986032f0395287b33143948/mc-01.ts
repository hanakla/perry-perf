import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|!ReferenceError|n7|n7","2":"!ReferenceError|!ReferenceError|nNaN|nNaN","3":"!ReferenceError|!ReferenceError|n7|n7","4":"!ReferenceError|!ReferenceError|n7/1|n7/1","5":"!ReferenceError|!ReferenceError|n7|n7","6":"!ReferenceError|!ReferenceError|n7/1|n7/1","7":"!ReferenceError|!ReferenceError|n10|n10","8":"!ReferenceError|!ReferenceError|n7|n7","9":"!ReferenceError|!ReferenceError|n7|n7","10":"!ReferenceError|!ReferenceError|n7|n7","11":"!ReferenceError|!ReferenceError|n7|n7","12":"!ReferenceError|!ReferenceError|n7|n7","13":"!ReferenceError|!ReferenceError|n7|n7","14":"!ReferenceError|!ReferenceError|n2|n2","15":"!ReferenceError|!ReferenceError|n2|n2","16":"!ReferenceError|!ReferenceError|n2|n2","17":"!ReferenceError|!ReferenceError|n13|n13","18":"!ReferenceError|!ReferenceError|n2|n2","19":"!ReferenceError|!ReferenceError|n7|n7","20":"!ReferenceError|!ReferenceError|n7|n7"};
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
class Mc_1 { m(): any { return v1(3, 4); } static s(): any { return v1(3, 4); } }
const mc_1 = new Mc_1();
const mearly_1 = [attempt(() => mc_1.m()), attempt(() => Mc_1.s())];
const v1 = named;
check(1, [...mearly_1, attempt(() => mc_1.m()), attempt(() => Mc_1.s())]);
// call-decl-1
class Mc_2 { m(): any { return v2(3); } static s(): any { return v2(3); } }
const mc_2 = new Mc_2();
const mearly_2 = [attempt(() => mc_2.m()), attempt(() => Mc_2.s())];
const v2 = named;
check(2, [...mearly_2, attempt(() => mc_2.m()), attempt(() => Mc_2.s())]);
// call-decl-3
class Mc_3 { m(): any { return v3(3, 4, 5); } static s(): any { return v3(3, 4, 5); } }
const mc_3 = new Mc_3();
const mearly_3 = [attempt(() => mc_3.m()), attempt(() => Mc_3.s())];
const v3 = named;
check(3, [...mearly_3, attempt(() => mc_3.m()), attempt(() => Mc_3.s())]);
// call-args-first
class Mc_4 { m(): any { return v4(mark(), 4); } static s(): any { return v4(mark(), 4); } }
const mc_4 = new Mc_4();
const mearly_4 = [attempt(() => mc_4.m()), attempt(() => Mc_4.s())];
const v4 = named;
check(4, [...mearly_4, attempt(() => mc_4.m()), attempt(() => Mc_4.s())]);
// call-arrow
class Mc_5 { m(): any { return v5(3, 4); } static s(): any { return v5(3, 4); } }
const mc_5 = new Mc_5();
const mearly_5 = [attempt(() => mc_5.m()), attempt(() => Mc_5.s())];
const v5 = (a: any, b: any) => a + b;
check(5, [...mearly_5, attempt(() => mc_5.m()), attempt(() => Mc_5.s())]);
// call-arrow-args
class Mc_6 { m(): any { return v6(mark(), 4); } static s(): any { return v6(mark(), 4); } }
const mc_6 = new Mc_6();
const mearly_6 = [attempt(() => mc_6.m()), attempt(() => Mc_6.s())];
const v6 = (a: any, b: any) => a + b;
check(6, [...mearly_6, attempt(() => mc_6.m()), attempt(() => Mc_6.s())]);
// call-block-arrow
class Mc_7 { m(): any { return v7(3, 4); } static s(): any { return v7(3, 4); } }
const mc_7 = new Mc_7();
const mearly_7 = [attempt(() => mc_7.m()), attempt(() => Mc_7.s())];
const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
check(7, [...mearly_7, attempt(() => mc_7.m()), attempt(() => Mc_7.s())]);
// call-fnexpr
class Mc_8 { m(): any { return v8(3, 4); } static s(): any { return v8(3, 4); } }
const mc_8 = new Mc_8();
const mearly_8 = [attempt(() => mc_8.m()), attempt(() => Mc_8.s())];
const v8 = function (a: any, b: any) { return a + b; };
check(8, [...mearly_8, attempt(() => mc_8.m()), attempt(() => Mc_8.s())]);
// call-const-arrow
class Mc_9 { m(): any { return v9(); } static s(): any { return v9(); } }
const mc_9 = new Mc_9();
const mearly_9 = [attempt(() => mc_9.m()), attempt(() => Mc_9.s())];
const v9 = () => 7;
check(9, [...mearly_9, attempt(() => mc_9.m()), attempt(() => Mc_9.s())]);
// call-method-value
class Mc_10 { m(): any { return v10(3, 4); } static s(): any { return v10(3, 4); } }
const mc_10 = new Mc_10();
const mearly_10 = [attempt(() => mc_10.m()), attempt(() => Mc_10.s())];
const v10 = table.add;
check(10, [...mearly_10, attempt(() => mc_10.m()), attempt(() => Mc_10.s())]);
// call-opt
class Mc_11 { m(): any { return v11?.(3, 4); } static s(): any { return v11?.(3, 4); } }
const mc_11 = new Mc_11();
const mearly_11 = [attempt(() => mc_11.m()), attempt(() => Mc_11.s())];
const v11 = named;
check(11, [...mearly_11, attempt(() => mc_11.m()), attempt(() => Mc_11.s())]);
// spread-decl
class Mc_12 { m(): any { return v12(...pair); } static s(): any { return v12(...pair); } }
const mc_12 = new Mc_12();
const mearly_12 = [attempt(() => mc_12.m()), attempt(() => Mc_12.s())];
const v12 = named;
check(12, [...mearly_12, attempt(() => mc_12.m()), attempt(() => Mc_12.s())]);
// spread-arrow
class Mc_13 { m(): any { return v13(...pair); } static s(): any { return v13(...pair); } }
const mc_13 = new Mc_13();
const mearly_13 = [attempt(() => mc_13.m()), attempt(() => Mc_13.s())];
const v13 = (a: any, b: any) => a + b;
check(13, [...mearly_13, attempt(() => mc_13.m()), attempt(() => Mc_13.s())]);
// spread-rest
class Mc_14 { m(): any { return v14(...pair); } static s(): any { return v14(...pair); } }
const mc_14 = new Mc_14();
const mearly_14 = [attempt(() => mc_14.m()), attempt(() => Mc_14.s())];
const v14 = restful;
check(14, [...mearly_14, attempt(() => mc_14.m()), attempt(() => Mc_14.s())]);
// spread-mixed
class Mc_15 { m(): any { return v15(1, ...one); } static s(): any { return v15(1, ...one); } }
const mc_15 = new Mc_15();
const mearly_15 = [attempt(() => mc_15.m()), attempt(() => Mc_15.s())];
const v15 = named;
check(15, [...mearly_15, attempt(() => mc_15.m()), attempt(() => Mc_15.s())]);
// call-rest
class Mc_16 { m(): any { return v16(3, 4); } static s(): any { return v16(3, 4); } }
const mc_16 = new Mc_16();
const mearly_16 = [attempt(() => mc_16.m()), attempt(() => Mc_16.s())];
const v16 = restful;
check(16, [...mearly_16, attempt(() => mc_16.m()), attempt(() => Mc_16.s())]);
// call-default
class Mc_17 { m(): any { return v17(3); } static s(): any { return v17(3); } }
const mc_17 = new Mc_17();
const mearly_17 = [attempt(() => mc_17.m()), attempt(() => Mc_17.s())];
const v17 = defaulted;
check(17, [...mearly_17, attempt(() => mc_17.m()), attempt(() => Mc_17.s())]);
// call-args-obj
class Mc_18 { m(): any { return v18(3, 4); } static s(): any { return v18(3, 4); } }
const mc_18 = new Mc_18();
const mearly_18 = [attempt(() => mc_18.m()), attempt(() => Mc_18.s())];
const v18 = counting;
check(18, [...mearly_18, attempt(() => mc_18.m()), attempt(() => Mc_18.s())]);
// dot-call
class Mc_19 { m(): any { return v19.call(null, 3, 4); } static s(): any { return v19.call(null, 3, 4); } }
const mc_19 = new Mc_19();
const mearly_19 = [attempt(() => mc_19.m()), attempt(() => Mc_19.s())];
const v19 = named;
check(19, [...mearly_19, attempt(() => mc_19.m()), attempt(() => Mc_19.s())]);
// dot-apply
class Mc_20 { m(): any { return v20.apply(null, pair as any); } static s(): any { return v20.apply(null, pair as any); } }
const mc_20 = new Mc_20();
const mearly_20 = [attempt(() => mc_20.m()), attempt(() => Mc_20.s())];
const v20 = named;
check(20, [...mearly_20, attempt(() => mc_20.m()), attempt(() => Mc_20.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
