import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError","242":"!ReferenceError","243":"!ReferenceError","244":"!ReferenceError","245":"!ReferenceError","246":"!ReferenceError","247":"!ReferenceError","248":"!ReferenceError","249":"!ReferenceError","250":"!ReferenceError","251":"!ReferenceError","252":"!ReferenceError","253":"!ReferenceError","254":"!ReferenceError","255":"!ReferenceError","256":"!ReferenceError","257":"!ReferenceError","258":"!ReferenceError","259":"!ReferenceError","260":"!ReferenceError"};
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
// b-hop
function dx_241(): string {
  let r: string;
  try { r = show(v241.call({ a: 1 }, "a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v241 = Object.prototype.hasOwnProperty;
  return r;
}
check(241, [dx_241()]);
// b-tostr
function dx_242(): string {
  let r: string;
  try { r = show(v242.call(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v242 = Object.prototype.toString;
  return r;
}
check(242, [dx_242()]);
// b-fromcc
function dx_243(): string {
  let r: string;
  try { r = show(v243(65)); } catch (e) { r = "!" + (e as any)?.name; }
  const v243 = String.fromCharCode;
  return r;
}
check(243, [dx_243()]);
// b-log
function dx_244(): string {
  let r: string;
  try { r = show(typeof v244.log); } catch (e) { r = "!" + (e as any)?.name; }
  const v244 = console;
  return r;
}
check(244, [dx_244()]);
// b-promise
function dx_245(): string {
  let r: string;
  try { r = show(typeof v245.resolve(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v245 = Promise;
  return r;
}
check(245, [dx_245()]);
// b-symbol
function dx_246(): string {
  let r: string;
  try { r = show(typeof v246("a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v246 = Symbol;
  return r;
}
check(246, [dx_246()]);
// p-proto-method
function dx_247(): string {
  let r: string;
  try { r = show(typeof v247.get); } catch (e) { r = "!" + (e as any)?.name; }
  const v247 = Point.prototype;
  return r;
}
check(247, [dx_247()]);
// p-proto-call
function dx_248(): string {
  let r: string;
  try { r = show(v248.call(point)); } catch (e) { r = "!" + (e as any)?.name; }
  const v248 = Point.prototype.get;
  return r;
}
check(248, [dx_248()]);
// p-arr-proto
function dx_249(): string {
  let r: string;
  try { r = show(typeof v249.map); } catch (e) { r = "!" + (e as any)?.name; }
  const v249 = Array.prototype;
  return r;
}
check(249, [dx_249()]);
// pass-id
function dx_250(): string {
  let r: string;
  try { r = show(id(v250)); } catch (e) { r = "!" + (e as any)?.name; }
  const v250 = 3;
  return r;
}
check(250, [dx_250()]);
// pass-ignored
function dx_251(): string {
  let r: string;
  try { r = show(ignore(v251)); } catch (e) { r = "!" + (e as any)?.name; }
  const v251 = 3;
  return r;
}
check(251, [dx_251()]);
// pass-ignored-obj
function dx_252(): string {
  let r: string;
  try { r = show(ignore(v252)); } catch (e) { r = "!" + (e as any)?.name; }
  const v252 = { x: 1 };
  return r;
}
check(252, [dx_252()]);
// pass-ignored-fn
function dx_253(): string {
  let r: string;
  try { r = show(ignore(v253)); } catch (e) { r = "!" + (e as any)?.name; }
  const v253 = named;
  return r;
}
check(253, [dx_253()]);
// pass-ignored-2
function dx_254(): string {
  let r: string;
  try { r = show(second(v254, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v254 = 3;
  return r;
}
check(254, [dx_254()]);
// pass-const-arrow
function dx_255(): string {
  let r: string;
  try { r = show(ignoreArrow(v255)); } catch (e) { r = "!" + (e as any)?.name; }
  const v255 = 3;
  return r;
}
check(255, [dx_255()]);
// pass-method
function dx_256(): string {
  let r: string;
  try { r = show(point.ignore(v256)); } catch (e) { r = "!" + (e as any)?.name; }
  const v256 = 3;
  return r;
}
check(256, [dx_256()]);
// pass-empty
function dx_257(): string {
  let r: string;
  try { r = show((empty(v257), 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v257 = 3;
  return r;
}
check(257, [dx_257()]);
// pass-default
function dx_258(): string {
  let r: string;
  try { r = show(defaulted(1, v258)); } catch (e) { r = "!" + (e as any)?.name; }
  const v258 = 3;
  return r;
}
check(258, [dx_258()]);
// pass-ctor
function dx_259(): string {
  let r: string;
  try { r = show(new Point(v259).five()); } catch (e) { r = "!" + (e as any)?.name; }
  const v259 = 3;
  return r;
}
check(259, [dx_259()]);
// void
function dx_260(): string {
  let r: string;
  try { r = show(void v260); } catch (e) { r = "!" + (e as any)?.name; }
  const v260 = 3;
  return r;
}
check(260, [dx_260()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
