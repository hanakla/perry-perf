import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"368":"!ReferenceError|n0|!ReferenceError","369":"!ReferenceError|n1|!ReferenceError","370":"!ReferenceError|n1|!ReferenceError","371":"!ReferenceError|n1|!ReferenceError","372":"!ReferenceError|n4|!ReferenceError","373":"!ReferenceError|n4|!ReferenceError","374":"!ReferenceError|n4|!ReferenceError","375":"!ReferenceError|btrue|!ReferenceError","376":"!ReferenceError|n3/1|!ReferenceError","377":"!ReferenceError|n1|!ReferenceError","378":"!ReferenceError|n1|!ReferenceError","379":"!ReferenceError|n30|!ReferenceError","380":"!ReferenceError|n2.5|!ReferenceError","381":"!ReferenceError|sb|!ReferenceError","382":"!ReferenceError|btrue|!ReferenceError","383":"!ReferenceError|n10|!ReferenceError","384":"!ReferenceError|n1|!ReferenceError","385":"!ReferenceError|n60|!ReferenceError","386":"!ReferenceError|n100|!ReferenceError","387":"!ReferenceError|n1|!ReferenceError"};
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
// k-dec
function sw_368(at: number): any {
  switch (at) {
    case 0:
      const v368 = "x";
      return --(rec as any)[v368];
    default:
      return --(rec as any)[v368];
  }
}
check(368, [attempt(() => sw_368(1)), attempt(() => sw_368(0)), attempt(() => sw_368(1))]);
// k-num
function sw_369(at: number): any {
  switch (at) {
    case 0:
      const v369 = 7;
      return ((rec as any)[v369] = 1);
    default:
      return ((rec as any)[v369] = 1);
  }
}
check(369, [attempt(() => sw_369(1)), attempt(() => sw_369(0)), attempt(() => sw_369(1))]);
// k-array
function sw_370(at: number): any {
  switch (at) {
    case 0:
      const v370 = "zz";
      return ((scratch as any)[v370] = 1);
    default:
      return ((scratch as any)[v370] = 1);
  }
}
check(370, [attempt(() => sw_370(1)), attempt(() => sw_370(0)), attempt(() => sw_370(1))]);
// k-stmt
function sw_371(at: number): any {
  switch (at) {
    case 0:
      const v371 = "x";
      return (() => { (rec as any)[v371] = 1; return 1; })();
    default:
      return (() => { (rec as any)[v371] = 1; return 1; })();
  }
}
check(371, [attempt(() => sw_371(1)), attempt(() => sw_371(0)), attempt(() => sw_371(1))]);
// k-this
function sw_372(at: number): any {
  switch (at) {
    case 0:
      const v372 = "x";
      return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
    default:
      return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
  }
}
check(372, [attempt(() => sw_372(1)), attempt(() => sw_372(0)), attempt(() => sw_372(1))]);
// k-class
function sw_373(at: number): any {
  switch (at) {
    case 0:
      const v373 = "x";
      return new (class { [v373] = 4; })()["x" as never];
    default:
      return new (class { [v373] = 4; })()["x" as never];
  }
}
check(373, [attempt(() => sw_373(1)), attempt(() => sw_373(0)), attempt(() => sw_373(1))]);
// k-method
function sw_374(at: number): any {
  switch (at) {
    case 0:
      const v374 = "x";
      return ({ [v374]() { return 4; } } as any).x();
    default:
      return ({ [v374]() { return 4; } } as any).x();
  }
}
check(374, [attempt(() => sw_374(1)), attempt(() => sw_374(0)), attempt(() => sw_374(1))]);
// k-reflect-set
function sw_375(at: number): any {
  switch (at) {
    case 0:
      const v375 = "x";
      return Reflect.set(rec, v375, 1);
    default:
      return Reflect.set(rec, v375, 1);
  }
}
check(375, [attempt(() => sw_375(1)), attempt(() => sw_375(0)), attempt(() => sw_375(1))]);
// k-value-order
function sw_376(at: number): any {
  switch (at) {
    case 0:
      const v376 = "x";
      return ((rec as any)[v376] = mark());
    default:
      return ((rec as any)[v376] = mark());
  }
}
check(376, [attempt(() => sw_376(1)), attempt(() => sw_376(0)), attempt(() => sw_376(1))]);
// k-sym
function sw_377(at: number): any {
  switch (at) {
    case 0:
      const v377 = Symbol.iterator;
      return ((({} as any)[v377]) = 1);
    default:
      return ((({} as any)[v377]) = 1);
  }
}
check(377, [attempt(() => sw_377(1)), attempt(() => sw_377(0)), attempt(() => sw_377(1))]);
// k-tpl
function sw_378(at: number): any {
  switch (at) {
    case 0:
      const v378 = `x`;
      return ((rec as any)[v378] = 1);
    default:
      return ((rec as any)[v378] = 1);
  }
}
check(378, [attempt(() => sw_378(1)), attempt(() => sw_378(0)), attempt(() => sw_378(1))]);
// a-sum
function sw_379(at: number): any {
  switch (at) {
    case 0:
      const v379 = [10, 20, 30];
      return v379[0] + v379[1];
    default:
      return v379[0] + v379[1];
  }
}
check(379, [attempt(() => sw_379(1)), attempt(() => sw_379(0)), attempt(() => sw_379(1))]);
// a-float
function sw_380(at: number): any {
  switch (at) {
    case 0:
      const v380 = [1.5, 2.5];
      return v380[1];
    default:
      return v380[1];
  }
}
check(380, [attempt(() => sw_380(1)), attempt(() => sw_380(0)), attempt(() => sw_380(1))]);
// a-strvar
function sw_381(at: number): any {
  switch (at) {
    case 0:
      const v381 = ["a", "b"];
      return v381[one[0]];
    default:
      return v381[one[0]];
  }
}
check(381, [attempt(() => sw_381(1)), attempt(() => sw_381(0)), attempt(() => sw_381(1))]);
// a-bool
function sw_382(at: number): any {
  switch (at) {
    case 0:
      const v382 = [true, false];
      return v382[0];
    default:
      return v382[0];
  }
}
check(382, [attempt(() => sw_382(1)), attempt(() => sw_382(0)), attempt(() => sw_382(1))]);
// a-at
function sw_383(at: number): any {
  switch (at) {
    case 0:
      const v383 = [10, 20, 30];
      return v383.at(0);
    default:
      return v383.at(0);
  }
}
check(383, [attempt(() => sw_383(1)), attempt(() => sw_383(0)), attempt(() => sw_383(1))]);
// a-indexof
function sw_384(at: number): any {
  switch (at) {
    case 0:
      const v384 = [10, 20, 30];
      return v384.indexOf(20);
    default:
      return v384.indexOf(20);
  }
}
check(384, [attempt(() => sw_384(1)), attempt(() => sw_384(0)), attempt(() => sw_384(1))]);
// a-loop3
function sw_385(at: number): any {
  switch (at) {
    case 0:
      const v385 = [10, 20, 30];
      return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
  }
}
check(385, [attempt(() => sw_385(1)), attempt(() => sw_385(0)), attempt(() => sw_385(1))]);
// a-mask
function sw_386(at: number): any {
  switch (at) {
    case 0:
      const v386 = [10, 20, 30, 40];
      return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
  }
}
check(386, [attempt(() => sw_386(1)), attempt(() => sw_386(0)), attempt(() => sw_386(1))]);
// a-if
function sw_387(at: number): any {
  switch (at) {
    case 0:
      const v387 = [10, 20, 30];
      return (() => { if (v387[0] === 10) return 1; return 2; })();
    default:
      return (() => { if (v387[0] === 10) return 1; return 2; })();
  }
}
check(387, [attempt(() => sw_387(1)), attempt(() => sw_387(0)), attempt(() => sw_387(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
