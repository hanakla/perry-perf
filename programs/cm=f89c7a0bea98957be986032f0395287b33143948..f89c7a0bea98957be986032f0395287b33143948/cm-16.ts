import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|sxy","302":"!ReferenceError|n3","303":"!ReferenceError|n1","304":"!ReferenceError|n1","305":"!ReferenceError|btrue","306":"!ReferenceError|n7","307":"!ReferenceError|n1","308":"!ReferenceError|n1","309":"!ReferenceError|n1","310":"!ReferenceError|sobject","311":"!ReferenceError|sobject","312":"!ReferenceError|sobject","313":"!ReferenceError|n1","314":"!ReferenceError|sobject","315":"!ReferenceError|sobject","316":"!ReferenceError|btrue","317":"!ReferenceError|bfalse","318":"!ReferenceError|n1/1","319":"!ReferenceError|sobject","320":"!ReferenceError|n1"};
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
// let-stradd
function cm_301(): string[] {
  class Early { m(): any { return (v301 += "y"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v301 = "x";
  return [early, attempt(() => e.m())];
}
check(301, cm_301());
// let-nullish
function cm_302(): string[] {
  class Early { m(): any { return (v302 ??= 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v302 = 3;
  return [early, attempt(() => e.m())];
}
check(302, cm_302());
// let-or
function cm_303(): string[] {
  class Early { m(): any { return (v303 ||= 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v303 = 0;
  return [early, attempt(() => e.m())];
}
check(303, cm_303());
// let-inc-stmt
function cm_304(): string[] {
  class Early { m(): any { return (() => { v304++; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v304 = 3;
  return [early, attempt(() => e.m())];
}
check(304, cm_304());
// let-noinit
function cm_305(): string[] {
  class Early { m(): any { return v305 === undefined; } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v305 = undefined;
  return [early, attempt(() => e.m())];
}
check(305, cm_305());
// let-call
function cm_306(): string[] {
  class Early { m(): any { return v306(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v306 = named;
  return [early, attempt(() => e.m())];
}
check(306, cm_306());
// let-destruct
function cm_307(): string[] {
  class Early { m(): any { return (() => { [v307] = [8]; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v307 = 3;
  return [early, attempt(() => e.m())];
}
check(307, cm_307());
// o-entries
function cm_308(): string[] {
  class Early { m(): any { return v308({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v308 = Object.entries;
  return [early, attempt(() => e.m())];
}
check(308, cm_308());
// o-values
function cm_309(): string[] {
  class Early { m(): any { return v309({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v309 = Object.values;
  return [early, attempt(() => e.m())];
}
check(309, cm_309());
// o-create
function cm_310(): string[] {
  class Early { m(): any { return typeof v310(null); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v310 = Object.create;
  return [early, attempt(() => e.m())];
}
check(310, cm_310());
// o-proto
function cm_311(): string[] {
  class Early { m(): any { return typeof v311({}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v311 = Object.getPrototypeOf;
  return [early, attempt(() => e.m())];
}
check(311, cm_311());
// o-setproto
function cm_312(): string[] {
  class Early { m(): any { return typeof v312({}, null); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v312 = Object.setPrototypeOf;
  return [early, attempt(() => e.m())];
}
check(312, cm_312());
// o-names
function cm_313(): string[] {
  class Early { m(): any { return v313({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v313 = Object.getOwnPropertyNames;
  return [early, attempt(() => e.m())];
}
check(313, cm_313());
// o-desc
function cm_314(): string[] {
  class Early { m(): any { return typeof v314({ a: 1 }, "a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v314 = Object.getOwnPropertyDescriptor;
  return [early, attempt(() => e.m())];
}
check(314, cm_314());
// o-from
function cm_315(): string[] {
  class Early { m(): any { return typeof v315([]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v315 = Object.fromEntries;
  return [early, attempt(() => e.m())];
}
check(315, cm_315());
// o-is
function cm_316(): string[] {
  class Early { m(): any { return v316(1, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v316 = Object.is;
  return [early, attempt(() => e.m())];
}
check(316, cm_316());
// o-frozen
function cm_317(): string[] {
  class Early { m(): any { return v317({}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v317 = Object.isFrozen;
  return [early, attempt(() => e.m())];
}
check(317, cm_317());
// o-args
function cm_318(): string[] {
  class Early { m(): any { return v318({ a: mark() }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v318 = Object.keys;
  return [early, attempt(() => e.m())];
}
check(318, cm_318());
// o-spread
function cm_319(): string[] {
  class Early { m(): any { return typeof v319(...([{}, {}] as [any, any])); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v319 = Object.assign;
  return [early, attempt(() => e.m())];
}
check(319, cm_319());
// o-alias2
function cm_320(): string[] {
  class Early { m(): any { return v320({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v320 = aliasKeys;
  return [early, attempt(() => e.m())];
}
check(320, cm_320());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
