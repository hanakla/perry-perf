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
const early_308 = attempt(use_308);
const v308 = Object.entries;
function use_308(): any { return v308({ a: 1 }).length; }
check(308, [early_308, attempt(use_308)]);
// o-values
const early_309 = attempt(use_309);
const v309 = Object.values;
function use_309(): any { return v309({ a: 1 }).length; }
check(309, [early_309, attempt(use_309)]);
// o-create
const early_310 = attempt(use_310);
const v310 = Object.create;
function use_310(): any { return typeof v310(null); }
check(310, [early_310, attempt(use_310)]);
// o-proto
const early_311 = attempt(use_311);
const v311 = Object.getPrototypeOf;
function use_311(): any { return typeof v311({}); }
check(311, [early_311, attempt(use_311)]);
// o-setproto
const early_312 = attempt(use_312);
const v312 = Object.setPrototypeOf;
function use_312(): any { return typeof v312({}, null); }
check(312, [early_312, attempt(use_312)]);
// o-names
const early_313 = attempt(use_313);
const v313 = Object.getOwnPropertyNames;
function use_313(): any { return v313({ a: 1 }).length; }
check(313, [early_313, attempt(use_313)]);
// o-desc
const early_314 = attempt(use_314);
const v314 = Object.getOwnPropertyDescriptor;
function use_314(): any { return typeof v314({ a: 1 }, "a"); }
check(314, [early_314, attempt(use_314)]);
// o-from
const early_315 = attempt(use_315);
const v315 = Object.fromEntries;
function use_315(): any { return typeof v315([]); }
check(315, [early_315, attempt(use_315)]);
// o-is
const early_316 = attempt(use_316);
const v316 = Object.is;
function use_316(): any { return v316(1, 1); }
check(316, [early_316, attempt(use_316)]);
// o-frozen
const early_317 = attempt(use_317);
const v317 = Object.isFrozen;
function use_317(): any { return v317({}); }
check(317, [early_317, attempt(use_317)]);
// o-args
const early_318 = attempt(use_318);
const v318 = Object.keys;
function use_318(): any { return v318({ a: mark() }).length; }
check(318, [early_318, attempt(use_318)]);
// o-spread
const early_319 = attempt(use_319);
const v319 = Object.assign;
function use_319(): any { return typeof v319(...([{}, {}] as [any, any])); }
check(319, [early_319, attempt(use_319)]);
// o-alias2
const early_320 = attempt(use_320);
const v320 = aliasKeys;
function use_320(): any { return v320({ a: 1 }).length; }
check(320, [early_320, attempt(use_320)]);
// o-call
const early_321 = attempt(use_321);
const v321 = Object.keys;
function use_321(): any { return v321.call(null, { a: 1 }).length; }
check(321, [early_321, attempt(use_321)]);
// o-pass
const early_322 = attempt(use_322);
const v322 = Object.keys;
function use_322(): any { return id(v322)({ a: 1 }).length; }
check(322, [early_322, attempt(use_322)]);
// m-min
const early_323 = attempt(use_323);
const v323 = Math.min;
function use_323(): any { return v323(1, 2); }
check(323, [early_323, attempt(use_323)]);
// m-max3
const early_324 = attempt(use_324);
const v324 = Math.max;
function use_324(): any { return v324(1, 2, 3); }
check(324, [early_324, attempt(use_324)]);
// m-abs
const early_325 = attempt(use_325);
const v325 = Math.abs;
function use_325(): any { return v325(-1); }
check(325, [early_325, attempt(use_325)]);
// m-pow
const early_326 = attempt(use_326);
const v326 = Math.pow;
function use_326(): any { return v326(2, 3); }
check(326, [early_326, attempt(use_326)]);
// m-max-spread
const early_327 = attempt(use_327);
const v327 = Math.max;
function use_327(): any { return v327(...pair); }
check(327, [early_327, attempt(use_327)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
