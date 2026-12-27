import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|!ReferenceError|n1|n1","62":"!ReferenceError|!ReferenceError|n1|n1","63":"!ReferenceError|!ReferenceError|s{\"x\":1}|s{\"x\":1}","64":"!ReferenceError|!ReferenceError|n3|n3","65":"!ReferenceError|!ReferenceError|btrue|btrue","66":"!ReferenceError|!ReferenceError|bfalse|bfalse","67":"!ReferenceError|!ReferenceError|bfalse|bfalse","68":"!ReferenceError|!ReferenceError|n1|n1","69":"!ReferenceError|!ReferenceError|bfalse|bfalse","70":"!ReferenceError|!ReferenceError|btrue|btrue","71":"!ReferenceError|!ReferenceError|snumber|snumber","72":"!ReferenceError|!ReferenceError|sstring|sstring","73":"!ReferenceError|!ReferenceError|sfunction|sfunction","74":"!ReferenceError|!ReferenceError|sfunction|sfunction","75":"!ReferenceError|!ReferenceError|sobject|sobject","76":"!ReferenceError|!ReferenceError|sfunction|sfunction","77":"!ReferenceError|!ReferenceError|btrue|btrue","78":"!ReferenceError|!ReferenceError|btrue|btrue","79":"!ReferenceError|!ReferenceError|sundefined|sundefined","80":"!ReferenceError|!ReferenceError|n3|n3"};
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
class Mc_61 { m(): any { return ({ ...v61 }).x; } static s(): any { return ({ ...v61 }).x; } }
const mc_61 = new Mc_61();
const mearly_61 = [attempt(() => mc_61.m()), attempt(() => Mc_61.s())];
const v61 = { x: 1 };
check(61, [...mearly_61, attempt(() => mc_61.m()), attempt(() => Mc_61.s())]);
// obj-keys
class Mc_62 { m(): any { return Object.keys(v62).length; } static s(): any { return Object.keys(v62).length; } }
const mc_62 = new Mc_62();
const mearly_62 = [attempt(() => mc_62.m()), attempt(() => Mc_62.s())];
const v62 = { x: 1 };
check(62, [...mearly_62, attempt(() => mc_62.m()), attempt(() => Mc_62.s())]);
// obj-json
class Mc_63 { m(): any { return JSON.stringify(v63); } static s(): any { return JSON.stringify(v63); } }
const mc_63 = new Mc_63();
const mearly_63 = [attempt(() => mc_63.m()), attempt(() => Mc_63.s())];
const v63 = { x: 1 };
check(63, [...mearly_63, attempt(() => mc_63.m()), attempt(() => Mc_63.s())]);
// obj-class-field
class Mc_64 { m(): any { return new v64.Inner(3).x; } static s(): any { return new v64.Inner(3).x; } }
const mc_64 = new Mc_64();
const mearly_64 = [attempt(() => mc_64.m()), attempt(() => Mc_64.s())];
const v64 = { Inner: Point };
check(64, [...mearly_64, attempt(() => mc_64.m()), attempt(() => Mc_64.s())]);
// obj-eq-self
class Mc_65 { m(): any { return v65 === v65; } static s(): any { return v65 === v65; } }
const mc_65 = new Mc_65();
const mearly_65 = [attempt(() => mc_65.m()), attempt(() => Mc_65.s())];
const v65 = { x: 1 };
check(65, [...mearly_65, attempt(() => mc_65.m()), attempt(() => Mc_65.s())]);
// obj-eq
class Mc_66 { m(): any { return (v66 as any) === table; } static s(): any { return (v66 as any) === table; } }
const mc_66 = new Mc_66();
const mearly_66 = [attempt(() => mc_66.m()), attempt(() => Mc_66.s())];
const v66 = { x: 1 };
check(66, [...mearly_66, attempt(() => mc_66.m()), attempt(() => Mc_66.s())]);
// obj-eq-null
class Mc_67 { m(): any { return (v67 as any) === null; } static s(): any { return (v67 as any) === null; } }
const mc_67 = new Mc_67();
const mearly_67 = [attempt(() => mc_67.m()), attempt(() => Mc_67.s())];
const v67 = { x: 1 };
check(67, [...mearly_67, attempt(() => mc_67.m()), attempt(() => Mc_67.s())]);
// obj-truthy
class Mc_68 { m(): any { return (v68 ? 1 : 2); } static s(): any { return (v68 ? 1 : 2); } }
const mc_68 = new Mc_68();
const mearly_68 = [attempt(() => mc_68.m()), attempt(() => Mc_68.s())];
const v68 = { x: 1 };
check(68, [...mearly_68, attempt(() => mc_68.m()), attempt(() => Mc_68.s())]);
// obj-not
class Mc_69 { m(): any { return !v69; } static s(): any { return !v69; } }
const mc_69 = new Mc_69();
const mearly_69 = [attempt(() => mc_69.m()), attempt(() => Mc_69.s())];
const v69 = { x: 1 };
check(69, [...mearly_69, attempt(() => mc_69.m()), attempt(() => Mc_69.s())]);
// obj-in
class Mc_70 { m(): any { return "x" in v70; } static s(): any { return "x" in v70; } }
const mc_70 = new Mc_70();
const mearly_70 = [attempt(() => mc_70.m()), attempt(() => Mc_70.s())];
const v70 = { x: 1 };
check(70, [...mearly_70, attempt(() => mc_70.m()), attempt(() => Mc_70.s())]);
// typeof-num
class Mc_71 { m(): any { return typeof v71; } static s(): any { return typeof v71; } }
const mc_71 = new Mc_71();
const mearly_71 = [attempt(() => mc_71.m()), attempt(() => Mc_71.s())];
const v71 = 3;
check(71, [...mearly_71, attempt(() => mc_71.m()), attempt(() => Mc_71.s())]);
// typeof-str
class Mc_72 { m(): any { return typeof v72; } static s(): any { return typeof v72; } }
const mc_72 = new Mc_72();
const mearly_72 = [attempt(() => mc_72.m()), attempt(() => Mc_72.s())];
const v72 = "s";
check(72, [...mearly_72, attempt(() => mc_72.m()), attempt(() => Mc_72.s())]);
// typeof-fn
class Mc_73 { m(): any { return typeof v73; } static s(): any { return typeof v73; } }
const mc_73 = new Mc_73();
const mearly_73 = [attempt(() => mc_73.m()), attempt(() => Mc_73.s())];
const v73 = named;
check(73, [...mearly_73, attempt(() => mc_73.m()), attempt(() => Mc_73.s())]);
// typeof-arrow
class Mc_74 { m(): any { return typeof v74; } static s(): any { return typeof v74; } }
const mc_74 = new Mc_74();
const mearly_74 = [attempt(() => mc_74.m()), attempt(() => Mc_74.s())];
const v74 = () => 1;
check(74, [...mearly_74, attempt(() => mc_74.m()), attempt(() => Mc_74.s())]);
// typeof-obj
class Mc_75 { m(): any { return typeof v75; } static s(): any { return typeof v75; } }
const mc_75 = new Mc_75();
const mearly_75 = [attempt(() => mc_75.m()), attempt(() => Mc_75.s())];
const v75 = { x: 1 };
check(75, [...mearly_75, attempt(() => mc_75.m()), attempt(() => Mc_75.s())]);
// typeof-class
class Mc_76 { m(): any { return typeof v76; } static s(): any { return typeof v76; } }
const mc_76 = new Mc_76();
const mearly_76 = [attempt(() => mc_76.m()), attempt(() => Mc_76.s())];
const v76 = Point;
check(76, [...mearly_76, attempt(() => mc_76.m()), attempt(() => Mc_76.s())]);
// typeof-eq
class Mc_77 { m(): any { return typeof v77 === "function"; } static s(): any { return typeof v77 === "function"; } }
const mc_77 = new Mc_77();
const mearly_77 = [attempt(() => mc_77.m()), attempt(() => Mc_77.s())];
const v77 = named;
check(77, [...mearly_77, attempt(() => mc_77.m()), attempt(() => Mc_77.s())]);
// typeof-eq-num
class Mc_78 { m(): any { return typeof v78 === "number"; } static s(): any { return typeof v78 === "number"; } }
const mc_78 = new Mc_78();
const mearly_78 = [attempt(() => mc_78.m()), attempt(() => Mc_78.s())];
const v78 = 3;
check(78, [...mearly_78, attempt(() => mc_78.m()), attempt(() => Mc_78.s())]);
// typeof-undef
class Mc_79 { m(): any { return typeof v79; } static s(): any { return typeof v79; } }
const mc_79 = new Mc_79();
const mearly_79 = [attempt(() => mc_79.m()), attempt(() => Mc_79.s())];
const v79 = undefined;
check(79, [...mearly_79, attempt(() => mc_79.m()), attempt(() => Mc_79.s())]);
// num-value
class Mc_80 { m(): any { return v80; } static s(): any { return v80; } }
const mc_80 = new Mc_80();
const mearly_80 = [attempt(() => mc_80.m()), attempt(() => Mc_80.s())];
const v80 = 3;
check(80, [...mearly_80, attempt(() => mc_80.m()), attempt(() => Mc_80.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
