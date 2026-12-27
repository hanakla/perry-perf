import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError","342":"!ReferenceError","343":"!ReferenceError","344":"!ReferenceError","345":"!ReferenceError","346":"!ReferenceError","347":"!ReferenceError","348":"!ReferenceError","349":"!ReferenceError","350":"!ReferenceError","351":"!ReferenceError","352":"!ReferenceError","353":"!ReferenceError","354":"!ReferenceError","355":"!ReferenceError","356":"!ReferenceError","357":"!ReferenceError","358":"!ReferenceError","359":"!ReferenceError","360":"!ReferenceError"};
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
// n-fs
function dx_341(): string {
  let r: string;
  try { r = show(v341.existsSync("/")); } catch (e) { r = "!" + (e as any)?.name; }
  const v341 = fs;
  return r;
}
check(341, [dx_341()]);
// n-join
function dx_342(): string {
  let r: string;
  try { r = show(v342("a", "b")); } catch (e) { r = "!" + (e as any)?.name; }
  const v342 = path.join;
  return r;
}
check(342, [dx_342()]);
// n-path
function dx_343(): string {
  let r: string;
  try { r = show(v343.basename("/a/b")); } catch (e) { r = "!" + (e as any)?.name; }
  const v343 = path;
  return r;
}
check(343, [dx_343()]);
// ce-static
function dx_344(): string {
  let r: string;
  try { r = show(v344.s); } catch (e) { r = "!" + (e as any)?.name; }
  const v344 = class { static s = 5; };
  return r;
}
check(344, [dx_344()]);
// ce-static-method
function dx_345(): string {
  let r: string;
  try { r = show(v345.m()); } catch (e) { r = "!" + (e as any)?.name; }
  const v345 = class { static m(): number { return 5; } };
  return r;
}
check(345, [dx_345()]);
// ce-instanceof
function dx_346(): string {
  let r: string;
  try { r = show(({} as any) instanceof v346); } catch (e) { r = "!" + (e as any)?.name; }
  const v346 = class { x = 5; };
  return r;
}
check(346, [dx_346()]);
// ce-typeof
function dx_347(): string {
  let r: string;
  try { r = show(typeof v347); } catch (e) { r = "!" + (e as any)?.name; }
  const v347 = class { x = 5; };
  return r;
}
check(347, [dx_347()]);
// ce-extends
function dx_348(): string {
  let r: string;
  try { r = show(new (class extends v348 {})().x); } catch (e) { r = "!" + (e as any)?.name; }
  const v348 = class { x = 5; };
  return r;
}
check(348, [dx_348()]);
// ce-args
function dx_349(): string {
  let r: string;
  try { r = show(new v349(mark()).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v349 = class { x: any; constructor(x: any) { this.x = x; } };
  return r;
}
check(349, [dx_349()]);
// ce-value
function dx_350(): string {
  let r: string;
  try { r = show(id(v350) !== null); } catch (e) { r = "!" + (e as any)?.name; }
  const v350 = class { x = 5; };
  return r;
}
check(350, [dx_350()]);
// ce-named
function dx_351(): string {
  let r: string;
  try { r = show(new v351().x); } catch (e) { r = "!" + (e as any)?.name; }
  const v351 = class Foo { x = 5; };
  return r;
}
check(351, [dx_351()]);
// ce-method
function dx_352(): string {
  let r: string;
  try { r = show(new v352().m()); } catch (e) { r = "!" + (e as any)?.name; }
  const v352 = class { m(): number { return 5; } };
  return r;
}
check(352, [dx_352()]);
// ce-spread
function dx_353(): string {
  let r: string;
  try { r = show(new v353(...pair).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
  return r;
}
check(353, [dx_353()]);
// cd-new
function dx_354(): string {
  let r: string;
  try { r = show(new v354().x); } catch (e) { r = "!" + (e as any)?.name; }
  class v354 { x = 5; }
  return r;
}
check(354, [dx_354()]);
// cd-new-args
function dx_355(): string {
  let r: string;
  try { r = show(new v355(mark()).x); } catch (e) { r = "!" + (e as any)?.name; }
  class v355 { x: any; constructor(x: any) { this.x = x; } }
  return r;
}
check(355, [dx_355()]);
// cd-static
function dx_356(): string {
  let r: string;
  try { r = show(v356.s); } catch (e) { r = "!" + (e as any)?.name; }
  class v356 { static s = 5; }
  return r;
}
check(356, [dx_356()]);
// cd-static-method
function dx_357(): string {
  let r: string;
  try { r = show(v357.m()); } catch (e) { r = "!" + (e as any)?.name; }
  class v357 { static m(): number { return 5; } }
  return r;
}
check(357, [dx_357()]);
// cd-typeof
function dx_358(): string {
  let r: string;
  try { r = show(typeof v358); } catch (e) { r = "!" + (e as any)?.name; }
  class v358 { x = 5; }
  return r;
}
check(358, [dx_358()]);
// cd-instanceof
function dx_359(): string {
  let r: string;
  try { r = show(({} as any) instanceof v359); } catch (e) { r = "!" + (e as any)?.name; }
  class v359 { x = 5; }
  return r;
}
check(359, [dx_359()]);
// cd-extends
function dx_360(): string {
  let r: string;
  try { r = show(new (class extends v360 {})().x); } catch (e) { r = "!" + (e as any)?.name; }
  class v360 { x = 5; }
  return r;
}
check(360, [dx_360()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
