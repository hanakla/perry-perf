import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"361":"!ReferenceError","362":"!ReferenceError","363":"!ReferenceError","364":"!ReferenceError","365":"!ReferenceError","366":"!ReferenceError","367":"!ReferenceError","368":"!ReferenceError","369":"!ReferenceError","370":"!ReferenceError","371":"!ReferenceError","372":"!ReferenceError","373":"!ReferenceError","374":"!ReferenceError","375":"!ReferenceError","376":"!ReferenceError","377":"!ReferenceError","378":"!ReferenceError","379":"!ReferenceError","380":"!ReferenceError"};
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
function dx_361(): string {
  let r: string;
  try { r = show(id(v361) !== null); } catch (e) { r = "!" + (e as any)?.name; }
  class v361 { x = 5; }
  return r;
}
check(361, [dx_361()]);
// cd-proto
function dx_362(): string {
  let r: string;
  try { r = show(typeof v362.prototype.m); } catch (e) { r = "!" + (e as any)?.name; }
  class v362 { m(): number { return 5; } }
  return r;
}
check(362, [dx_362()]);
// cd-unused
function dx_363(): string {
  let r: string;
  try { r = show((v363, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  class v363 { x = 5; }
  return r;
}
check(363, [dx_363()]);
// cd-static-set
function dx_364(): string {
  let r: string;
  try { r = show((v364.s = 6)); } catch (e) { r = "!" + (e as any)?.name; }
  class v364 { static s = 5; }
  return r;
}
check(364, [dx_364()]);
// cd-spread
function dx_365(): string {
  let r: string;
  try { r = show(new v365(...pair).x); } catch (e) { r = "!" + (e as any)?.name; }
  class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
  return r;
}
check(365, [dx_365()]);
// cd-eq
function dx_366(): string {
  let r: string;
  try { r = show((v366 as any) === table); } catch (e) { r = "!" + (e as any)?.name; }
  class v366 { x = 5; }
  return r;
}
check(366, [dx_366()]);
// k-or
function dx_367(): string {
  let r: string;
  try { r = show(((rec as any)[v367] ||= 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v367 = "x";
  return r;
}
check(367, [dx_367()]);
// k-dec
function dx_368(): string {
  let r: string;
  try { r = show(--(rec as any)[v368]); } catch (e) { r = "!" + (e as any)?.name; }
  const v368 = "x";
  return r;
}
check(368, [dx_368()]);
// k-num
function dx_369(): string {
  let r: string;
  try { r = show(((rec as any)[v369] = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v369 = 7;
  return r;
}
check(369, [dx_369()]);
// k-array
function dx_370(): string {
  let r: string;
  try { r = show(((scratch as any)[v370] = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v370 = "zz";
  return r;
}
check(370, [dx_370()]);
// k-stmt
function dx_371(): string {
  let r: string;
  try { r = show((() => { (rec as any)[v371] = 1; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v371 = "x";
  return r;
}
check(371, [dx_371()]);
// k-this
function dx_372(): string {
  let r: string;
  try { r = show((function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 })); } catch (e) { r = "!" + (e as any)?.name; }
  const v372 = "x";
  return r;
}
check(372, [dx_372()]);
// k-class
function dx_373(): string {
  let r: string;
  try { r = show(new (class { [v373] = 4; })()["x" as never]); } catch (e) { r = "!" + (e as any)?.name; }
  const v373 = "x";
  return r;
}
check(373, [dx_373()]);
// k-method
function dx_374(): string {
  let r: string;
  try { r = show(({ [v374]() { return 4; } } as any).x()); } catch (e) { r = "!" + (e as any)?.name; }
  const v374 = "x";
  return r;
}
check(374, [dx_374()]);
// k-reflect-set
function dx_375(): string {
  let r: string;
  try { r = show(Reflect.set(rec, v375, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v375 = "x";
  return r;
}
check(375, [dx_375()]);
// k-value-order
function dx_376(): string {
  let r: string;
  try { r = show(((rec as any)[v376] = mark())); } catch (e) { r = "!" + (e as any)?.name; }
  const v376 = "x";
  return r;
}
check(376, [dx_376()]);
// k-sym
function dx_377(): string {
  let r: string;
  try { r = show(((({} as any)[v377]) = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v377 = Symbol.iterator;
  return r;
}
check(377, [dx_377()]);
// k-tpl
function dx_378(): string {
  let r: string;
  try { r = show(((rec as any)[v378] = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v378 = `x`;
  return r;
}
check(378, [dx_378()]);
// a-sum
function dx_379(): string {
  let r: string;
  try { r = show(v379[0] + v379[1]); } catch (e) { r = "!" + (e as any)?.name; }
  const v379 = [10, 20, 30];
  return r;
}
check(379, [dx_379()]);
// a-float
function dx_380(): string {
  let r: string;
  try { r = show(v380[1]); } catch (e) { r = "!" + (e as any)?.name; }
  const v380 = [1.5, 2.5];
  return r;
}
check(380, [dx_380()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
