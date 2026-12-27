import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError|btrue|!ReferenceError","362":"!ReferenceError|sfunction|!ReferenceError","363":"!ReferenceError|n1|!ReferenceError","364":"!ReferenceError|n6|!ReferenceError","365":"!ReferenceError|n2|!ReferenceError","366":"!ReferenceError|bfalse|!ReferenceError","367":"!ReferenceError|n1|!ReferenceError","368":"!ReferenceError|n0|!ReferenceError","369":"!ReferenceError|n1|!ReferenceError","370":"!ReferenceError|n1|!ReferenceError","371":"!ReferenceError|n1|!ReferenceError","372":"!ReferenceError|n4|!ReferenceError","373":"!ReferenceError|n4|!ReferenceError","374":"!ReferenceError|n4|!ReferenceError","375":"!ReferenceError|btrue|!ReferenceError","376":"!ReferenceError|n3/1|!ReferenceError","377":"!ReferenceError|n1|!ReferenceError","378":"!ReferenceError|n1|!ReferenceError","379":"!ReferenceError|n30|!ReferenceError","380":"!ReferenceError|n2.5|!ReferenceError"};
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
function* ge_361(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v361 { x = 5; }
      yield id(v361) !== null;
      return;
    default:
      yield id(v361) !== null;
  }
}
function gr_361(at: number): any { const g = ge_361(at); g.next(); return g.next().value; }
check(361, [attempt(() => gr_361(1)), attempt(() => gr_361(0)), attempt(() => gr_361(1))]);
// cd-proto
function* ge_362(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v362 { m(): number { return 5; } }
      yield typeof v362.prototype.m;
      return;
    default:
      yield typeof v362.prototype.m;
  }
}
function gr_362(at: number): any { const g = ge_362(at); g.next(); return g.next().value; }
check(362, [attempt(() => gr_362(1)), attempt(() => gr_362(0)), attempt(() => gr_362(1))]);
// cd-unused
function* ge_363(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v363 { x = 5; }
      yield (v363, 1);
      return;
    default:
      yield (v363, 1);
  }
}
function gr_363(at: number): any { const g = ge_363(at); g.next(); return g.next().value; }
check(363, [attempt(() => gr_363(1)), attempt(() => gr_363(0)), attempt(() => gr_363(1))]);
// cd-static-set
function* ge_364(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v364 { static s = 5; }
      yield (v364.s = 6);
      return;
    default:
      yield (v364.s = 6);
  }
}
function gr_364(at: number): any { const g = ge_364(at); g.next(); return g.next().value; }
check(364, [attempt(() => gr_364(1)), attempt(() => gr_364(0)), attempt(() => gr_364(1))]);
// cd-spread
function* ge_365(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
      yield new v365(...pair).x;
      return;
    default:
      yield new v365(...pair).x;
  }
}
function gr_365(at: number): any { const g = ge_365(at); g.next(); return g.next().value; }
check(365, [attempt(() => gr_365(1)), attempt(() => gr_365(0)), attempt(() => gr_365(1))]);
// cd-eq
function* ge_366(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      class v366 { x = 5; }
      yield (v366 as any) === table;
      return;
    default:
      yield (v366 as any) === table;
  }
}
function gr_366(at: number): any { const g = ge_366(at); g.next(); return g.next().value; }
check(366, [attempt(() => gr_366(1)), attempt(() => gr_366(0)), attempt(() => gr_366(1))]);
// k-or
function* ge_367(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v367 = "x";
      yield ((rec as any)[v367] ||= 1);
      return;
    default:
      yield ((rec as any)[v367] ||= 1);
  }
}
function gr_367(at: number): any { const g = ge_367(at); g.next(); return g.next().value; }
check(367, [attempt(() => gr_367(1)), attempt(() => gr_367(0)), attempt(() => gr_367(1))]);
// k-dec
function* ge_368(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v368 = "x";
      yield --(rec as any)[v368];
      return;
    default:
      yield --(rec as any)[v368];
  }
}
function gr_368(at: number): any { const g = ge_368(at); g.next(); return g.next().value; }
check(368, [attempt(() => gr_368(1)), attempt(() => gr_368(0)), attempt(() => gr_368(1))]);
// k-num
function* ge_369(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v369 = 7;
      yield ((rec as any)[v369] = 1);
      return;
    default:
      yield ((rec as any)[v369] = 1);
  }
}
function gr_369(at: number): any { const g = ge_369(at); g.next(); return g.next().value; }
check(369, [attempt(() => gr_369(1)), attempt(() => gr_369(0)), attempt(() => gr_369(1))]);
// k-array
function* ge_370(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v370 = "zz";
      yield ((scratch as any)[v370] = 1);
      return;
    default:
      yield ((scratch as any)[v370] = 1);
  }
}
function gr_370(at: number): any { const g = ge_370(at); g.next(); return g.next().value; }
check(370, [attempt(() => gr_370(1)), attempt(() => gr_370(0)), attempt(() => gr_370(1))]);
// k-stmt
function* ge_371(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v371 = "x";
      yield (() => { (rec as any)[v371] = 1; return 1; })();
      return;
    default:
      yield (() => { (rec as any)[v371] = 1; return 1; })();
  }
}
function gr_371(at: number): any { const g = ge_371(at); g.next(); return g.next().value; }
check(371, [attempt(() => gr_371(1)), attempt(() => gr_371(0)), attempt(() => gr_371(1))]);
// k-this
function* ge_372(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v372 = "x";
      yield (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
      return;
    default:
      yield (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
  }
}
function gr_372(at: number): any { const g = ge_372(at); g.next(); return g.next().value; }
check(372, [attempt(() => gr_372(1)), attempt(() => gr_372(0)), attempt(() => gr_372(1))]);
// k-class
function* ge_373(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v373 = "x";
      yield new (class { [v373] = 4; })()["x" as never];
      return;
    default:
      yield new (class { [v373] = 4; })()["x" as never];
  }
}
function gr_373(at: number): any { const g = ge_373(at); g.next(); return g.next().value; }
check(373, [attempt(() => gr_373(1)), attempt(() => gr_373(0)), attempt(() => gr_373(1))]);
// k-method
function* ge_374(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v374 = "x";
      yield ({ [v374]() { return 4; } } as any).x();
      return;
    default:
      yield ({ [v374]() { return 4; } } as any).x();
  }
}
function gr_374(at: number): any { const g = ge_374(at); g.next(); return g.next().value; }
check(374, [attempt(() => gr_374(1)), attempt(() => gr_374(0)), attempt(() => gr_374(1))]);
// k-reflect-set
function* ge_375(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v375 = "x";
      yield Reflect.set(rec, v375, 1);
      return;
    default:
      yield Reflect.set(rec, v375, 1);
  }
}
function gr_375(at: number): any { const g = ge_375(at); g.next(); return g.next().value; }
check(375, [attempt(() => gr_375(1)), attempt(() => gr_375(0)), attempt(() => gr_375(1))]);
// k-value-order
function* ge_376(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v376 = "x";
      yield ((rec as any)[v376] = mark());
      return;
    default:
      yield ((rec as any)[v376] = mark());
  }
}
function gr_376(at: number): any { const g = ge_376(at); g.next(); return g.next().value; }
check(376, [attempt(() => gr_376(1)), attempt(() => gr_376(0)), attempt(() => gr_376(1))]);
// k-sym
function* ge_377(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v377 = Symbol.iterator;
      yield ((({} as any)[v377]) = 1);
      return;
    default:
      yield ((({} as any)[v377]) = 1);
  }
}
function gr_377(at: number): any { const g = ge_377(at); g.next(); return g.next().value; }
check(377, [attempt(() => gr_377(1)), attempt(() => gr_377(0)), attempt(() => gr_377(1))]);
// k-tpl
function* ge_378(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v378 = `x`;
      yield ((rec as any)[v378] = 1);
      return;
    default:
      yield ((rec as any)[v378] = 1);
  }
}
function gr_378(at: number): any { const g = ge_378(at); g.next(); return g.next().value; }
check(378, [attempt(() => gr_378(1)), attempt(() => gr_378(0)), attempt(() => gr_378(1))]);
// a-sum
function* ge_379(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v379 = [10, 20, 30];
      yield v379[0] + v379[1];
      return;
    default:
      yield v379[0] + v379[1];
  }
}
function gr_379(at: number): any { const g = ge_379(at); g.next(); return g.next().value; }
check(379, [attempt(() => gr_379(1)), attempt(() => gr_379(0)), attempt(() => gr_379(1))]);
// a-float
function* ge_380(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v380 = [1.5, 2.5];
      yield v380[1];
      return;
    default:
      yield v380[1];
  }
}
function gr_380(at: number): any { const g = ge_380(at); g.next(); return g.next().value; }
check(380, [attempt(() => gr_380(1)), attempt(() => gr_380(0)), attempt(() => gr_380(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
