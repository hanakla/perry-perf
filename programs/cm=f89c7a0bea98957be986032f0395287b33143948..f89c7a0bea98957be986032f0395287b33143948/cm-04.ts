import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|n1","62":"!ReferenceError|n1","63":"!ReferenceError|s{\"x\":1}","64":"!ReferenceError|n3","65":"!ReferenceError|btrue","66":"!ReferenceError|bfalse","67":"!ReferenceError|bfalse","68":"!ReferenceError|n1","69":"!ReferenceError|bfalse","70":"!ReferenceError|btrue","71":"!ReferenceError|snumber","72":"!ReferenceError|sstring","73":"!ReferenceError|sfunction","74":"!ReferenceError|sfunction","75":"!ReferenceError|sobject","76":"!ReferenceError|sfunction","77":"!ReferenceError|btrue","78":"!ReferenceError|btrue","79":"!ReferenceError|sundefined","80":"!ReferenceError|n3"};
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
function cm_61(): string[] {
  class Early { m(): any { return ({ ...v61 }).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v61 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(61, cm_61());
// obj-keys
function cm_62(): string[] {
  class Early { m(): any { return Object.keys(v62).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v62 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(62, cm_62());
// obj-json
function cm_63(): string[] {
  class Early { m(): any { return JSON.stringify(v63); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v63 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(63, cm_63());
// obj-class-field
function cm_64(): string[] {
  class Early { m(): any { return new v64.Inner(3).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v64 = { Inner: Point };
  return [early, attempt(() => e.m())];
}
check(64, cm_64());
// obj-eq-self
function cm_65(): string[] {
  class Early { m(): any { return v65 === v65; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v65 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(65, cm_65());
// obj-eq
function cm_66(): string[] {
  class Early { m(): any { return (v66 as any) === table; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v66 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(66, cm_66());
// obj-eq-null
function cm_67(): string[] {
  class Early { m(): any { return (v67 as any) === null; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v67 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(67, cm_67());
// obj-truthy
function cm_68(): string[] {
  class Early { m(): any { return (v68 ? 1 : 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v68 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(68, cm_68());
// obj-not
function cm_69(): string[] {
  class Early { m(): any { return !v69; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v69 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(69, cm_69());
// obj-in
function cm_70(): string[] {
  class Early { m(): any { return "x" in v70; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v70 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(70, cm_70());
// typeof-num
function cm_71(): string[] {
  class Early { m(): any { return typeof v71; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v71 = 3;
  return [early, attempt(() => e.m())];
}
check(71, cm_71());
// typeof-str
function cm_72(): string[] {
  class Early { m(): any { return typeof v72; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v72 = "s";
  return [early, attempt(() => e.m())];
}
check(72, cm_72());
// typeof-fn
function cm_73(): string[] {
  class Early { m(): any { return typeof v73; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v73 = named;
  return [early, attempt(() => e.m())];
}
check(73, cm_73());
// typeof-arrow
function cm_74(): string[] {
  class Early { m(): any { return typeof v74; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v74 = () => 1;
  return [early, attempt(() => e.m())];
}
check(74, cm_74());
// typeof-obj
function cm_75(): string[] {
  class Early { m(): any { return typeof v75; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v75 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(75, cm_75());
// typeof-class
function cm_76(): string[] {
  class Early { m(): any { return typeof v76; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v76 = Point;
  return [early, attempt(() => e.m())];
}
check(76, cm_76());
// typeof-eq
function cm_77(): string[] {
  class Early { m(): any { return typeof v77 === "function"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v77 = named;
  return [early, attempt(() => e.m())];
}
check(77, cm_77());
// typeof-eq-num
function cm_78(): string[] {
  class Early { m(): any { return typeof v78 === "number"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v78 = 3;
  return [early, attempt(() => e.m())];
}
check(78, cm_78());
// typeof-undef
function cm_79(): string[] {
  class Early { m(): any { return typeof v79; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v79 = undefined;
  return [early, attempt(() => e.m())];
}
check(79, cm_79());
// num-value
function cm_80(): string[] {
  class Early { m(): any { return v80; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v80 = 3;
  return [early, attempt(() => e.m())];
}
check(80, cm_80());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
