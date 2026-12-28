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
function hf_348(): string[] {
  const early = attempt(use);
  const v348 = class { x = 5; };
  function use(): any { return new (class extends v348 {})().x; }
  return [early, attempt(use)];
}
check(348, hf_348());
// ce-args
function hf_349(): string[] {
  const early = attempt(use);
  const v349 = class { x: any; constructor(x: any) { this.x = x; } };
  function use(): any { return new v349(mark()).x; }
  return [early, attempt(use)];
}
check(349, hf_349());
// ce-value
function hf_350(): string[] {
  const early = attempt(use);
  const v350 = class { x = 5; };
  function use(): any { return id(v350) !== null; }
  return [early, attempt(use)];
}
check(350, hf_350());
// ce-named
function hf_351(): string[] {
  const early = attempt(use);
  const v351 = class Foo { x = 5; };
  function use(): any { return new v351().x; }
  return [early, attempt(use)];
}
check(351, hf_351());
// ce-method
function hf_352(): string[] {
  const early = attempt(use);
  const v352 = class { m(): number { return 5; } };
  function use(): any { return new v352().m(); }
  return [early, attempt(use)];
}
check(352, hf_352());
// ce-spread
function hf_353(): string[] {
  const early = attempt(use);
  const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
  function use(): any { return new v353(...pair).x; }
  return [early, attempt(use)];
}
check(353, hf_353());
// cd-new
function hf_354(): string[] {
  const early = attempt(use);
  class v354 { x = 5; }
  function use(): any { return new v354().x; }
  return [early, attempt(use)];
}
check(354, hf_354());
// cd-new-args
function hf_355(): string[] {
  const early = attempt(use);
  class v355 { x: any; constructor(x: any) { this.x = x; } }
  function use(): any { return new v355(mark()).x; }
  return [early, attempt(use)];
}
check(355, hf_355());
// cd-static
function hf_356(): string[] {
  const early = attempt(use);
  class v356 { static s = 5; }
  function use(): any { return v356.s; }
  return [early, attempt(use)];
}
check(356, hf_356());
// cd-static-method
function hf_357(): string[] {
  const early = attempt(use);
  class v357 { static m(): number { return 5; } }
  function use(): any { return v357.m(); }
  return [early, attempt(use)];
}
check(357, hf_357());
// cd-typeof
function hf_358(): string[] {
  const early = attempt(use);
  class v358 { x = 5; }
  function use(): any { return typeof v358; }
  return [early, attempt(use)];
}
check(358, hf_358());
// cd-instanceof
function hf_359(): string[] {
  const early = attempt(use);
  class v359 { x = 5; }
  function use(): any { return ({} as any) instanceof v359; }
  return [early, attempt(use)];
}
check(359, hf_359());
// cd-extends
function hf_360(): string[] {
  const early = attempt(use);
  class v360 { x = 5; }
  function use(): any { return new (class extends v360 {})().x; }
  return [early, attempt(use)];
}
check(360, hf_360());
// cd-value
function hf_361(): string[] {
  const early = attempt(use);
  class v361 { x = 5; }
  function use(): any { return id(v361) !== null; }
  return [early, attempt(use)];
}
check(361, hf_361());
// cd-proto
function hf_362(): string[] {
  const early = attempt(use);
  class v362 { m(): number { return 5; } }
  function use(): any { return typeof v362.prototype.m; }
  return [early, attempt(use)];
}
check(362, hf_362());
// cd-unused
function hf_363(): string[] {
  const early = attempt(use);
  class v363 { x = 5; }
  function use(): any { return (v363, 1); }
  return [early, attempt(use)];
}
check(363, hf_363());
// cd-static-set
function hf_364(): string[] {
  const early = attempt(use);
  class v364 { static s = 5; }
  function use(): any { return (v364.s = 6); }
  return [early, attempt(use)];
}
check(364, hf_364());
// cd-spread
function hf_365(): string[] {
  const early = attempt(use);
  class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
  function use(): any { return new v365(...pair).x; }
  return [early, attempt(use)];
}
check(365, hf_365());
// cd-eq
function hf_366(): string[] {
  const early = attempt(use);
  class v366 { x = 5; }
  function use(): any { return (v366 as any) === table; }
  return [early, attempt(use)];
}
check(366, hf_366());
// k-or
function hf_367(): string[] {
  const early = attempt(use);
  const v367 = "x";
  function use(): any { return ((rec as any)[v367] ||= 1); }
  return [early, attempt(use)];
}
check(367, hf_367());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
