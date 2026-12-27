import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError|n1","42":"!ReferenceError|n1","43":"!ReferenceError|n1","44":"!ReferenceError|n1","45":"!ReferenceError|n1","46":"!ReferenceError|n1","47":"!ReferenceError|n1","48":"!ReferenceError|n1","49":"!ReferenceError|n1","50":"!ReferenceError|n1","51":"!ReferenceError|n1","52":"!ReferenceError|n1","53":"!ReferenceError|n1","54":"!ReferenceError|n1","55":"!ReferenceError|n1","56":"!ReferenceError|n1","57":"!ReferenceError|n1","58":"!ReferenceError|n1","59":"!ReferenceError|n1","60":"!ReferenceError|n1"};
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
// instanceof-right
function pd_41(q: any = (point instanceof v41), v41: any = Point): any { return q; }
check(41, [attempt(() => (pd_41 as any)()), attempt(() => (pd_41 as any)(1))]);
// instanceof-left
function pd_42(q: any = (v42 instanceof Point), v42: any = new Point(2)): any { return q; }
check(42, [attempt(() => (pd_42 as any)()), attempt(() => (pd_42 as any)(1))]);
// extends
function pd_43(q: any = (new (class extends v43 {})(2).x), v43: any = Point): any { return q; }
check(43, [attempt(() => (pd_43 as any)()), attempt(() => (pd_43 as any)(1))]);
// reflect-construct
function pd_44(q: any = (Reflect.construct(v44, one).x), v44: any = Point): any { return q; }
check(44, [attempt(() => (pd_44 as any)()), attempt(() => (pd_44 as any)(1))]);
// inst-method
function pd_45(q: any = (v45.get()), v45: any = new Point(2)): any { return q; }
check(45, [attempt(() => (pd_45 as any)()), attempt(() => (pd_45 as any)(1))]);
// inst-pure-method
function pd_46(q: any = (v46.five()), v46: any = new Point(2)): any { return q; }
check(46, [attempt(() => (pd_46 as any)()), attempt(() => (pd_46 as any)(1))]);
// inst-field
function pd_47(q: any = (v47.x), v47: any = new Point(2)): any { return q; }
check(47, [attempt(() => (pd_47 as any)()), attempt(() => (pd_47 as any)(1))]);
// inst-empty-method
function pd_48(q: any = ((v48.nothing(), 1)), v48: any = new Point(2)): any { return q; }
check(48, [attempt(() => (pd_48 as any)()), attempt(() => (pd_48 as any)(1))]);
// inst-getter
function pd_49(q: any = (v49.half), v49: any = new Point(2)): any { return q; }
check(49, [attempt(() => (pd_49 as any)()), attempt(() => (pd_49 as any)(1))]);
// inst-field-set
function pd_50(q: any = ((v50.x = 9)), v50: any = new Point(2)): any { return q; }
check(50, [attempt(() => (pd_50 as any)()), attempt(() => (pd_50 as any)(1))]);
// obj-method
function pd_51(q: any = (v51.add(3, 4)), v51: any = { add(a: any, b: any) { return a + b; } }): any { return q; }
check(51, [attempt(() => (pd_51 as any)()), attempt(() => (pd_51 as any)(1))]);
// obj-arrow
function pd_52(q: any = (v52.add(3, 4)), v52: any = { add: (a: any, b: any) => a + b }): any { return q; }
check(52, [attempt(() => (pd_52 as any)()), attempt(() => (pd_52 as any)(1))]);
// obj-prop
function pd_53(q: any = (v53.x), v53: any = { x: 1, y: 2 }): any { return q; }
check(53, [attempt(() => (pd_53 as any)()), attempt(() => (pd_53 as any)(1))]);
// obj-prop2
function pd_54(q: any = (v54.x + v54.y), v54: any = { x: 1, y: 2 }): any { return q; }
check(54, [attempt(() => (pd_54 as any)()), attempt(() => (pd_54 as any)(1))]);
// obj-set
function pd_55(q: any = ((v55.x = 9)), v55: any = { x: 1 }): any { return q; }
check(55, [attempt(() => (pd_55 as any)()), attempt(() => (pd_55 as any)(1))]);
// obj-nested
function pd_56(q: any = (v56.x.y), v56: any = { x: { y: 2 } }): any { return q; }
check(56, [attempt(() => (pd_56 as any)()), attempt(() => (pd_56 as any)(1))]);
// obj-miss
function pd_57(q: any = (v57.zz), v57: any = { x: 1 } as any): any { return q; }
check(57, [attempt(() => (pd_57 as any)()), attempt(() => (pd_57 as any)(1))]);
// obj-update
function pd_58(q: any = (v58.x++), v58: any = { x: 1 }): any { return q; }
check(58, [attempt(() => (pd_58 as any)()), attempt(() => (pd_58 as any)(1))]);
// obj-delete
function pd_59(q: any = (delete v59.x), v59: any = { x: 1 } as any): any { return q; }
check(59, [attempt(() => (pd_59 as any)()), attempt(() => (pd_59 as any)(1))]);
// obj-destruct
function pd_60(q: any = ((() => { const { x } = v60; return x; })()), v60: any = { x: 1 }): any { return q; }
check(60, [attempt(() => (pd_60 as any)()), attempt(() => (pd_60 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
