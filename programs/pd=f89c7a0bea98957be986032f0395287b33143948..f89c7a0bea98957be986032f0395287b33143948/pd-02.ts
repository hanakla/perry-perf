import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|n1","22":"!ReferenceError|n1","23":"!ReferenceError|n1","24":"!ReferenceError|n1","25":"!ReferenceError|n1","26":"!ReferenceError|n1","27":"!ReferenceError|n1","28":"!ReferenceError|n1","29":"!ReferenceError|n1","30":"!ReferenceError|n1","31":"!ReferenceError|n1","32":"!ReferenceError|n1","33":"!ReferenceError|n1","34":"!ReferenceError|n1","35":"!ReferenceError|n1","36":"!ReferenceError|n1","37":"!ReferenceError|n1","38":"!ReferenceError|n1","39":"!ReferenceError|n1","40":"!ReferenceError|n1"};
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
function pd_21(q: any = (v21.bind(null, 3)(4)), v21: any = named): any { return q; }
check(21, [attempt(() => (pd_21 as any)()), attempt(() => (pd_21 as any)(1))]);
// arrow-dot-call
function pd_22(q: any = (v22.call(null, 3, 4)), v22: any = (a: any, b: any) => a + b): any { return q; }
check(22, [attempt(() => (pd_22 as any)()), attempt(() => (pd_22 as any)(1))]);
// arrow-dot-apply
function pd_23(q: any = (v23.apply(null, pair as any)), v23: any = (a: any, b: any) => a + b): any { return q; }
check(23, [attempt(() => (pd_23 as any)()), attempt(() => (pd_23 as any)(1))]);
// reflect-apply
function pd_24(q: any = (Reflect.apply(v24, null, pair)), v24: any = named): any { return q; }
check(24, [attempt(() => (pd_24 as any)()), attempt(() => (pd_24 as any)(1))]);
// fn-length
function pd_25(q: any = (v25.length), v25: any = named): any { return q; }
check(25, [attempt(() => (pd_25 as any)()), attempt(() => (pd_25 as any)(1))]);
// fn-name
function pd_26(q: any = (v26.name), v26: any = named): any { return q; }
check(26, [attempt(() => (pd_26 as any)()), attempt(() => (pd_26 as any)(1))]);
// as-callback
function pd_27(q: any = ([1, 2].map(v27 as any).join()), v27: any = named2): any { return q; }
check(27, [attempt(() => (pd_27 as any)()), attempt(() => (pd_27 as any)(1))]);
// sort-callback
function pd_28(q: any = ([1, 2].sort(v28).join()), v28: any = (a: any, b: any) => b - a): any { return q; }
check(28, [attempt(() => (pd_28 as any)()), attempt(() => (pd_28 as any)(1))]);
// tag
function pd_29(q: any = (v29`a${1}b`), v29: any = tagger): any { return q; }
check(29, [attempt(() => (pd_29 as any)()), attempt(() => (pd_29 as any)(1))]);
// alias-of-alias
function pd_30(q: any = (v30(3, 4)), v30: any = aliasNamed): any { return q; }
check(30, [attempt(() => (pd_30 as any)()), attempt(() => (pd_30 as any)(1))]);
// new-class
function pd_31(q: any = (new (v31 as any)(2).x), v31: any = Point): any { return q; }
check(31, [attempt(() => (pd_31 as any)()), attempt(() => (pd_31 as any)(1))]);
// new-class-bare
function pd_32(q: any = (new v32(2).x), v32: any = Point): any { return q; }
check(32, [attempt(() => (pd_32 as any)()), attempt(() => (pd_32 as any)(1))]);
// new-class-spread
function pd_33(q: any = (new v33(...(one as [number])).x), v33: any = Point): any { return q; }
check(33, [attempt(() => (pd_33 as any)()), attempt(() => (pd_33 as any)(1))]);
// new-classexpr
function pd_34(q: any = (new v34().x), v34: any = class { x = 5; }): any { return q; }
check(34, [attempt(() => (pd_34 as any)()), attempt(() => (pd_34 as any)(1))]);
// new-fn
function pd_35(q: any = (new (v35 as any)(2).x), v35: any = OldPoint): any { return q; }
check(35, [attempt(() => (pd_35 as any)()), attempt(() => (pd_35 as any)(1))]);
// new-noargs
function pd_36(q: any = ((new (v36 as any), 1)), v36: any = Point): any { return q; }
check(36, [attempt(() => (pd_36 as any)()), attempt(() => (pd_36 as any)(1))]);
// static-method
function pd_37(q: any = (v37.make(3).x), v37: any = Point): any { return q; }
check(37, [attempt(() => (pd_37 as any)()), attempt(() => (pd_37 as any)(1))]);
// static-field
function pd_38(q: any = (v38.count), v38: any = Point): any { return q; }
check(38, [attempt(() => (pd_38 as any)()), attempt(() => (pd_38 as any)(1))]);
// static-pure
function pd_39(q: any = (v39.seven()), v39: any = Point): any { return q; }
check(39, [attempt(() => (pd_39 as any)()), attempt(() => (pd_39 as any)(1))]);
// proto
function pd_40(q: any = (typeof v40.prototype), v40: any = Point): any { return q; }
check(40, [attempt(() => (pd_40 as any)()), attempt(() => (pd_40 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
