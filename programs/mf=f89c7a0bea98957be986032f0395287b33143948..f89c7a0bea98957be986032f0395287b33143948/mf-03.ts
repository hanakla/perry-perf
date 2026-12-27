import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"348":"!ReferenceError|n5","349":"!ReferenceError|n3/1","350":"!ReferenceError|btrue","351":"!ReferenceError|n5","352":"!ReferenceError|n5","353":"!ReferenceError|n2","354":"!ReferenceError|n5","355":"!ReferenceError|n3/1","356":"!ReferenceError|n5","357":"!ReferenceError|n5","358":"!ReferenceError|sfunction","359":"!ReferenceError|bfalse","360":"!ReferenceError|n5","361":"!ReferenceError|btrue","362":"!ReferenceError|sfunction","363":"!ReferenceError|n1","364":"!ReferenceError|n6","365":"!ReferenceError|n2","366":"!ReferenceError|bfalse","367":"!ReferenceError|n1"};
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
// ce-extends
const early_348 = attempt(use_348);
const v348 = class { x = 5; };
function use_348(): any { return new (class extends v348 {})().x; }
check(348, [early_348, attempt(use_348)]);
// ce-args
const early_349 = attempt(use_349);
const v349 = class { x: any; constructor(x: any) { this.x = x; } };
function use_349(): any { return new v349(mark()).x; }
check(349, [early_349, attempt(use_349)]);
// ce-value
const early_350 = attempt(use_350);
const v350 = class { x = 5; };
function use_350(): any { return id(v350) !== null; }
check(350, [early_350, attempt(use_350)]);
// ce-named
const early_351 = attempt(use_351);
const v351 = class Foo { x = 5; };
function use_351(): any { return new v351().x; }
check(351, [early_351, attempt(use_351)]);
// ce-method
const early_352 = attempt(use_352);
const v352 = class { m(): number { return 5; } };
function use_352(): any { return new v352().m(); }
check(352, [early_352, attempt(use_352)]);
// ce-spread
const early_353 = attempt(use_353);
const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
function use_353(): any { return new v353(...pair).x; }
check(353, [early_353, attempt(use_353)]);
// cd-new
const early_354 = attempt(use_354);
class v354 { x = 5; }
function use_354(): any { return new v354().x; }
check(354, [early_354, attempt(use_354)]);
// cd-new-args
const early_355 = attempt(use_355);
class v355 { x: any; constructor(x: any) { this.x = x; } }
function use_355(): any { return new v355(mark()).x; }
check(355, [early_355, attempt(use_355)]);
// cd-static
const early_356 = attempt(use_356);
class v356 { static s = 5; }
function use_356(): any { return v356.s; }
check(356, [early_356, attempt(use_356)]);
// cd-static-method
const early_357 = attempt(use_357);
class v357 { static m(): number { return 5; } }
function use_357(): any { return v357.m(); }
check(357, [early_357, attempt(use_357)]);
// cd-typeof
const early_358 = attempt(use_358);
class v358 { x = 5; }
function use_358(): any { return typeof v358; }
check(358, [early_358, attempt(use_358)]);
// cd-instanceof
const early_359 = attempt(use_359);
class v359 { x = 5; }
function use_359(): any { return ({} as any) instanceof v359; }
check(359, [early_359, attempt(use_359)]);
// cd-extends
const early_360 = attempt(use_360);
class v360 { x = 5; }
function use_360(): any { return new (class extends v360 {})().x; }
check(360, [early_360, attempt(use_360)]);
// cd-value
const early_361 = attempt(use_361);
class v361 { x = 5; }
function use_361(): any { return id(v361) !== null; }
check(361, [early_361, attempt(use_361)]);
// cd-proto
const early_362 = attempt(use_362);
class v362 { m(): number { return 5; } }
function use_362(): any { return typeof v362.prototype.m; }
check(362, [early_362, attempt(use_362)]);
// cd-unused
const early_363 = attempt(use_363);
class v363 { x = 5; }
function use_363(): any { return (v363, 1); }
check(363, [early_363, attempt(use_363)]);
// cd-static-set
const early_364 = attempt(use_364);
class v364 { static s = 5; }
function use_364(): any { return (v364.s = 6); }
check(364, [early_364, attempt(use_364)]);
// cd-spread
const early_365 = attempt(use_365);
class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
function use_365(): any { return new v365(...pair).x; }
check(365, [early_365, attempt(use_365)]);
// cd-eq
const early_366 = attempt(use_366);
class v366 { x = 5; }
function use_366(): any { return (v366 as any) === table; }
check(366, [early_366, attempt(use_366)]);
// k-or
const early_367 = attempt(use_367);
const v367 = "x";
function use_367(): any { return ((rec as any)[v367] ||= 1); }
check(367, [early_367, attempt(use_367)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
