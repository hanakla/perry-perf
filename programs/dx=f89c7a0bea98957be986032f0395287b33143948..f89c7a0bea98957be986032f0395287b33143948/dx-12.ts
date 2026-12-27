import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError","222":"!ReferenceError","223":"!ReferenceError","224":"!ReferenceError","225":"!ReferenceError","226":"!ReferenceError","227":"!ReferenceError","228":"!ReferenceError","229":"!ReferenceError","230":"!ReferenceError","231":"!ReferenceError","232":"!ReferenceError","233":"!ReferenceError","234":"!ReferenceError","235":"!ReferenceError","236":"!ReferenceError","237":"!ReferenceError","238":"!ReferenceError","239":"!ReferenceError","240":"!ReferenceError"};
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
// b-max
function dx_221(): string {
  let r: string;
  try { r = show(v221(1, 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v221 = Math.max;
  return r;
}
check(221, [dx_221()]);
// b-floor
function dx_222(): string {
  let r: string;
  try { r = show(v222(1.5)); } catch (e) { r = "!" + (e as any)?.name; }
  const v222 = Math.floor;
  return r;
}
check(222, [dx_222()]);
// b-parseint
function dx_223(): string {
  let r: string;
  try { r = show(v223("12")); } catch (e) { r = "!" + (e as any)?.name; }
  const v223 = parseInt;
  return r;
}
check(223, [dx_223()]);
// b-number
function dx_224(): string {
  let r: string;
  try { r = show(v224("12")); } catch (e) { r = "!" + (e as any)?.name; }
  const v224 = Number;
  return r;
}
check(224, [dx_224()]);
// b-string
function dx_225(): string {
  let r: string;
  try { r = show(v225(12)); } catch (e) { r = "!" + (e as any)?.name; }
  const v225 = String;
  return r;
}
check(225, [dx_225()]);
// b-stringify
function dx_226(): string {
  let r: string;
  try { r = show(v226([1])); } catch (e) { r = "!" + (e as any)?.name; }
  const v226 = JSON.stringify;
  return r;
}
check(226, [dx_226()]);
// b-global
function dx_227(): string {
  let r: string;
  try { r = show(typeof v227.Math); } catch (e) { r = "!" + (e as any)?.name; }
  const v227 = globalThis;
  return r;
}
check(227, [dx_227()]);
// b-global-max
function dx_228(): string {
  let r: string;
  try { r = show((v228 as any).Math.max(1, 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v228 = globalThis;
  return r;
}
check(228, [dx_228()]);
// b-math
function dx_229(): string {
  let r: string;
  try { r = show(v229.max(1, 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v229 = Math;
  return r;
}
check(229, [dx_229()]);
// b-math-pi
function dx_230(): string {
  let r: string;
  try { r = show(v230.PI > 3); } catch (e) { r = "!" + (e as any)?.name; }
  const v230 = Math;
  return r;
}
check(230, [dx_230()]);
// b-json
function dx_231(): string {
  let r: string;
  try { r = show(v231.stringify([1])); } catch (e) { r = "!" + (e as any)?.name; }
  const v231 = JSON;
  return r;
}
check(231, [dx_231()]);
// b-object
function dx_232(): string {
  let r: string;
  try { r = show(v232.keys({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v232 = Object;
  return r;
}
check(232, [dx_232()]);
// b-array
function dx_233(): string {
  let r: string;
  try { r = show(v233.isArray([])); } catch (e) { r = "!" + (e as any)?.name; }
  const v233 = Array;
  return r;
}
check(233, [dx_233()]);
// b-newmap
function dx_234(): string {
  let r: string;
  try { r = show(new v234().size); } catch (e) { r = "!" + (e as any)?.name; }
  const v234 = Map;
  return r;
}
check(234, [dx_234()]);
// b-newarr
function dx_235(): string {
  let r: string;
  try { r = show(new v235(3).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v235 = Array;
  return r;
}
check(235, [dx_235()]);
// b-newerr
function dx_236(): string {
  let r: string;
  try { r = show(new v236("m").message); } catch (e) { r = "!" + (e as any)?.name; }
  const v236 = Error;
  return r;
}
check(236, [dx_236()]);
// b-newu8
function dx_237(): string {
  let r: string;
  try { r = show(new v237(3).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v237 = Uint8Array;
  return r;
}
check(237, [dx_237()]);
// b-newurl
function dx_238(): string {
  let r: string;
  try { r = show(new v238("http://a.b/c").pathname); } catch (e) { r = "!" + (e as any)?.name; }
  const v238 = globalThis.URL;
  return r;
}
check(238, [dx_238()]);
// b-newdate
function dx_239(): string {
  let r: string;
  try { r = show(new v239(5).getTime()); } catch (e) { r = "!" + (e as any)?.name; }
  const v239 = Date;
  return r;
}
check(239, [dx_239()]);
// b-slice
function dx_240(): string {
  let r: string;
  try { r = show(v240.call(pair).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v240 = Array.prototype.slice;
  return r;
}
check(240, [dx_240()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
