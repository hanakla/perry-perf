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
function cl_348(): string[] {
  const f = (): any => new (class extends v348 {})().x;
  const early = attempt(f);
  const v348 = class { x = 5; };
  return [early, attempt(f)];
}
check(348, cl_348());
// ce-args
function cl_349(): string[] {
  const f = (): any => new v349(mark()).x;
  const early = attempt(f);
  const v349 = class { x: any; constructor(x: any) { this.x = x; } };
  return [early, attempt(f)];
}
check(349, cl_349());
// ce-value
function cl_350(): string[] {
  const f = (): any => id(v350) !== null;
  const early = attempt(f);
  const v350 = class { x = 5; };
  return [early, attempt(f)];
}
check(350, cl_350());
// ce-named
function cl_351(): string[] {
  const f = (): any => new v351().x;
  const early = attempt(f);
  const v351 = class Foo { x = 5; };
  return [early, attempt(f)];
}
check(351, cl_351());
// ce-method
function cl_352(): string[] {
  const f = (): any => new v352().m();
  const early = attempt(f);
  const v352 = class { m(): number { return 5; } };
  return [early, attempt(f)];
}
check(352, cl_352());
// ce-spread
function cl_353(): string[] {
  const f = (): any => new v353(...pair).x;
  const early = attempt(f);
  const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
  return [early, attempt(f)];
}
check(353, cl_353());
// cd-new
function cl_354(): string[] {
  const f = (): any => new v354().x;
  const early = attempt(f);
  class v354 { x = 5; }
  return [early, attempt(f)];
}
check(354, cl_354());
// cd-new-args
function cl_355(): string[] {
  const f = (): any => new v355(mark()).x;
  const early = attempt(f);
  class v355 { x: any; constructor(x: any) { this.x = x; } }
  return [early, attempt(f)];
}
check(355, cl_355());
// cd-static
function cl_356(): string[] {
  const f = (): any => v356.s;
  const early = attempt(f);
  class v356 { static s = 5; }
  return [early, attempt(f)];
}
check(356, cl_356());
// cd-static-method
function cl_357(): string[] {
  const f = (): any => v357.m();
  const early = attempt(f);
  class v357 { static m(): number { return 5; } }
  return [early, attempt(f)];
}
check(357, cl_357());
// cd-typeof
function cl_358(): string[] {
  const f = (): any => typeof v358;
  const early = attempt(f);
  class v358 { x = 5; }
  return [early, attempt(f)];
}
check(358, cl_358());
// cd-instanceof
function cl_359(): string[] {
  const f = (): any => ({} as any) instanceof v359;
  const early = attempt(f);
  class v359 { x = 5; }
  return [early, attempt(f)];
}
check(359, cl_359());
// cd-extends
function cl_360(): string[] {
  const f = (): any => new (class extends v360 {})().x;
  const early = attempt(f);
  class v360 { x = 5; }
  return [early, attempt(f)];
}
check(360, cl_360());
// cd-value
function cl_361(): string[] {
  const f = (): any => id(v361) !== null;
  const early = attempt(f);
  class v361 { x = 5; }
  return [early, attempt(f)];
}
check(361, cl_361());
// cd-proto
function cl_362(): string[] {
  const f = (): any => typeof v362.prototype.m;
  const early = attempt(f);
  class v362 { m(): number { return 5; } }
  return [early, attempt(f)];
}
check(362, cl_362());
// cd-unused
function cl_363(): string[] {
  const f = (): any => (v363, 1);
  const early = attempt(f);
  class v363 { x = 5; }
  return [early, attempt(f)];
}
check(363, cl_363());
// cd-static-set
function cl_364(): string[] {
  const f = (): any => (v364.s = 6);
  const early = attempt(f);
  class v364 { static s = 5; }
  return [early, attempt(f)];
}
check(364, cl_364());
// cd-spread
function cl_365(): string[] {
  const f = (): any => new v365(...pair).x;
  const early = attempt(f);
  class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
  return [early, attempt(f)];
}
check(365, cl_365());
// cd-eq
function cl_366(): string[] {
  const f = (): any => (v366 as any) === table;
  const early = attempt(f);
  class v366 { x = 5; }
  return [early, attempt(f)];
}
check(366, cl_366());
// k-or
function cl_367(): string[] {
  const f = (): any => ((rec as any)[v367] ||= 1);
  const early = attempt(f);
  const v367 = "x";
  return [early, attempt(f)];
}
check(367, cl_367());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
