import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|n1","2":"!ReferenceError|n1","3":"!ReferenceError|n1","4":"!ReferenceError|n1","5":"!ReferenceError|n1","6":"!ReferenceError|n1","7":"!ReferenceError|n1","8":"!ReferenceError|n1","9":"!ReferenceError|n1","10":"!ReferenceError|n1","11":"!ReferenceError|n1","12":"!ReferenceError|n1","13":"!ReferenceError|n1","14":"!ReferenceError|n1","15":"!ReferenceError|n1","16":"!ReferenceError|n1","17":"!ReferenceError|n1","18":"!ReferenceError|n1","19":"!ReferenceError|n1","20":"!ReferenceError|n1"};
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
function pd_1(q: any = (v1(3, 4)), v1: any = named): any { return q; }
check(1, [attempt(() => (pd_1 as any)()), attempt(() => (pd_1 as any)(1))]);
// call-decl-1
function pd_2(q: any = (v2(3)), v2: any = named): any { return q; }
check(2, [attempt(() => (pd_2 as any)()), attempt(() => (pd_2 as any)(1))]);
// call-decl-3
function pd_3(q: any = (v3(3, 4, 5)), v3: any = named): any { return q; }
check(3, [attempt(() => (pd_3 as any)()), attempt(() => (pd_3 as any)(1))]);
// call-args-first
function pd_4(q: any = (v4(mark(), 4)), v4: any = named): any { return q; }
check(4, [attempt(() => (pd_4 as any)()), attempt(() => (pd_4 as any)(1))]);
// call-arrow
function pd_5(q: any = (v5(3, 4)), v5: any = (a: any, b: any) => a + b): any { return q; }
check(5, [attempt(() => (pd_5 as any)()), attempt(() => (pd_5 as any)(1))]);
// call-arrow-args
function pd_6(q: any = (v6(mark(), 4)), v6: any = (a: any, b: any) => a + b): any { return q; }
check(6, [attempt(() => (pd_6 as any)()), attempt(() => (pd_6 as any)(1))]);
// call-block-arrow
function pd_7(q: any = (v7(3, 4)), v7: any = (a: any, b: any) => { const t = a * 2; return t + b; }): any { return q; }
check(7, [attempt(() => (pd_7 as any)()), attempt(() => (pd_7 as any)(1))]);
// call-fnexpr
function pd_8(q: any = (v8(3, 4)), v8: any = function (a: any, b: any) { return a + b; }): any { return q; }
check(8, [attempt(() => (pd_8 as any)()), attempt(() => (pd_8 as any)(1))]);
// call-const-arrow
function pd_9(q: any = (v9()), v9: any = () => 7): any { return q; }
check(9, [attempt(() => (pd_9 as any)()), attempt(() => (pd_9 as any)(1))]);
// call-method-value
function pd_10(q: any = (v10(3, 4)), v10: any = table.add): any { return q; }
check(10, [attempt(() => (pd_10 as any)()), attempt(() => (pd_10 as any)(1))]);
// call-opt
function pd_11(q: any = (v11?.(3, 4)), v11: any = named): any { return q; }
check(11, [attempt(() => (pd_11 as any)()), attempt(() => (pd_11 as any)(1))]);
// spread-decl
function pd_12(q: any = (v12(...pair)), v12: any = named): any { return q; }
check(12, [attempt(() => (pd_12 as any)()), attempt(() => (pd_12 as any)(1))]);
// spread-arrow
function pd_13(q: any = (v13(...pair)), v13: any = (a: any, b: any) => a + b): any { return q; }
check(13, [attempt(() => (pd_13 as any)()), attempt(() => (pd_13 as any)(1))]);
// spread-rest
function pd_14(q: any = (v14(...pair)), v14: any = restful): any { return q; }
check(14, [attempt(() => (pd_14 as any)()), attempt(() => (pd_14 as any)(1))]);
// spread-mixed
function pd_15(q: any = (v15(1, ...one)), v15: any = named): any { return q; }
check(15, [attempt(() => (pd_15 as any)()), attempt(() => (pd_15 as any)(1))]);
// call-rest
function pd_16(q: any = (v16(3, 4)), v16: any = restful): any { return q; }
check(16, [attempt(() => (pd_16 as any)()), attempt(() => (pd_16 as any)(1))]);
// call-default
function pd_17(q: any = (v17(3)), v17: any = defaulted): any { return q; }
check(17, [attempt(() => (pd_17 as any)()), attempt(() => (pd_17 as any)(1))]);
// call-args-obj
function pd_18(q: any = (v18(3, 4)), v18: any = counting): any { return q; }
check(18, [attempt(() => (pd_18 as any)()), attempt(() => (pd_18 as any)(1))]);
// dot-call
function pd_19(q: any = (v19.call(null, 3, 4)), v19: any = named): any { return q; }
check(19, [attempt(() => (pd_19 as any)()), attempt(() => (pd_19 as any)(1))]);
// dot-apply
function pd_20(q: any = (v20.apply(null, pair as any)), v20: any = named): any { return q; }
check(20, [attempt(() => (pd_20 as any)()), attempt(() => (pd_20 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
