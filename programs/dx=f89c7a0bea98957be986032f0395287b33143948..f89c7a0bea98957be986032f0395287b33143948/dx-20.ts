import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError","382":"!ReferenceError","383":"!ReferenceError","384":"!ReferenceError","385":"!ReferenceError","386":"!ReferenceError","387":"!ReferenceError","388":"!ReferenceError","389":"!ReferenceError","390":"!ReferenceError","391":"!ReferenceError","392":"!ReferenceError","393":"!ReferenceError","394":"!ReferenceError","395":"!ReferenceError","396":"!ReferenceError","397":"!ReferenceError","398":"!ReferenceError","399":"!ReferenceError","400":"!ReferenceError"};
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
// a-strvar
function dx_381(): string {
  let r: string;
  try { r = show(v381[one[0]]); } catch (e) { r = "!" + (e as any)?.name; }
  const v381 = ["a", "b"];
  return r;
}
check(381, [dx_381()]);
// a-bool
function dx_382(): string {
  let r: string;
  try { r = show(v382[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v382 = [true, false];
  return r;
}
check(382, [dx_382()]);
// a-at
function dx_383(): string {
  let r: string;
  try { r = show(v383.at(0)); } catch (e) { r = "!" + (e as any)?.name; }
  const v383 = [10, 20, 30];
  return r;
}
check(383, [dx_383()]);
// a-indexof
function dx_384(): string {
  let r: string;
  try { r = show(v384.indexOf(20)); } catch (e) { r = "!" + (e as any)?.name; }
  const v384 = [10, 20, 30];
  return r;
}
check(384, [dx_384()]);
// a-loop3
function dx_385(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v385 = [10, 20, 30];
  return r;
}
check(385, [dx_385()]);
// a-mask
function dx_386(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v386 = [10, 20, 30, 40];
  return r;
}
check(386, [dx_386()]);
// a-if
function dx_387(): string {
  let r: string;
  try { r = show((() => { if (v387[0] === 10) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v387 = [10, 20, 30];
  return r;
}
check(387, [dx_387()]);
// a-stmt
function dx_388(): string {
  let r: string;
  try { r = show((() => { const q = v388[0]; return q; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v388 = [10, 20, 30];
  return r;
}
check(388, [dx_388()]);
// a-oob
function dx_389(): string {
  let r: string;
  try { r = show(v389[5]); } catch (e) { r = "!" + (e as any)?.name; }
  const v389 = [10, 20, 30];
  return r;
}
check(389, [dx_389()]);
// a-one
function dx_390(): string {
  let r: string;
  try { r = show(v390[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v390 = [10];
  return r;
}
check(390, [dx_390()]);
// a-neg
function dx_391(): string {
  let r: string;
  try { r = show(v391[1]! * 2); } catch (e) { r = "!" + (e as any)?.name; }
  const v391 = [10, -20];
  return r;
}
check(391, [dx_391()]);
// a-in-call
function dx_392(): string {
  let r: string;
  try { r = show(id(v392[0])); } catch (e) { r = "!" + (e as any)?.name; }
  const v392 = [10, 20];
  return r;
}
check(392, [dx_392()]);
// a-map-var
function dx_393(): string {
  let r: string;
  try { r = show(pair.map((_, i) => v393[i]).join()); } catch (e) { r = "!" + (e as any)?.name; }
  const v393 = [10, 20, 30];
  return r;
}
check(393, [dx_393()]);
// a-frozen
function dx_394(): string {
  let r: string;
  try { r = show(v394[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v394 = Object.freeze([10, 20]);
  return r;
}
check(394, [dx_394()]);
// a-asconst
function dx_395(): string {
  let r: string;
  try { r = show(v395[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v395 = [10, 20] as const;
  return r;
}
check(395, [dx_395()]);
// a-destruct-param
function dx_396(): string {
  let r: string;
  try { r = show((([p]: number[]) => p)(v396)); } catch (e) { r = "!" + (e as any)?.name; }
  const v396 = [10, 20];
  return r;
}
check(396, [dx_396()]);
// c-stmt
function dx_397(): string {
  let r: string;
  try { r = show((() => { v397(3, 4); return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v397 = named;
  return r;
}
check(397, [dx_397()]);
// c-nested
function dx_398(): string {
  let r: string;
  try { r = show(v398(v398(1, 2), 3)); } catch (e) { r = "!" + (e as any)?.name; }
  const v398 = named;
  return r;
}
check(398, [dx_398()]);
// c-if
function dx_399(): string {
  let r: string;
  try { r = show((() => { if (v399(1, 2)) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v399 = named;
  return r;
}
check(399, [dx_399()]);
// c-arg
function dx_400(): string {
  let r: string;
  try { r = show(id(v400(3, 4))); } catch (e) { r = "!" + (e as any)?.name; }
  const v400 = named;
  return r;
}
check(400, [dx_400()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
