import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError|btrue|!ReferenceError","362":"!ReferenceError|sfunction|!ReferenceError","363":"!ReferenceError|n1|!ReferenceError","364":"!ReferenceError|n6|!ReferenceError","365":"!ReferenceError|n2|!ReferenceError","366":"!ReferenceError|bfalse|!ReferenceError","367":"!ReferenceError|n1|!ReferenceError","368":"!ReferenceError|n0|!ReferenceError","369":"!ReferenceError|n1|!ReferenceError","370":"!ReferenceError|n1|!ReferenceError","371":"!ReferenceError|n1|!ReferenceError","372":"!ReferenceError|n4|!ReferenceError","373":"!ReferenceError|n4|!ReferenceError","374":"!ReferenceError|n4|!ReferenceError","375":"!ReferenceError|btrue|!ReferenceError","376":"!ReferenceError|n3|!ReferenceError","377":"!ReferenceError|n1|!ReferenceError","378":"!ReferenceError|n1|!ReferenceError","379":"!ReferenceError|n30|!ReferenceError","380":"!ReferenceError|n2.5|!ReferenceError"};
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
async function as_361(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v361 { x = 5; }
      return id(v361) !== null;
    default:
      return id(v361) !== null;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_361(at))); check(361, got); }
// cd-proto
async function as_362(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v362 { m(): number { return 5; } }
      return typeof v362.prototype.m;
    default:
      return typeof v362.prototype.m;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_362(at))); check(362, got); }
// cd-unused
async function as_363(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v363 { x = 5; }
      return (v363, 1);
    default:
      return (v363, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_363(at))); check(363, got); }
// cd-static-set
async function as_364(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v364 { static s = 5; }
      return (v364.s = 6);
    default:
      return (v364.s = 6);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_364(at))); check(364, got); }
// cd-spread
async function as_365(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
      return new v365(...pair).x;
    default:
      return new v365(...pair).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_365(at))); check(365, got); }
// cd-eq
async function as_366(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v366 { x = 5; }
      return (v366 as any) === table;
    default:
      return (v366 as any) === table;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_366(at))); check(366, got); }
// k-or
async function as_367(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v367 = "x";
      return ((rec as any)[v367] ||= 1);
    default:
      return ((rec as any)[v367] ||= 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_367(at))); check(367, got); }
// k-dec
async function as_368(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v368 = "x";
      return --(rec as any)[v368];
    default:
      return --(rec as any)[v368];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_368(at))); check(368, got); }
// k-num
async function as_369(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v369 = 7;
      return ((rec as any)[v369] = 1);
    default:
      return ((rec as any)[v369] = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_369(at))); check(369, got); }
// k-array
async function as_370(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v370 = "zz";
      return ((scratch as any)[v370] = 1);
    default:
      return ((scratch as any)[v370] = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_370(at))); check(370, got); }
// k-stmt
async function as_371(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v371 = "x";
      return (() => { (rec as any)[v371] = 1; return 1; })();
    default:
      return (() => { (rec as any)[v371] = 1; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_371(at))); check(371, got); }
// k-this
async function as_372(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v372 = "x";
      return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
    default:
      return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_372(at))); check(372, got); }
// k-class
async function as_373(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v373 = "x";
      return new (class { [v373] = 4; })()["x" as never];
    default:
      return new (class { [v373] = 4; })()["x" as never];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_373(at))); check(373, got); }
// k-method
async function as_374(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v374 = "x";
      return ({ [v374]() { return 4; } } as any).x();
    default:
      return ({ [v374]() { return 4; } } as any).x();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_374(at))); check(374, got); }
// k-reflect-set
async function as_375(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v375 = "x";
      return Reflect.set(rec, v375, 1);
    default:
      return Reflect.set(rec, v375, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_375(at))); check(375, got); }
// k-value-order
async function as_376(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v376 = "x";
      return ((rec as any)[v376] = mark());
    default:
      return ((rec as any)[v376] = mark());
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_376(at))); check(376, got); }
// k-sym
async function as_377(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v377 = Symbol.iterator;
      return ((({} as any)[v377]) = 1);
    default:
      return ((({} as any)[v377]) = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_377(at))); check(377, got); }
// k-tpl
async function as_378(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v378 = `x`;
      return ((rec as any)[v378] = 1);
    default:
      return ((rec as any)[v378] = 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_378(at))); check(378, got); }
// a-sum
async function as_379(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v379 = [10, 20, 30];
      return v379[0] + v379[1];
    default:
      return v379[0] + v379[1];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_379(at))); check(379, got); }
// a-float
async function as_380(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v380 = [1.5, 2.5];
      return v380[1];
    default:
      return v380[1];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_380(at))); check(380, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
