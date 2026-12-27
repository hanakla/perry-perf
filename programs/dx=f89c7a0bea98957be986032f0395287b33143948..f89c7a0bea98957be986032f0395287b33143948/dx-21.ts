import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError","402":"!ReferenceError","403":"!ReferenceError","404":"!ReferenceError","405":"!ReferenceError","406":"!ReferenceError","407":"!ReferenceError","408":"!ReferenceError","409":"!ReferenceError","410":"!ReferenceError","411":"!ReferenceError"};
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
// c-arrow-in
function dx_401(): string {
  let r: string;
  try { r = show([1].map((x) => v401(x, 1))[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v401 = named;
  return r;
}
check(401, [dx_401()]);
// c-noargs
function dx_402(): string {
  let r: string;
  try { r = show(v402()); } catch (e) { r = "!" + (e as any)?.name; }
  const v402 = counting;
  return r;
}
check(402, [dx_402()]);
// c-void
function dx_403(): string {
  let r: string;
  try { r = show(v403(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v403 = empty;
  return r;
}
check(403, [dx_403()]);
// c-let
function dx_404(): string {
  let r: string;
  try { r = show(v404(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  let v404 = named;
  return r;
}
check(404, [dx_404()]);
// c-paramtype
function dx_405(): string {
  let r: string;
  try { r = show(v405(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v405 = typedAdd;
  return r;
}
check(405, [dx_405()]);
// c-typed-bool
function dx_406(): string {
  let r: string;
  try { r = show(v406(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v406 = typedLess;
  return r;
}
check(406, [dx_406()]);
// c-typed-str
function dx_407(): string {
  let r: string;
  try { r = show(v407("a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v407 = typedStr;
  return r;
}
check(407, [dx_407()]);
// c-gen
function dx_408(): string {
  let r: string;
  try { r = show(typeof v408()); } catch (e) { r = "!" + (e as any)?.name; }
  const v408 = genFn;
  return r;
}
check(408, [dx_408()]);
// c-async
function dx_409(): string {
  let r: string;
  try { r = show(typeof v409()); } catch (e) { r = "!" + (e as any)?.name; }
  const v409 = asyncFn;
  return r;
}
check(409, [dx_409()]);
// c-tag-member
function dx_410(): string {
  let r: string;
  try { r = show(v410.t`a${1}b`); } catch (e) { r = "!" + (e as any)?.name; }
  const v410 = { t: tagger };
  return r;
}
check(410, [dx_410()]);
// c-new-fn
function dx_411(): string {
  let r: string;
  try { r = show(typeof new (v411 as any)(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v411 = OldPoint;
  return r;
}
check(411, [dx_411()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
