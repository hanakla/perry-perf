import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"348":"!ReferenceError|n5|!ReferenceError","349":"!ReferenceError|n3/1|!ReferenceError","350":"!ReferenceError|btrue|!ReferenceError","351":"!ReferenceError|n5|!ReferenceError","352":"!ReferenceError|n5|!ReferenceError","353":"!ReferenceError|n2|!ReferenceError","354":"!ReferenceError|n5|!ReferenceError","355":"!ReferenceError|n3/1|!ReferenceError","356":"!ReferenceError|n5|!ReferenceError","357":"!ReferenceError|n5|!ReferenceError","358":"!ReferenceError|sfunction|!ReferenceError","359":"!ReferenceError|bfalse|!ReferenceError","360":"!ReferenceError|n5|!ReferenceError","361":"!ReferenceError|btrue|!ReferenceError","362":"!ReferenceError|sfunction|!ReferenceError","363":"!ReferenceError|n1|!ReferenceError","364":"!ReferenceError|n6|!ReferenceError","365":"!ReferenceError|n2|!ReferenceError","366":"!ReferenceError|bfalse|!ReferenceError","367":"!ReferenceError|n1|!ReferenceError"};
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
function sw_348(at: number): any {
  switch (at) {
    case 0:
      const v348 = class { x = 5; };
      return new (class extends v348 {})().x;
    default:
      return new (class extends v348 {})().x;
  }
}
check(348, [attempt(() => sw_348(1)), attempt(() => sw_348(0)), attempt(() => sw_348(1))]);
// ce-args
function sw_349(at: number): any {
  switch (at) {
    case 0:
      const v349 = class { x: any; constructor(x: any) { this.x = x; } };
      return new v349(mark()).x;
    default:
      return new v349(mark()).x;
  }
}
check(349, [attempt(() => sw_349(1)), attempt(() => sw_349(0)), attempt(() => sw_349(1))]);
// ce-value
function sw_350(at: number): any {
  switch (at) {
    case 0:
      const v350 = class { x = 5; };
      return id(v350) !== null;
    default:
      return id(v350) !== null;
  }
}
check(350, [attempt(() => sw_350(1)), attempt(() => sw_350(0)), attempt(() => sw_350(1))]);
// ce-named
function sw_351(at: number): any {
  switch (at) {
    case 0:
      const v351 = class Foo { x = 5; };
      return new v351().x;
    default:
      return new v351().x;
  }
}
check(351, [attempt(() => sw_351(1)), attempt(() => sw_351(0)), attempt(() => sw_351(1))]);
// ce-method
function sw_352(at: number): any {
  switch (at) {
    case 0:
      const v352 = class { m(): number { return 5; } };
      return new v352().m();
    default:
      return new v352().m();
  }
}
check(352, [attempt(() => sw_352(1)), attempt(() => sw_352(0)), attempt(() => sw_352(1))]);
// ce-spread
function sw_353(at: number): any {
  switch (at) {
    case 0:
      const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
      return new v353(...pair).x;
    default:
      return new v353(...pair).x;
  }
}
check(353, [attempt(() => sw_353(1)), attempt(() => sw_353(0)), attempt(() => sw_353(1))]);
// cd-new
function sw_354(at: number): any {
  switch (at) {
    case 0:
      class v354 { x = 5; }
      return new v354().x;
    default:
      return new v354().x;
  }
}
check(354, [attempt(() => sw_354(1)), attempt(() => sw_354(0)), attempt(() => sw_354(1))]);
// cd-new-args
function sw_355(at: number): any {
  switch (at) {
    case 0:
      class v355 { x: any; constructor(x: any) { this.x = x; } }
      return new v355(mark()).x;
    default:
      return new v355(mark()).x;
  }
}
check(355, [attempt(() => sw_355(1)), attempt(() => sw_355(0)), attempt(() => sw_355(1))]);
// cd-static
function sw_356(at: number): any {
  switch (at) {
    case 0:
      class v356 { static s = 5; }
      return v356.s;
    default:
      return v356.s;
  }
}
check(356, [attempt(() => sw_356(1)), attempt(() => sw_356(0)), attempt(() => sw_356(1))]);
// cd-static-method
function sw_357(at: number): any {
  switch (at) {
    case 0:
      class v357 { static m(): number { return 5; } }
      return v357.m();
    default:
      return v357.m();
  }
}
check(357, [attempt(() => sw_357(1)), attempt(() => sw_357(0)), attempt(() => sw_357(1))]);
// cd-typeof
function sw_358(at: number): any {
  switch (at) {
    case 0:
      class v358 { x = 5; }
      return typeof v358;
    default:
      return typeof v358;
  }
}
check(358, [attempt(() => sw_358(1)), attempt(() => sw_358(0)), attempt(() => sw_358(1))]);
// cd-instanceof
function sw_359(at: number): any {
  switch (at) {
    case 0:
      class v359 { x = 5; }
      return ({} as any) instanceof v359;
    default:
      return ({} as any) instanceof v359;
  }
}
check(359, [attempt(() => sw_359(1)), attempt(() => sw_359(0)), attempt(() => sw_359(1))]);
// cd-extends
function sw_360(at: number): any {
  switch (at) {
    case 0:
      class v360 { x = 5; }
      return new (class extends v360 {})().x;
    default:
      return new (class extends v360 {})().x;
  }
}
check(360, [attempt(() => sw_360(1)), attempt(() => sw_360(0)), attempt(() => sw_360(1))]);
// cd-value
function sw_361(at: number): any {
  switch (at) {
    case 0:
      class v361 { x = 5; }
      return id(v361) !== null;
    default:
      return id(v361) !== null;
  }
}
check(361, [attempt(() => sw_361(1)), attempt(() => sw_361(0)), attempt(() => sw_361(1))]);
// cd-proto
function sw_362(at: number): any {
  switch (at) {
    case 0:
      class v362 { m(): number { return 5; } }
      return typeof v362.prototype.m;
    default:
      return typeof v362.prototype.m;
  }
}
check(362, [attempt(() => sw_362(1)), attempt(() => sw_362(0)), attempt(() => sw_362(1))]);
// cd-unused
function sw_363(at: number): any {
  switch (at) {
    case 0:
      class v363 { x = 5; }
      return (v363, 1);
    default:
      return (v363, 1);
  }
}
check(363, [attempt(() => sw_363(1)), attempt(() => sw_363(0)), attempt(() => sw_363(1))]);
// cd-static-set
function sw_364(at: number): any {
  switch (at) {
    case 0:
      class v364 { static s = 5; }
      return (v364.s = 6);
    default:
      return (v364.s = 6);
  }
}
check(364, [attempt(() => sw_364(1)), attempt(() => sw_364(0)), attempt(() => sw_364(1))]);
// cd-spread
function sw_365(at: number): any {
  switch (at) {
    case 0:
      class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
      return new v365(...pair).x;
    default:
      return new v365(...pair).x;
  }
}
check(365, [attempt(() => sw_365(1)), attempt(() => sw_365(0)), attempt(() => sw_365(1))]);
// cd-eq
function sw_366(at: number): any {
  switch (at) {
    case 0:
      class v366 { x = 5; }
      return (v366 as any) === table;
    default:
      return (v366 as any) === table;
  }
}
check(366, [attempt(() => sw_366(1)), attempt(() => sw_366(0)), attempt(() => sw_366(1))]);
// k-or
function sw_367(at: number): any {
  switch (at) {
    case 0:
      const v367 = "x";
      return ((rec as any)[v367] ||= 1);
    default:
      return ((rec as any)[v367] ||= 1);
  }
}
check(367, [attempt(() => sw_367(1)), attempt(() => sw_367(0)), attempt(() => sw_367(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
