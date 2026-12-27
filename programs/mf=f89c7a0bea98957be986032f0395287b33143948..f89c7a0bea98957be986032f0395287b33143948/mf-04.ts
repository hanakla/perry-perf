import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"368":"!ReferenceError|n0","369":"!ReferenceError|n1","370":"!ReferenceError|n1","371":"!ReferenceError|n1","372":"!ReferenceError|n4","373":"!ReferenceError|n4","374":"!ReferenceError|n4","375":"!ReferenceError|btrue","376":"!ReferenceError|n3/1","377":"!ReferenceError|n1","378":"!ReferenceError|n1","379":"!ReferenceError|n30","380":"!ReferenceError|n2.5","381":"!ReferenceError|sb","382":"!ReferenceError|btrue","383":"!ReferenceError|n10","384":"!ReferenceError|n1","385":"!ReferenceError|n60","386":"!ReferenceError|n100","387":"!ReferenceError|n1"};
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
const early_368 = attempt(use_368);
const v368 = "x";
function use_368(): any { return --(rec as any)[v368]; }
check(368, [early_368, attempt(use_368)]);
// k-num
const early_369 = attempt(use_369);
const v369 = 7;
function use_369(): any { return ((rec as any)[v369] = 1); }
check(369, [early_369, attempt(use_369)]);
// k-array
const early_370 = attempt(use_370);
const v370 = "zz";
function use_370(): any { return ((scratch as any)[v370] = 1); }
check(370, [early_370, attempt(use_370)]);
// k-stmt
const early_371 = attempt(use_371);
const v371 = "x";
function use_371(): any { return (() => { (rec as any)[v371] = 1; return 1; })(); }
check(371, [early_371, attempt(use_371)]);
// k-this
const early_372 = attempt(use_372);
const v372 = "x";
function use_372(): any { return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 }); }
check(372, [early_372, attempt(use_372)]);
// k-class
const early_373 = attempt(use_373);
const v373 = "x";
function use_373(): any { return new (class { [v373] = 4; })()["x" as never]; }
check(373, [early_373, attempt(use_373)]);
// k-method
const early_374 = attempt(use_374);
const v374 = "x";
function use_374(): any { return ({ [v374]() { return 4; } } as any).x(); }
check(374, [early_374, attempt(use_374)]);
// k-reflect-set
const early_375 = attempt(use_375);
const v375 = "x";
function use_375(): any { return Reflect.set(rec, v375, 1); }
check(375, [early_375, attempt(use_375)]);
// k-value-order
const early_376 = attempt(use_376);
const v376 = "x";
function use_376(): any { return ((rec as any)[v376] = mark()); }
check(376, [early_376, attempt(use_376)]);
// k-sym
const early_377 = attempt(use_377);
const v377 = Symbol.iterator;
function use_377(): any { return ((({} as any)[v377]) = 1); }
check(377, [early_377, attempt(use_377)]);
// k-tpl
const early_378 = attempt(use_378);
const v378 = `x`;
function use_378(): any { return ((rec as any)[v378] = 1); }
check(378, [early_378, attempt(use_378)]);
// a-sum
const early_379 = attempt(use_379);
const v379 = [10, 20, 30];
function use_379(): any { return v379[0] + v379[1]; }
check(379, [early_379, attempt(use_379)]);
// a-float
const early_380 = attempt(use_380);
const v380 = [1.5, 2.5];
function use_380(): any { return v380[1]; }
check(380, [early_380, attempt(use_380)]);
// a-strvar
const early_381 = attempt(use_381);
const v381 = ["a", "b"];
function use_381(): any { return v381[one[0]]; }
check(381, [early_381, attempt(use_381)]);
// a-bool
const early_382 = attempt(use_382);
const v382 = [true, false];
function use_382(): any { return v382[0]; }
check(382, [early_382, attempt(use_382)]);
// a-at
const early_383 = attempt(use_383);
const v383 = [10, 20, 30];
function use_383(): any { return v383.at(0); }
check(383, [early_383, attempt(use_383)]);
// a-indexof
const early_384 = attempt(use_384);
const v384 = [10, 20, 30];
function use_384(): any { return v384.indexOf(20); }
check(384, [early_384, attempt(use_384)]);
// a-loop3
const early_385 = attempt(use_385);
const v385 = [10, 20, 30];
function use_385(): any { return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })(); }
check(385, [early_385, attempt(use_385)]);
// a-mask
const early_386 = attempt(use_386);
const v386 = [10, 20, 30, 40];
function use_386(): any { return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })(); }
check(386, [early_386, attempt(use_386)]);
// a-if
const early_387 = attempt(use_387);
const v387 = [10, 20, 30];
function use_387(): any { return (() => { if (v387[0] === 10) return 1; return 2; })(); }
check(387, [early_387, attempt(use_387)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
