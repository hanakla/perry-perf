import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError|!ReferenceError|btrue|btrue","362":"!ReferenceError|!ReferenceError|sfunction|sfunction","363":"!ReferenceError|!ReferenceError|n1|n1","364":"!ReferenceError|!ReferenceError|n6|n6","365":"!ReferenceError|!ReferenceError|n2|n2","366":"!ReferenceError|!ReferenceError|bfalse|bfalse","367":"!ReferenceError|!ReferenceError|n1|n1","368":"!ReferenceError|!ReferenceError|n0|n-1","369":"!ReferenceError|!ReferenceError|n1|n1","370":"!ReferenceError|!ReferenceError|n1|n1","371":"!ReferenceError|!ReferenceError|n1|n1","372":"!ReferenceError|!ReferenceError|n4|n4","373":"!ReferenceError|!ReferenceError|n4|n4","374":"!ReferenceError|!ReferenceError|n4|n4","375":"!ReferenceError|!ReferenceError|btrue|btrue","376":"!ReferenceError|!ReferenceError|n3/1|n3/1","377":"!ReferenceError|!ReferenceError|n1|n1","378":"!ReferenceError|!ReferenceError|n1|n1","379":"!ReferenceError|!ReferenceError|n30|n30","380":"!ReferenceError|!ReferenceError|n2.5|n2.5"};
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
// cd-value
class Mc_361 { m(): any { return id(v361) !== null; } static s(): any { return id(v361) !== null; } }
const mc_361 = new Mc_361();
const mearly_361 = [attempt(() => mc_361.m()), attempt(() => Mc_361.s())];
class v361 { x = 5; }
check(361, [...mearly_361, attempt(() => mc_361.m()), attempt(() => Mc_361.s())]);
// cd-proto
class Mc_362 { m(): any { return typeof v362.prototype.m; } static s(): any { return typeof v362.prototype.m; } }
const mc_362 = new Mc_362();
const mearly_362 = [attempt(() => mc_362.m()), attempt(() => Mc_362.s())];
class v362 { m(): number { return 5; } }
check(362, [...mearly_362, attempt(() => mc_362.m()), attempt(() => Mc_362.s())]);
// cd-unused
class Mc_363 { m(): any { return (v363, 1); } static s(): any { return (v363, 1); } }
const mc_363 = new Mc_363();
const mearly_363 = [attempt(() => mc_363.m()), attempt(() => Mc_363.s())];
class v363 { x = 5; }
check(363, [...mearly_363, attempt(() => mc_363.m()), attempt(() => Mc_363.s())]);
// cd-static-set
class Mc_364 { m(): any { return (v364.s = 6); } static s(): any { return (v364.s = 6); } }
const mc_364 = new Mc_364();
const mearly_364 = [attempt(() => mc_364.m()), attempt(() => Mc_364.s())];
class v364 { static s = 5; }
check(364, [...mearly_364, attempt(() => mc_364.m()), attempt(() => Mc_364.s())]);
// cd-spread
class Mc_365 { m(): any { return new v365(...pair).x; } static s(): any { return new v365(...pair).x; } }
const mc_365 = new Mc_365();
const mearly_365 = [attempt(() => mc_365.m()), attempt(() => Mc_365.s())];
class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
check(365, [...mearly_365, attempt(() => mc_365.m()), attempt(() => Mc_365.s())]);
// cd-eq
class Mc_366 { m(): any { return (v366 as any) === table; } static s(): any { return (v366 as any) === table; } }
const mc_366 = new Mc_366();
const mearly_366 = [attempt(() => mc_366.m()), attempt(() => Mc_366.s())];
class v366 { x = 5; }
check(366, [...mearly_366, attempt(() => mc_366.m()), attempt(() => Mc_366.s())]);
// k-or
class Mc_367 { m(): any { return ((rec as any)[v367] ||= 1); } static s(): any { return ((rec as any)[v367] ||= 1); } }
const mc_367 = new Mc_367();
const mearly_367 = [attempt(() => mc_367.m()), attempt(() => Mc_367.s())];
const v367 = "x";
check(367, [...mearly_367, attempt(() => mc_367.m()), attempt(() => Mc_367.s())]);
// k-dec
class Mc_368 { m(): any { return --(rec as any)[v368]; } static s(): any { return --(rec as any)[v368]; } }
const mc_368 = new Mc_368();
const mearly_368 = [attempt(() => mc_368.m()), attempt(() => Mc_368.s())];
const v368 = "x";
check(368, [...mearly_368, attempt(() => mc_368.m()), attempt(() => Mc_368.s())]);
// k-num
class Mc_369 { m(): any { return ((rec as any)[v369] = 1); } static s(): any { return ((rec as any)[v369] = 1); } }
const mc_369 = new Mc_369();
const mearly_369 = [attempt(() => mc_369.m()), attempt(() => Mc_369.s())];
const v369 = 7;
check(369, [...mearly_369, attempt(() => mc_369.m()), attempt(() => Mc_369.s())]);
// k-array
class Mc_370 { m(): any { return ((scratch as any)[v370] = 1); } static s(): any { return ((scratch as any)[v370] = 1); } }
const mc_370 = new Mc_370();
const mearly_370 = [attempt(() => mc_370.m()), attempt(() => Mc_370.s())];
const v370 = "zz";
check(370, [...mearly_370, attempt(() => mc_370.m()), attempt(() => Mc_370.s())]);
// k-stmt
class Mc_371 { m(): any { return (() => { (rec as any)[v371] = 1; return 1; })(); } static s(): any { return (() => { (rec as any)[v371] = 1; return 1; })(); } }
const mc_371 = new Mc_371();
const mearly_371 = [attempt(() => mc_371.m()), attempt(() => Mc_371.s())];
const v371 = "x";
check(371, [...mearly_371, attempt(() => mc_371.m()), attempt(() => Mc_371.s())]);
// k-this
class Mc_372 { m(): any { return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 }); } static s(): any { return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 }); } }
const mc_372 = new Mc_372();
const mearly_372 = [attempt(() => mc_372.m()), attempt(() => Mc_372.s())];
const v372 = "x";
check(372, [...mearly_372, attempt(() => mc_372.m()), attempt(() => Mc_372.s())]);
// k-class
class Mc_373 { m(): any { return new (class { [v373] = 4; })()["x" as never]; } static s(): any { return new (class { [v373] = 4; })()["x" as never]; } }
const mc_373 = new Mc_373();
const mearly_373 = [attempt(() => mc_373.m()), attempt(() => Mc_373.s())];
const v373 = "x";
check(373, [...mearly_373, attempt(() => mc_373.m()), attempt(() => Mc_373.s())]);
// k-method
class Mc_374 { m(): any { return ({ [v374]() { return 4; } } as any).x(); } static s(): any { return ({ [v374]() { return 4; } } as any).x(); } }
const mc_374 = new Mc_374();
const mearly_374 = [attempt(() => mc_374.m()), attempt(() => Mc_374.s())];
const v374 = "x";
check(374, [...mearly_374, attempt(() => mc_374.m()), attempt(() => Mc_374.s())]);
// k-reflect-set
class Mc_375 { m(): any { return Reflect.set(rec, v375, 1); } static s(): any { return Reflect.set(rec, v375, 1); } }
const mc_375 = new Mc_375();
const mearly_375 = [attempt(() => mc_375.m()), attempt(() => Mc_375.s())];
const v375 = "x";
check(375, [...mearly_375, attempt(() => mc_375.m()), attempt(() => Mc_375.s())]);
// k-value-order
class Mc_376 { m(): any { return ((rec as any)[v376] = mark()); } static s(): any { return ((rec as any)[v376] = mark()); } }
const mc_376 = new Mc_376();
const mearly_376 = [attempt(() => mc_376.m()), attempt(() => Mc_376.s())];
const v376 = "x";
check(376, [...mearly_376, attempt(() => mc_376.m()), attempt(() => Mc_376.s())]);
// k-sym
class Mc_377 { m(): any { return ((({} as any)[v377]) = 1); } static s(): any { return ((({} as any)[v377]) = 1); } }
const mc_377 = new Mc_377();
const mearly_377 = [attempt(() => mc_377.m()), attempt(() => Mc_377.s())];
const v377 = Symbol.iterator;
check(377, [...mearly_377, attempt(() => mc_377.m()), attempt(() => Mc_377.s())]);
// k-tpl
class Mc_378 { m(): any { return ((rec as any)[v378] = 1); } static s(): any { return ((rec as any)[v378] = 1); } }
const mc_378 = new Mc_378();
const mearly_378 = [attempt(() => mc_378.m()), attempt(() => Mc_378.s())];
const v378 = `x`;
check(378, [...mearly_378, attempt(() => mc_378.m()), attempt(() => Mc_378.s())]);
// a-sum
class Mc_379 { m(): any { return v379[0] + v379[1]; } static s(): any { return v379[0] + v379[1]; } }
const mc_379 = new Mc_379();
const mearly_379 = [attempt(() => mc_379.m()), attempt(() => Mc_379.s())];
const v379 = [10, 20, 30];
check(379, [...mearly_379, attempt(() => mc_379.m()), attempt(() => Mc_379.s())]);
// a-float
class Mc_380 { m(): any { return v380[1]; } static s(): any { return v380[1]; } }
const mc_380 = new Mc_380();
const mearly_380 = [attempt(() => mc_380.m()), attempt(() => Mc_380.s())];
const v380 = [1.5, 2.5];
check(380, [...mearly_380, attempt(() => mc_380.m()), attempt(() => Mc_380.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
