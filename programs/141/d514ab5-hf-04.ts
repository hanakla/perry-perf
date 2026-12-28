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
function hf_368(): string[] {
  const early = attempt(use);
  const v368 = "x";
  function use(): any { return --(rec as any)[v368]; }
  return [early, attempt(use)];
}
check(368, hf_368());
// k-num
function hf_369(): string[] {
  const early = attempt(use);
  const v369 = 7;
  function use(): any { return ((rec as any)[v369] = 1); }
  return [early, attempt(use)];
}
check(369, hf_369());
// k-array
function hf_370(): string[] {
  const early = attempt(use);
  const v370 = "zz";
  function use(): any { return ((scratch as any)[v370] = 1); }
  return [early, attempt(use)];
}
check(370, hf_370());
// k-stmt
function hf_371(): string[] {
  const early = attempt(use);
  const v371 = "x";
  function use(): any { return (() => { (rec as any)[v371] = 1; return 1; })(); }
  return [early, attempt(use)];
}
check(371, hf_371());
// k-this
function hf_372(): string[] {
  const early = attempt(use);
  const v372 = "x";
  function use(): any { return (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 }); }
  return [early, attempt(use)];
}
check(372, hf_372());
// k-class
function hf_373(): string[] {
  const early = attempt(use);
  const v373 = "x";
  function use(): any { return new (class { [v373] = 4; })()["x" as never]; }
  return [early, attempt(use)];
}
check(373, hf_373());
// k-method
function hf_374(): string[] {
  const early = attempt(use);
  const v374 = "x";
  function use(): any { return ({ [v374]() { return 4; } } as any).x(); }
  return [early, attempt(use)];
}
check(374, hf_374());
// k-reflect-set
function hf_375(): string[] {
  const early = attempt(use);
  const v375 = "x";
  function use(): any { return Reflect.set(rec, v375, 1); }
  return [early, attempt(use)];
}
check(375, hf_375());
// k-value-order
function hf_376(): string[] {
  const early = attempt(use);
  const v376 = "x";
  function use(): any { return ((rec as any)[v376] = mark()); }
  return [early, attempt(use)];
}
check(376, hf_376());
// k-sym
function hf_377(): string[] {
  const early = attempt(use);
  const v377 = Symbol.iterator;
  function use(): any { return ((({} as any)[v377]) = 1); }
  return [early, attempt(use)];
}
check(377, hf_377());
// k-tpl
function hf_378(): string[] {
  const early = attempt(use);
  const v378 = `x`;
  function use(): any { return ((rec as any)[v378] = 1); }
  return [early, attempt(use)];
}
check(378, hf_378());
// a-sum
function hf_379(): string[] {
  const early = attempt(use);
  const v379 = [10, 20, 30];
  function use(): any { return v379[0] + v379[1]; }
  return [early, attempt(use)];
}
check(379, hf_379());
// a-float
function hf_380(): string[] {
  const early = attempt(use);
  const v380 = [1.5, 2.5];
  function use(): any { return v380[1]; }
  return [early, attempt(use)];
}
check(380, hf_380());
// a-strvar
function hf_381(): string[] {
  const early = attempt(use);
  const v381 = ["a", "b"];
  function use(): any { return v381[one[0]]; }
  return [early, attempt(use)];
}
check(381, hf_381());
// a-bool
function hf_382(): string[] {
  const early = attempt(use);
  const v382 = [true, false];
  function use(): any { return v382[0]; }
  return [early, attempt(use)];
}
check(382, hf_382());
// a-at
function hf_383(): string[] {
  const early = attempt(use);
  const v383 = [10, 20, 30];
  function use(): any { return v383.at(0); }
  return [early, attempt(use)];
}
check(383, hf_383());
// a-indexof
function hf_384(): string[] {
  const early = attempt(use);
  const v384 = [10, 20, 30];
  function use(): any { return v384.indexOf(20); }
  return [early, attempt(use)];
}
check(384, hf_384());
// a-loop3
function hf_385(): string[] {
  const early = attempt(use);
  const v385 = [10, 20, 30];
  function use(): any { return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })(); }
  return [early, attempt(use)];
}
check(385, hf_385());
// a-mask
function hf_386(): string[] {
  const early = attempt(use);
  const v386 = [10, 20, 30, 40];
  function use(): any { return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })(); }
  return [early, attempt(use)];
}
check(386, hf_386());
// a-if
function hf_387(): string[] {
  const early = attempt(use);
  const v387 = [10, 20, 30];
  function use(): any { return (() => { if (v387[0] === 10) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(387, hf_387());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
