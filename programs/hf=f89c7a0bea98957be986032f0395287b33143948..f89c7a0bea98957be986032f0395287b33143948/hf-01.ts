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
function hf_308(): string[] {
  const early = attempt(use);
  const v308 = Object.entries;
  function use(): any { return v308({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(308, hf_308());
// o-values
function hf_309(): string[] {
  const early = attempt(use);
  const v309 = Object.values;
  function use(): any { return v309({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(309, hf_309());
// o-create
function hf_310(): string[] {
  const early = attempt(use);
  const v310 = Object.create;
  function use(): any { return typeof v310(null); }
  return [early, attempt(use)];
}
check(310, hf_310());
// o-proto
function hf_311(): string[] {
  const early = attempt(use);
  const v311 = Object.getPrototypeOf;
  function use(): any { return typeof v311({}); }
  return [early, attempt(use)];
}
check(311, hf_311());
// o-setproto
function hf_312(): string[] {
  const early = attempt(use);
  const v312 = Object.setPrototypeOf;
  function use(): any { return typeof v312({}, null); }
  return [early, attempt(use)];
}
check(312, hf_312());
// o-names
function hf_313(): string[] {
  const early = attempt(use);
  const v313 = Object.getOwnPropertyNames;
  function use(): any { return v313({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(313, hf_313());
// o-desc
function hf_314(): string[] {
  const early = attempt(use);
  const v314 = Object.getOwnPropertyDescriptor;
  function use(): any { return typeof v314({ a: 1 }, "a"); }
  return [early, attempt(use)];
}
check(314, hf_314());
// o-from
function hf_315(): string[] {
  const early = attempt(use);
  const v315 = Object.fromEntries;
  function use(): any { return typeof v315([]); }
  return [early, attempt(use)];
}
check(315, hf_315());
// o-is
function hf_316(): string[] {
  const early = attempt(use);
  const v316 = Object.is;
  function use(): any { return v316(1, 1); }
  return [early, attempt(use)];
}
check(316, hf_316());
// o-frozen
function hf_317(): string[] {
  const early = attempt(use);
  const v317 = Object.isFrozen;
  function use(): any { return v317({}); }
  return [early, attempt(use)];
}
check(317, hf_317());
// o-args
function hf_318(): string[] {
  const early = attempt(use);
  const v318 = Object.keys;
  function use(): any { return v318({ a: mark() }).length; }
  return [early, attempt(use)];
}
check(318, hf_318());
// o-spread
function hf_319(): string[] {
  const early = attempt(use);
  const v319 = Object.assign;
  function use(): any { return typeof v319(...([{}, {}] as [any, any])); }
  return [early, attempt(use)];
}
check(319, hf_319());
// o-alias2
function hf_320(): string[] {
  const early = attempt(use);
  const v320 = aliasKeys;
  function use(): any { return v320({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(320, hf_320());
// o-call
function hf_321(): string[] {
  const early = attempt(use);
  const v321 = Object.keys;
  function use(): any { return v321.call(null, { a: 1 }).length; }
  return [early, attempt(use)];
}
check(321, hf_321());
// o-pass
function hf_322(): string[] {
  const early = attempt(use);
  const v322 = Object.keys;
  function use(): any { return id(v322)({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(322, hf_322());
// m-min
function hf_323(): string[] {
  const early = attempt(use);
  const v323 = Math.min;
  function use(): any { return v323(1, 2); }
  return [early, attempt(use)];
}
check(323, hf_323());
// m-max3
function hf_324(): string[] {
  const early = attempt(use);
  const v324 = Math.max;
  function use(): any { return v324(1, 2, 3); }
  return [early, attempt(use)];
}
check(324, hf_324());
// m-abs
function hf_325(): string[] {
  const early = attempt(use);
  const v325 = Math.abs;
  function use(): any { return v325(-1); }
  return [early, attempt(use)];
}
check(325, hf_325());
// m-pow
function hf_326(): string[] {
  const early = attempt(use);
  const v326 = Math.pow;
  function use(): any { return v326(2, 3); }
  return [early, attempt(use)];
}
check(326, hf_326());
// m-max-spread
function hf_327(): string[] {
  const early = attempt(use);
  const v327 = Math.max;
  function use(): any { return v327(...pair); }
  return [early, attempt(use)];
}
check(327, hf_327());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
