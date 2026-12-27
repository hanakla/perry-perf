import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|btrue","342":"!ReferenceError|sa/b","343":"!ReferenceError|sb","344":"!ReferenceError|n5","345":"!ReferenceError|n5","346":"!ReferenceError|bfalse","347":"!ReferenceError|sfunction","348":"!ReferenceError|n5","349":"!ReferenceError|n3/1","350":"!ReferenceError|btrue","351":"!ReferenceError|n5","352":"!ReferenceError|n5","353":"!ReferenceError|n2","354":"!ReferenceError|n5","355":"!ReferenceError|n3/1","356":"!ReferenceError|n5","357":"!ReferenceError|n5","358":"!ReferenceError|sfunction","359":"!ReferenceError|bfalse","360":"!ReferenceError|n5"};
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
function cm_341(): string[] {
  class Early { m(): any { return v341.existsSync("/"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v341 = fs;
  return [early, attempt(() => e.m())];
}
check(341, cm_341());
// n-join
function cm_342(): string[] {
  class Early { m(): any { return v342("a", "b"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v342 = path.join;
  return [early, attempt(() => e.m())];
}
check(342, cm_342());
// n-path
function cm_343(): string[] {
  class Early { m(): any { return v343.basename("/a/b"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v343 = path;
  return [early, attempt(() => e.m())];
}
check(343, cm_343());
// ce-static
function cm_344(): string[] {
  class Early { m(): any { return v344.s; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v344 = class { static s = 5; };
  return [early, attempt(() => e.m())];
}
check(344, cm_344());
// ce-static-method
function cm_345(): string[] {
  class Early { m(): any { return v345.m(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v345 = class { static m(): number { return 5; } };
  return [early, attempt(() => e.m())];
}
check(345, cm_345());
// ce-instanceof
function cm_346(): string[] {
  class Early { m(): any { return ({} as any) instanceof v346; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v346 = class { x = 5; };
  return [early, attempt(() => e.m())];
}
check(346, cm_346());
// ce-typeof
function cm_347(): string[] {
  class Early { m(): any { return typeof v347; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v347 = class { x = 5; };
  return [early, attempt(() => e.m())];
}
check(347, cm_347());
// ce-extends
function cm_348(): string[] {
  class Early { m(): any { return new (class extends v348 {})().x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v348 = class { x = 5; };
  return [early, attempt(() => e.m())];
}
check(348, cm_348());
// ce-args
function cm_349(): string[] {
  class Early { m(): any { return new v349(mark()).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v349 = class { x: any; constructor(x: any) { this.x = x; } };
  return [early, attempt(() => e.m())];
}
check(349, cm_349());
// ce-value
function cm_350(): string[] {
  class Early { m(): any { return id(v350) !== null; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v350 = class { x = 5; };
  return [early, attempt(() => e.m())];
}
check(350, cm_350());
// ce-named
function cm_351(): string[] {
  class Early { m(): any { return new v351().x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v351 = class Foo { x = 5; };
  return [early, attempt(() => e.m())];
}
check(351, cm_351());
// ce-method
function cm_352(): string[] {
  class Early { m(): any { return new v352().m(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v352 = class { m(): number { return 5; } };
  return [early, attempt(() => e.m())];
}
check(352, cm_352());
// ce-spread
function cm_353(): string[] {
  class Early { m(): any { return new v353(...pair).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
  return [early, attempt(() => e.m())];
}
check(353, cm_353());
// cd-new
function cm_354(): string[] {
  class Early { m(): any { return new v354().x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v354 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(354, cm_354());
// cd-new-args
function cm_355(): string[] {
  class Early { m(): any { return new v355(mark()).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v355 { x: any; constructor(x: any) { this.x = x; } }
  return [early, attempt(() => e.m())];
}
check(355, cm_355());
// cd-static
function cm_356(): string[] {
  class Early { m(): any { return v356.s; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v356 { static s = 5; }
  return [early, attempt(() => e.m())];
}
check(356, cm_356());
// cd-static-method
function cm_357(): string[] {
  class Early { m(): any { return v357.m(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v357 { static m(): number { return 5; } }
  return [early, attempt(() => e.m())];
}
check(357, cm_357());
// cd-typeof
function cm_358(): string[] {
  class Early { m(): any { return typeof v358; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v358 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(358, cm_358());
// cd-instanceof
function cm_359(): string[] {
  class Early { m(): any { return ({} as any) instanceof v359; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v359 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(359, cm_359());
// cd-extends
function cm_360(): string[] {
  class Early { m(): any { return new (class extends v360 {})().x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v360 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(360, cm_360());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
