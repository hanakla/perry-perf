import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError|btrue","362":"!ReferenceError|sfunction","363":"!ReferenceError|n1","364":"!ReferenceError|n6","365":"!ReferenceError|n2","366":"!ReferenceError|bfalse","367":"!ReferenceError|n1","368":"!ReferenceError|n0","369":"!ReferenceError|n1","370":"!ReferenceError|n1","371":"!ReferenceError|n1","372":"!ReferenceError|n4","373":"!ReferenceError|n4","374":"!ReferenceError|n4","375":"!ReferenceError|btrue","376":"!ReferenceError|n3/1","377":"!ReferenceError|n1","378":"!ReferenceError|n1","379":"!ReferenceError|n30","380":"!ReferenceError|n2.5"};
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
function cm_361(): string[] {
  class Early { m(): any { return id(v361) !== null; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v361 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(361, cm_361());
// cd-proto
function cm_362(): string[] {
  class Early { m(): any { return typeof v362.prototype.m; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v362 { m(): number { return 5; } }
  return [early, attempt(() => e.m())];
}
check(362, cm_362());
// cd-unused
function cm_363(): string[] {
  class Early { m(): any { return (v363, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v363 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(363, cm_363());
// cd-static-set
function cm_364(): string[] {
  class Early { m(): any { return (v364.s = 6); } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v364 { static s = 5; }
  return [early, attempt(() => e.m())];
}
check(364, cm_364());
// cd-spread
function cm_365(): string[] {
  class Early { m(): any { return new v365(...pair).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
  return [early, attempt(() => e.m())];
}
check(365, cm_365());
// cd-eq
function cm_366(): string[] {
  class Early { m(): any { return (v366 as any) === table; } }
  const e = new Early();
  const early = attempt(() => e.m());
  class v366 { x = 5; }
  return [early, attempt(() => e.m())];
}
check(366, cm_366());
// k-or
function cm_367(): string[] {
  class Early { m(): any { return ((rec as any)[v367] ||= 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v367 = "x";
  return [early, attempt(() => e.m())];
}
check(367, cm_367());
// k-dec
function cm_368(): string[] {
  class Early { m(): any { return --(rec as any)[v368]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v368 = "x";
  return [early, attempt(() => e.m())];
}
check(368, cm_368());
// k-num
function cm_369(): string[] {
  class Early { m(): any { return ((rec as any)[v369] = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v369 = 7;
  return [early, attempt(() => e.m())];
}
check(369, cm_369());
// k-array
function cm_370(): string[] {
  class Early { m(): any { return ((scratch as any)[v370] = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v370 = "zz";
  return [early, attempt(() => e.m())];
}
check(370, cm_370());
// k-stmt
function cm_371(): string[] {
  class Early { m(): any { return (() => { (rec as any)[v371] = 1; return 1; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v371 = "x";
  return [early, attempt(() => e.m())];
}
check(371, cm_371());
// k-this
function cm_372(): string[] {
  class Early { m(): any { return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 }); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v372 = "x";
  return [early, attempt(() => e.m())];
}
check(372, cm_372());
// k-class
function cm_373(): string[] {
  class Early { m(): any { return new (class { [v373] = 4; })()["x" as never]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v373 = "x";
  return [early, attempt(() => e.m())];
}
check(373, cm_373());
// k-method
function cm_374(): string[] {
  class Early { m(): any { return ({ [v374]() { return 4; } } as any).x(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v374 = "x";
  return [early, attempt(() => e.m())];
}
check(374, cm_374());
// k-reflect-set
function cm_375(): string[] {
  class Early { m(): any { return Reflect.set(rec, v375, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v375 = "x";
  return [early, attempt(() => e.m())];
}
check(375, cm_375());
// k-value-order
function cm_376(): string[] {
  class Early { m(): any { return ((rec as any)[v376] = mark()); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v376 = "x";
  return [early, attempt(() => e.m())];
}
check(376, cm_376());
// k-sym
function cm_377(): string[] {
  class Early { m(): any { return ((({} as any)[v377]) = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v377 = Symbol.iterator;
  return [early, attempt(() => e.m())];
}
check(377, cm_377());
// k-tpl
function cm_378(): string[] {
  class Early { m(): any { return ((rec as any)[v378] = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v378 = `x`;
  return [early, attempt(() => e.m())];
}
check(378, cm_378());
// a-sum
function cm_379(): string[] {
  class Early { m(): any { return v379[0] + v379[1]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v379 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(379, cm_379());
// a-float
function cm_380(): string[] {
  class Early { m(): any { return v380[1]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v380 = [1.5, 2.5];
  return [early, attempt(() => e.m())];
}
check(380, cm_380());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
