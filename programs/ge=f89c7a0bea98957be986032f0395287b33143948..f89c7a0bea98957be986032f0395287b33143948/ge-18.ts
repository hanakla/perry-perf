import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|btrue|!ReferenceError","342":"!ReferenceError|sa/b|!ReferenceError","343":"!ReferenceError|sb|!ReferenceError","344":"!ReferenceError|n5|!ReferenceError","345":"!ReferenceError|n5|!ReferenceError","346":"!ReferenceError|bfalse|!ReferenceError","347":"!ReferenceError|sfunction|!ReferenceError","348":"!ReferenceError|n5|!ReferenceError","349":"!ReferenceError|n3/1|!ReferenceError","350":"!ReferenceError|btrue|!ReferenceError","351":"!ReferenceError|n5|!ReferenceError","352":"!ReferenceError|n5|!ReferenceError","353":"!ReferenceError|n2|!ReferenceError","354":"!ReferenceError|n5|!ReferenceError","355":"!ReferenceError|n3/1|!ReferenceError","356":"!ReferenceError|n5|!ReferenceError","357":"!ReferenceError|n5|!ReferenceError","358":"!ReferenceError|sfunction|!ReferenceError","359":"!ReferenceError|bfalse|!ReferenceError","360":"!ReferenceError|n5|!ReferenceError"};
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
function* ge_341(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v341 = fs;
      yield v341.existsSync("/");
      return;
    default:
      yield v341.existsSync("/");
  }
}
function gr_341(at: number): any { const g = ge_341(at); g.next(); return g.next().value; }
check(341, [attempt(() => gr_341(1)), attempt(() => gr_341(0)), attempt(() => gr_341(1))]);
// n-join
function* ge_342(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v342 = path.join;
      yield v342("a", "b");
      return;
    default:
      yield v342("a", "b");
  }
}
function gr_342(at: number): any { const g = ge_342(at); g.next(); return g.next().value; }
check(342, [attempt(() => gr_342(1)), attempt(() => gr_342(0)), attempt(() => gr_342(1))]);
// n-path
function* ge_343(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v343 = path;
      yield v343.basename("/a/b");
      return;
    default:
      yield v343.basename("/a/b");
  }
}
function gr_343(at: number): any { const g = ge_343(at); g.next(); return g.next().value; }
check(343, [attempt(() => gr_343(1)), attempt(() => gr_343(0)), attempt(() => gr_343(1))]);
// ce-static
function* ge_344(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v344 = class { static s = 5; };
      yield v344.s;
      return;
    default:
      yield v344.s;
  }
}
function gr_344(at: number): any { const g = ge_344(at); g.next(); return g.next().value; }
check(344, [attempt(() => gr_344(1)), attempt(() => gr_344(0)), attempt(() => gr_344(1))]);
// ce-static-method
function* ge_345(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v345 = class { static m(): number { return 5; } };
      yield v345.m();
      return;
    default:
      yield v345.m();
  }
}
function gr_345(at: number): any { const g = ge_345(at); g.next(); return g.next().value; }
check(345, [attempt(() => gr_345(1)), attempt(() => gr_345(0)), attempt(() => gr_345(1))]);
// ce-instanceof
function* ge_346(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v346 = class { x = 5; };
      yield ({} as any) instanceof v346;
      return;
    default:
      yield ({} as any) instanceof v346;
  }
}
function gr_346(at: number): any { const g = ge_346(at); g.next(); return g.next().value; }
check(346, [attempt(() => gr_346(1)), attempt(() => gr_346(0)), attempt(() => gr_346(1))]);
// ce-typeof
function* ge_347(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v347 = class { x = 5; };
      yield typeof v347;
      return;
    default:
      yield typeof v347;
  }
}
function gr_347(at: number): any { const g = ge_347(at); g.next(); return g.next().value; }
check(347, [attempt(() => gr_347(1)), attempt(() => gr_347(0)), attempt(() => gr_347(1))]);
// ce-extends
function* ge_348(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v348 = class { x = 5; };
      yield new (class extends v348 {})().x;
      return;
    default:
      yield new (class extends v348 {})().x;
  }
}
function gr_348(at: number): any { const g = ge_348(at); g.next(); return g.next().value; }
check(348, [attempt(() => gr_348(1)), attempt(() => gr_348(0)), attempt(() => gr_348(1))]);
// ce-args
function* ge_349(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v349 = class { x: any; constructor(x: any) { this.x = x; } };
      yield new v349(mark()).x;
      return;
    default:
      yield new v349(mark()).x;
  }
}
function gr_349(at: number): any { const g = ge_349(at); g.next(); return g.next().value; }
check(349, [attempt(() => gr_349(1)), attempt(() => gr_349(0)), attempt(() => gr_349(1))]);
// ce-value
function* ge_350(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v350 = class { x = 5; };
      yield id(v350) !== null;
      return;
    default:
      yield id(v350) !== null;
  }
}
function gr_350(at: number): any { const g = ge_350(at); g.next(); return g.next().value; }
check(350, [attempt(() => gr_350(1)), attempt(() => gr_350(0)), attempt(() => gr_350(1))]);
// ce-named
function* ge_351(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v351 = class Foo { x = 5; };
      yield new v351().x;
      return;
    default:
      yield new v351().x;
  }
}
function gr_351(at: number): any { const g = ge_351(at); g.next(); return g.next().value; }
check(351, [attempt(() => gr_351(1)), attempt(() => gr_351(0)), attempt(() => gr_351(1))]);
// ce-method
function* ge_352(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v352 = class { m(): number { return 5; } };
      yield new v352().m();
      return;
    default:
      yield new v352().m();
  }
}
function gr_352(at: number): any { const g = ge_352(at); g.next(); return g.next().value; }
check(352, [attempt(() => gr_352(1)), attempt(() => gr_352(0)), attempt(() => gr_352(1))]);
// ce-spread
function* ge_353(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
      yield new v353(...pair).x;
      return;
    default:
      yield new v353(...pair).x;
  }
}
function gr_353(at: number): any { const g = ge_353(at); g.next(); return g.next().value; }
check(353, [attempt(() => gr_353(1)), attempt(() => gr_353(0)), attempt(() => gr_353(1))]);
// cd-new
function* ge_354(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v354 { x = 5; }
      yield new v354().x;
      return;
    default:
      yield new v354().x;
  }
}
function gr_354(at: number): any { const g = ge_354(at); g.next(); return g.next().value; }
check(354, [attempt(() => gr_354(1)), attempt(() => gr_354(0)), attempt(() => gr_354(1))]);
// cd-new-args
function* ge_355(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v355 { x: any; constructor(x: any) { this.x = x; } }
      yield new v355(mark()).x;
      return;
    default:
      yield new v355(mark()).x;
  }
}
function gr_355(at: number): any { const g = ge_355(at); g.next(); return g.next().value; }
check(355, [attempt(() => gr_355(1)), attempt(() => gr_355(0)), attempt(() => gr_355(1))]);
// cd-static
function* ge_356(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v356 { static s = 5; }
      yield v356.s;
      return;
    default:
      yield v356.s;
  }
}
function gr_356(at: number): any { const g = ge_356(at); g.next(); return g.next().value; }
check(356, [attempt(() => gr_356(1)), attempt(() => gr_356(0)), attempt(() => gr_356(1))]);
// cd-static-method
function* ge_357(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v357 { static m(): number { return 5; } }
      yield v357.m();
      return;
    default:
      yield v357.m();
  }
}
function gr_357(at: number): any { const g = ge_357(at); g.next(); return g.next().value; }
check(357, [attempt(() => gr_357(1)), attempt(() => gr_357(0)), attempt(() => gr_357(1))]);
// cd-typeof
function* ge_358(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v358 { x = 5; }
      yield typeof v358;
      return;
    default:
      yield typeof v358;
  }
}
function gr_358(at: number): any { const g = ge_358(at); g.next(); return g.next().value; }
check(358, [attempt(() => gr_358(1)), attempt(() => gr_358(0)), attempt(() => gr_358(1))]);
// cd-instanceof
function* ge_359(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v359 { x = 5; }
      yield ({} as any) instanceof v359;
      return;
    default:
      yield ({} as any) instanceof v359;
  }
}
function gr_359(at: number): any { const g = ge_359(at); g.next(); return g.next().value; }
check(359, [attempt(() => gr_359(1)), attempt(() => gr_359(0)), attempt(() => gr_359(1))]);
// cd-extends
function* ge_360(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v360 { x = 5; }
      yield new (class extends v360 {})().x;
      return;
    default:
      yield new (class extends v360 {})().x;
  }
}
function gr_360(at: number): any { const g = ge_360(at); g.next(); return g.next().value; }
check(360, [attempt(() => gr_360(1)), attempt(() => gr_360(0)), attempt(() => gr_360(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
