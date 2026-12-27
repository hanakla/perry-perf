import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"308":"!ReferenceError|n1","309":"!ReferenceError|n1","310":"!ReferenceError|sobject","311":"!ReferenceError|sobject","312":"!ReferenceError|sobject","313":"!ReferenceError|n1","314":"!ReferenceError|sobject","315":"!ReferenceError|sobject","316":"!ReferenceError|btrue","317":"!ReferenceError|bfalse","318":"!ReferenceError|n1/1","319":"!ReferenceError|sobject","320":"!ReferenceError|n1","321":"!ReferenceError|n1","322":"!ReferenceError|n1","323":"!ReferenceError|n1","324":"!ReferenceError|n3","325":"!ReferenceError|n1","326":"!ReferenceError|n8","327":"!ReferenceError|n4"};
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
// o-entries
function cl_308(): string[] {
  const f = (): any => v308({ a: 1 }).length;
  const early = attempt(f);
  const v308 = Object.entries;
  return [early, attempt(f)];
}
check(308, cl_308());
// o-values
function cl_309(): string[] {
  const f = (): any => v309({ a: 1 }).length;
  const early = attempt(f);
  const v309 = Object.values;
  return [early, attempt(f)];
}
check(309, cl_309());
// o-create
function cl_310(): string[] {
  const f = (): any => typeof v310(null);
  const early = attempt(f);
  const v310 = Object.create;
  return [early, attempt(f)];
}
check(310, cl_310());
// o-proto
function cl_311(): string[] {
  const f = (): any => typeof v311({});
  const early = attempt(f);
  const v311 = Object.getPrototypeOf;
  return [early, attempt(f)];
}
check(311, cl_311());
// o-setproto
function cl_312(): string[] {
  const f = (): any => typeof v312({}, null);
  const early = attempt(f);
  const v312 = Object.setPrototypeOf;
  return [early, attempt(f)];
}
check(312, cl_312());
// o-names
function cl_313(): string[] {
  const f = (): any => v313({ a: 1 }).length;
  const early = attempt(f);
  const v313 = Object.getOwnPropertyNames;
  return [early, attempt(f)];
}
check(313, cl_313());
// o-desc
function cl_314(): string[] {
  const f = (): any => typeof v314({ a: 1 }, "a");
  const early = attempt(f);
  const v314 = Object.getOwnPropertyDescriptor;
  return [early, attempt(f)];
}
check(314, cl_314());
// o-from
function cl_315(): string[] {
  const f = (): any => typeof v315([]);
  const early = attempt(f);
  const v315 = Object.fromEntries;
  return [early, attempt(f)];
}
check(315, cl_315());
// o-is
function cl_316(): string[] {
  const f = (): any => v316(1, 1);
  const early = attempt(f);
  const v316 = Object.is;
  return [early, attempt(f)];
}
check(316, cl_316());
// o-frozen
function cl_317(): string[] {
  const f = (): any => v317({});
  const early = attempt(f);
  const v317 = Object.isFrozen;
  return [early, attempt(f)];
}
check(317, cl_317());
// o-args
function cl_318(): string[] {
  const f = (): any => v318({ a: mark() }).length;
  const early = attempt(f);
  const v318 = Object.keys;
  return [early, attempt(f)];
}
check(318, cl_318());
// o-spread
function cl_319(): string[] {
  const f = (): any => typeof v319(...([{}, {}] as [any, any]));
  const early = attempt(f);
  const v319 = Object.assign;
  return [early, attempt(f)];
}
check(319, cl_319());
// o-alias2
function cl_320(): string[] {
  const f = (): any => v320({ a: 1 }).length;
  const early = attempt(f);
  const v320 = aliasKeys;
  return [early, attempt(f)];
}
check(320, cl_320());
// o-call
function cl_321(): string[] {
  const f = (): any => v321.call(null, { a: 1 }).length;
  const early = attempt(f);
  const v321 = Object.keys;
  return [early, attempt(f)];
}
check(321, cl_321());
// o-pass
function cl_322(): string[] {
  const f = (): any => id(v322)({ a: 1 }).length;
  const early = attempt(f);
  const v322 = Object.keys;
  return [early, attempt(f)];
}
check(322, cl_322());
// m-min
function cl_323(): string[] {
  const f = (): any => v323(1, 2);
  const early = attempt(f);
  const v323 = Math.min;
  return [early, attempt(f)];
}
check(323, cl_323());
// m-max3
function cl_324(): string[] {
  const f = (): any => v324(1, 2, 3);
  const early = attempt(f);
  const v324 = Math.max;
  return [early, attempt(f)];
}
check(324, cl_324());
// m-abs
function cl_325(): string[] {
  const f = (): any => v325(-1);
  const early = attempt(f);
  const v325 = Math.abs;
  return [early, attempt(f)];
}
check(325, cl_325());
// m-pow
function cl_326(): string[] {
  const f = (): any => v326(2, 3);
  const early = attempt(f);
  const v326 = Math.pow;
  return [early, attempt(f)];
}
check(326, cl_326());
// m-max-spread
function cl_327(): string[] {
  const f = (): any => v327(...pair);
  const early = attempt(f);
  const v327 = Math.max;
  return [early, attempt(f)];
}
check(327, cl_327());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
