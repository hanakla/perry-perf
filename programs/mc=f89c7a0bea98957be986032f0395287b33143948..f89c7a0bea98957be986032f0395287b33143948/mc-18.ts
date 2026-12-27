import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|!ReferenceError|btrue|btrue","342":"!ReferenceError|!ReferenceError|sa/b|sa/b","343":"!ReferenceError|!ReferenceError|sb|sb","344":"!ReferenceError|!ReferenceError|n5|n5","345":"!ReferenceError|!ReferenceError|n5|n5","346":"!ReferenceError|!ReferenceError|bfalse|bfalse","347":"!ReferenceError|!ReferenceError|sfunction|sfunction","348":"!ReferenceError|!ReferenceError|n5|n5","349":"!ReferenceError|!ReferenceError|n3/1|n3/1","350":"!ReferenceError|!ReferenceError|btrue|btrue","351":"!ReferenceError|!ReferenceError|n5|n5","352":"!ReferenceError|!ReferenceError|n5|n5","353":"!ReferenceError|!ReferenceError|n2|n2","354":"!ReferenceError|!ReferenceError|n5|n5","355":"!ReferenceError|!ReferenceError|n3/1|n3/1","356":"!ReferenceError|!ReferenceError|n5|n5","357":"!ReferenceError|!ReferenceError|n5|n5","358":"!ReferenceError|!ReferenceError|sfunction|sfunction","359":"!ReferenceError|!ReferenceError|bfalse|bfalse","360":"!ReferenceError|!ReferenceError|n5|n5"};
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
class Mc_341 { m(): any { return v341.existsSync("/"); } static s(): any { return v341.existsSync("/"); } }
const mc_341 = new Mc_341();
const mearly_341 = [attempt(() => mc_341.m()), attempt(() => Mc_341.s())];
const v341 = fs;
check(341, [...mearly_341, attempt(() => mc_341.m()), attempt(() => Mc_341.s())]);
// n-join
class Mc_342 { m(): any { return v342("a", "b"); } static s(): any { return v342("a", "b"); } }
const mc_342 = new Mc_342();
const mearly_342 = [attempt(() => mc_342.m()), attempt(() => Mc_342.s())];
const v342 = path.join;
check(342, [...mearly_342, attempt(() => mc_342.m()), attempt(() => Mc_342.s())]);
// n-path
class Mc_343 { m(): any { return v343.basename("/a/b"); } static s(): any { return v343.basename("/a/b"); } }
const mc_343 = new Mc_343();
const mearly_343 = [attempt(() => mc_343.m()), attempt(() => Mc_343.s())];
const v343 = path;
check(343, [...mearly_343, attempt(() => mc_343.m()), attempt(() => Mc_343.s())]);
// ce-static
class Mc_344 { m(): any { return v344.s; } static s(): any { return v344.s; } }
const mc_344 = new Mc_344();
const mearly_344 = [attempt(() => mc_344.m()), attempt(() => Mc_344.s())];
const v344 = class { static s = 5; };
check(344, [...mearly_344, attempt(() => mc_344.m()), attempt(() => Mc_344.s())]);
// ce-static-method
class Mc_345 { m(): any { return v345.m(); } static s(): any { return v345.m(); } }
const mc_345 = new Mc_345();
const mearly_345 = [attempt(() => mc_345.m()), attempt(() => Mc_345.s())];
const v345 = class { static m(): number { return 5; } };
check(345, [...mearly_345, attempt(() => mc_345.m()), attempt(() => Mc_345.s())]);
// ce-instanceof
class Mc_346 { m(): any { return ({} as any) instanceof v346; } static s(): any { return ({} as any) instanceof v346; } }
const mc_346 = new Mc_346();
const mearly_346 = [attempt(() => mc_346.m()), attempt(() => Mc_346.s())];
const v346 = class { x = 5; };
check(346, [...mearly_346, attempt(() => mc_346.m()), attempt(() => Mc_346.s())]);
// ce-typeof
class Mc_347 { m(): any { return typeof v347; } static s(): any { return typeof v347; } }
const mc_347 = new Mc_347();
const mearly_347 = [attempt(() => mc_347.m()), attempt(() => Mc_347.s())];
const v347 = class { x = 5; };
check(347, [...mearly_347, attempt(() => mc_347.m()), attempt(() => Mc_347.s())]);
// ce-extends
class Mc_348 { m(): any { return new (class extends v348 {})().x; } static s(): any { return new (class extends v348 {})().x; } }
const mc_348 = new Mc_348();
const mearly_348 = [attempt(() => mc_348.m()), attempt(() => Mc_348.s())];
const v348 = class { x = 5; };
check(348, [...mearly_348, attempt(() => mc_348.m()), attempt(() => Mc_348.s())]);
// ce-args
class Mc_349 { m(): any { return new v349(mark()).x; } static s(): any { return new v349(mark()).x; } }
const mc_349 = new Mc_349();
const mearly_349 = [attempt(() => mc_349.m()), attempt(() => Mc_349.s())];
const v349 = class { x: any; constructor(x: any) { this.x = x; } };
check(349, [...mearly_349, attempt(() => mc_349.m()), attempt(() => Mc_349.s())]);
// ce-value
class Mc_350 { m(): any { return id(v350) !== null; } static s(): any { return id(v350) !== null; } }
const mc_350 = new Mc_350();
const mearly_350 = [attempt(() => mc_350.m()), attempt(() => Mc_350.s())];
const v350 = class { x = 5; };
check(350, [...mearly_350, attempt(() => mc_350.m()), attempt(() => Mc_350.s())]);
// ce-named
class Mc_351 { m(): any { return new v351().x; } static s(): any { return new v351().x; } }
const mc_351 = new Mc_351();
const mearly_351 = [attempt(() => mc_351.m()), attempt(() => Mc_351.s())];
const v351 = class Foo { x = 5; };
check(351, [...mearly_351, attempt(() => mc_351.m()), attempt(() => Mc_351.s())]);
// ce-method
class Mc_352 { m(): any { return new v352().m(); } static s(): any { return new v352().m(); } }
const mc_352 = new Mc_352();
const mearly_352 = [attempt(() => mc_352.m()), attempt(() => Mc_352.s())];
const v352 = class { m(): number { return 5; } };
check(352, [...mearly_352, attempt(() => mc_352.m()), attempt(() => Mc_352.s())]);
// ce-spread
class Mc_353 { m(): any { return new v353(...pair).x; } static s(): any { return new v353(...pair).x; } }
const mc_353 = new Mc_353();
const mearly_353 = [attempt(() => mc_353.m()), attempt(() => Mc_353.s())];
const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
check(353, [...mearly_353, attempt(() => mc_353.m()), attempt(() => Mc_353.s())]);
// cd-new
class Mc_354 { m(): any { return new v354().x; } static s(): any { return new v354().x; } }
const mc_354 = new Mc_354();
const mearly_354 = [attempt(() => mc_354.m()), attempt(() => Mc_354.s())];
class v354 { x = 5; }
check(354, [...mearly_354, attempt(() => mc_354.m()), attempt(() => Mc_354.s())]);
// cd-new-args
class Mc_355 { m(): any { return new v355(mark()).x; } static s(): any { return new v355(mark()).x; } }
const mc_355 = new Mc_355();
const mearly_355 = [attempt(() => mc_355.m()), attempt(() => Mc_355.s())];
class v355 { x: any; constructor(x: any) { this.x = x; } }
check(355, [...mearly_355, attempt(() => mc_355.m()), attempt(() => Mc_355.s())]);
// cd-static
class Mc_356 { m(): any { return v356.s; } static s(): any { return v356.s; } }
const mc_356 = new Mc_356();
const mearly_356 = [attempt(() => mc_356.m()), attempt(() => Mc_356.s())];
class v356 { static s = 5; }
check(356, [...mearly_356, attempt(() => mc_356.m()), attempt(() => Mc_356.s())]);
// cd-static-method
class Mc_357 { m(): any { return v357.m(); } static s(): any { return v357.m(); } }
const mc_357 = new Mc_357();
const mearly_357 = [attempt(() => mc_357.m()), attempt(() => Mc_357.s())];
class v357 { static m(): number { return 5; } }
check(357, [...mearly_357, attempt(() => mc_357.m()), attempt(() => Mc_357.s())]);
// cd-typeof
class Mc_358 { m(): any { return typeof v358; } static s(): any { return typeof v358; } }
const mc_358 = new Mc_358();
const mearly_358 = [attempt(() => mc_358.m()), attempt(() => Mc_358.s())];
class v358 { x = 5; }
check(358, [...mearly_358, attempt(() => mc_358.m()), attempt(() => Mc_358.s())]);
// cd-instanceof
class Mc_359 { m(): any { return ({} as any) instanceof v359; } static s(): any { return ({} as any) instanceof v359; } }
const mc_359 = new Mc_359();
const mearly_359 = [attempt(() => mc_359.m()), attempt(() => Mc_359.s())];
class v359 { x = 5; }
check(359, [...mearly_359, attempt(() => mc_359.m()), attempt(() => Mc_359.s())]);
// cd-extends
class Mc_360 { m(): any { return new (class extends v360 {})().x; } static s(): any { return new (class extends v360 {})().x; } }
const mc_360 = new Mc_360();
const mearly_360 = [attempt(() => mc_360.m()), attempt(() => Mc_360.s())];
class v360 { x = 5; }
check(360, [...mearly_360, attempt(() => mc_360.m()), attempt(() => Mc_360.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
