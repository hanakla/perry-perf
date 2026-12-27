import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|n1","62":"!ReferenceError|n1","63":"!ReferenceError|n1","64":"!ReferenceError|n1","65":"!ReferenceError|n1","66":"!ReferenceError|n1","67":"!ReferenceError|n1","68":"!ReferenceError|n1","69":"!ReferenceError|n1","70":"!ReferenceError|n1","71":"!ReferenceError|n1","72":"!ReferenceError|n1","73":"!ReferenceError|n1","74":"!ReferenceError|n1","75":"!ReferenceError|n1","76":"!ReferenceError|n1","77":"!ReferenceError|n1","78":"!ReferenceError|n1","79":"!ReferenceError|n1","80":"!ReferenceError|n1"};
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
// obj-spread
function pd_61(q: any = (({ ...v61 }).x), v61: any = { x: 1 }): any { return q; }
check(61, [attempt(() => (pd_61 as any)()), attempt(() => (pd_61 as any)(1))]);
// obj-keys
function pd_62(q: any = (Object.keys(v62).length), v62: any = { x: 1 }): any { return q; }
check(62, [attempt(() => (pd_62 as any)()), attempt(() => (pd_62 as any)(1))]);
// obj-json
function pd_63(q: any = (JSON.stringify(v63)), v63: any = { x: 1 }): any { return q; }
check(63, [attempt(() => (pd_63 as any)()), attempt(() => (pd_63 as any)(1))]);
// obj-class-field
function pd_64(q: any = (new v64.Inner(3).x), v64: any = { Inner: Point }): any { return q; }
check(64, [attempt(() => (pd_64 as any)()), attempt(() => (pd_64 as any)(1))]);
// obj-eq-self
function pd_65(q: any = (v65 === v65), v65: any = { x: 1 }): any { return q; }
check(65, [attempt(() => (pd_65 as any)()), attempt(() => (pd_65 as any)(1))]);
// obj-eq
function pd_66(q: any = ((v66 as any) === table), v66: any = { x: 1 }): any { return q; }
check(66, [attempt(() => (pd_66 as any)()), attempt(() => (pd_66 as any)(1))]);
// obj-eq-null
function pd_67(q: any = ((v67 as any) === null), v67: any = { x: 1 }): any { return q; }
check(67, [attempt(() => (pd_67 as any)()), attempt(() => (pd_67 as any)(1))]);
// obj-truthy
function pd_68(q: any = ((v68 ? 1 : 2)), v68: any = { x: 1 }): any { return q; }
check(68, [attempt(() => (pd_68 as any)()), attempt(() => (pd_68 as any)(1))]);
// obj-not
function pd_69(q: any = (!v69), v69: any = { x: 1 }): any { return q; }
check(69, [attempt(() => (pd_69 as any)()), attempt(() => (pd_69 as any)(1))]);
// obj-in
function pd_70(q: any = ("x" in v70), v70: any = { x: 1 }): any { return q; }
check(70, [attempt(() => (pd_70 as any)()), attempt(() => (pd_70 as any)(1))]);
// typeof-num
function pd_71(q: any = (typeof v71), v71: any = 3): any { return q; }
check(71, [attempt(() => (pd_71 as any)()), attempt(() => (pd_71 as any)(1))]);
// typeof-str
function pd_72(q: any = (typeof v72), v72: any = "s"): any { return q; }
check(72, [attempt(() => (pd_72 as any)()), attempt(() => (pd_72 as any)(1))]);
// typeof-fn
function pd_73(q: any = (typeof v73), v73: any = named): any { return q; }
check(73, [attempt(() => (pd_73 as any)()), attempt(() => (pd_73 as any)(1))]);
// typeof-arrow
function pd_74(q: any = (typeof v74), v74: any = () => 1): any { return q; }
check(74, [attempt(() => (pd_74 as any)()), attempt(() => (pd_74 as any)(1))]);
// typeof-obj
function pd_75(q: any = (typeof v75), v75: any = { x: 1 }): any { return q; }
check(75, [attempt(() => (pd_75 as any)()), attempt(() => (pd_75 as any)(1))]);
// typeof-class
function pd_76(q: any = (typeof v76), v76: any = Point): any { return q; }
check(76, [attempt(() => (pd_76 as any)()), attempt(() => (pd_76 as any)(1))]);
// typeof-eq
function pd_77(q: any = (typeof v77 === "function"), v77: any = named): any { return q; }
check(77, [attempt(() => (pd_77 as any)()), attempt(() => (pd_77 as any)(1))]);
// typeof-eq-num
function pd_78(q: any = (typeof v78 === "number"), v78: any = 3): any { return q; }
check(78, [attempt(() => (pd_78 as any)()), attempt(() => (pd_78 as any)(1))]);
// typeof-undef
function pd_79(q: any = (typeof v79), v79: any = undefined): any { return q; }
check(79, [attempt(() => (pd_79 as any)()), attempt(() => (pd_79 as any)(1))]);
// num-value
function pd_80(q: any = (v80), v80: any = 3): any { return q; }
check(80, [attempt(() => (pd_80 as any)()), attempt(() => (pd_80 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
