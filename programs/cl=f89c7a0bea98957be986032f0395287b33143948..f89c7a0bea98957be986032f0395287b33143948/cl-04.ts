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
function cl_368(): string[] {
  const f = (): any => --(rec as any)[v368];
  const early = attempt(f);
  const v368 = "x";
  return [early, attempt(f)];
}
check(368, cl_368());
// k-num
function cl_369(): string[] {
  const f = (): any => ((rec as any)[v369] = 1);
  const early = attempt(f);
  const v369 = 7;
  return [early, attempt(f)];
}
check(369, cl_369());
// k-array
function cl_370(): string[] {
  const f = (): any => ((scratch as any)[v370] = 1);
  const early = attempt(f);
  const v370 = "zz";
  return [early, attempt(f)];
}
check(370, cl_370());
// k-stmt
function cl_371(): string[] {
  const f = (): any => (() => { (rec as any)[v371] = 1; return 1; })();
  const early = attempt(f);
  const v371 = "x";
  return [early, attempt(f)];
}
check(371, cl_371());
// k-this
function cl_372(): string[] {
  const f = (): any => (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
  const early = attempt(f);
  const v372 = "x";
  return [early, attempt(f)];
}
check(372, cl_372());
// k-class
function cl_373(): string[] {
  const f = (): any => new (class { [v373] = 4; })()["x" as never];
  const early = attempt(f);
  const v373 = "x";
  return [early, attempt(f)];
}
check(373, cl_373());
// k-method
function cl_374(): string[] {
  const f = (): any => ({ [v374]() { return 4; } } as any).x();
  const early = attempt(f);
  const v374 = "x";
  return [early, attempt(f)];
}
check(374, cl_374());
// k-reflect-set
function cl_375(): string[] {
  const f = (): any => Reflect.set(rec, v375, 1);
  const early = attempt(f);
  const v375 = "x";
  return [early, attempt(f)];
}
check(375, cl_375());
// k-value-order
function cl_376(): string[] {
  const f = (): any => ((rec as any)[v376] = mark());
  const early = attempt(f);
  const v376 = "x";
  return [early, attempt(f)];
}
check(376, cl_376());
// k-sym
function cl_377(): string[] {
  const f = (): any => ((({} as any)[v377]) = 1);
  const early = attempt(f);
  const v377 = Symbol.iterator;
  return [early, attempt(f)];
}
check(377, cl_377());
// k-tpl
function cl_378(): string[] {
  const f = (): any => ((rec as any)[v378] = 1);
  const early = attempt(f);
  const v378 = `x`;
  return [early, attempt(f)];
}
check(378, cl_378());
// a-sum
function cl_379(): string[] {
  const f = (): any => v379[0] + v379[1];
  const early = attempt(f);
  const v379 = [10, 20, 30];
  return [early, attempt(f)];
}
check(379, cl_379());
// a-float
function cl_380(): string[] {
  const f = (): any => v380[1];
  const early = attempt(f);
  const v380 = [1.5, 2.5];
  return [early, attempt(f)];
}
check(380, cl_380());
// a-strvar
function cl_381(): string[] {
  const f = (): any => v381[one[0]];
  const early = attempt(f);
  const v381 = ["a", "b"];
  return [early, attempt(f)];
}
check(381, cl_381());
// a-bool
function cl_382(): string[] {
  const f = (): any => v382[0];
  const early = attempt(f);
  const v382 = [true, false];
  return [early, attempt(f)];
}
check(382, cl_382());
// a-at
function cl_383(): string[] {
  const f = (): any => v383.at(0);
  const early = attempt(f);
  const v383 = [10, 20, 30];
  return [early, attempt(f)];
}
check(383, cl_383());
// a-indexof
function cl_384(): string[] {
  const f = (): any => v384.indexOf(20);
  const early = attempt(f);
  const v384 = [10, 20, 30];
  return [early, attempt(f)];
}
check(384, cl_384());
// a-loop3
function cl_385(): string[] {
  const f = (): any => (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
  const early = attempt(f);
  const v385 = [10, 20, 30];
  return [early, attempt(f)];
}
check(385, cl_385());
// a-mask
function cl_386(): string[] {
  const f = (): any => (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
  const early = attempt(f);
  const v386 = [10, 20, 30, 40];
  return [early, attempt(f)];
}
check(386, cl_386());
// a-if
function cl_387(): string[] {
  const f = (): any => (() => { if (v387[0] === 10) return 1; return 2; })();
  const early = attempt(f);
  const v387 = [10, 20, 30];
  return [early, attempt(f)];
}
check(387, cl_387());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
