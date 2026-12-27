import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError","322":"!ReferenceError","323":"!ReferenceError","324":"!ReferenceError","325":"!ReferenceError","326":"!ReferenceError","327":"!ReferenceError","328":"!ReferenceError","329":"!ReferenceError","330":"!ReferenceError","331":"!ReferenceError","332":"!ReferenceError","333":"!ReferenceError","334":"!ReferenceError","335":"!ReferenceError","336":"!ReferenceError","337":"!ReferenceError","338":"!ReferenceError","339":"!ReferenceError","340":"!ReferenceError"};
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
// o-call
function dx_321(): string {
  let r: string;
  try { r = show(v321.call(null, { a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v321 = Object.keys;
  return r;
}
check(321, [dx_321()]);
// o-pass
function dx_322(): string {
  let r: string;
  try { r = show(id(v322)({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v322 = Object.keys;
  return r;
}
check(322, [dx_322()]);
// m-min
function dx_323(): string {
  let r: string;
  try { r = show(v323(1, 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v323 = Math.min;
  return r;
}
check(323, [dx_323()]);
// m-max3
function dx_324(): string {
  let r: string;
  try { r = show(v324(1, 2, 3)); } catch (e) { r = "!" + (e as any)?.name; }
  const v324 = Math.max;
  return r;
}
check(324, [dx_324()]);
// m-abs
function dx_325(): string {
  let r: string;
  try { r = show(v325(-1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v325 = Math.abs;
  return r;
}
check(325, [dx_325()]);
// m-pow
function dx_326(): string {
  let r: string;
  try { r = show(v326(2, 3)); } catch (e) { r = "!" + (e as any)?.name; }
  const v326 = Math.pow;
  return r;
}
check(326, [dx_326()]);
// m-max-spread
function dx_327(): string {
  let r: string;
  try { r = show(v327(...pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v327 = Math.max;
  return r;
}
check(327, [dx_327()]);
// w-headers
function dx_328(): string {
  let r: string;
  try { r = show(typeof new v328()); } catch (e) { r = "!" + (e as any)?.name; }
  const v328 = globalThis.Headers;
  return r;
}
check(328, [dx_328()]);
// w-request
function dx_329(): string {
  let r: string;
  try { r = show(typeof new v329("http://a.b/")); } catch (e) { r = "!" + (e as any)?.name; }
  const v329 = globalThis.Request;
  return r;
}
check(329, [dx_329()]);
// w-response
function dx_330(): string {
  let r: string;
  try { r = show(typeof new v330("x")); } catch (e) { r = "!" + (e as any)?.name; }
  const v330 = globalThis.Response;
  return r;
}
check(330, [dx_330()]);
// w-usp
function dx_331(): string {
  let r: string;
  try { r = show(new v331("a=1").get("a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v331 = URLSearchParams;
  return r;
}
check(331, [dx_331()]);
// w-url
function dx_332(): string {
  let r: string;
  try { r = show(new v332("http://a.b/c").pathname); } catch (e) { r = "!" + (e as any)?.name; }
  const v332 = URL;
  return r;
}
check(332, [dx_332()]);
// w-gusp
function dx_333(): string {
  let r: string;
  try { r = show(new v333("a=1").get("a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v333 = globalThis.URLSearchParams;
  return r;
}
check(333, [dx_333()]);
// w-enc
function dx_334(): string {
  let r: string;
  try { r = show(new v334().encode("ab").length); } catch (e) { r = "!" + (e as any)?.name; }
  const v334 = globalThis.TextEncoder;
  return r;
}
check(334, [dx_334()]);
// w-dec
function dx_335(): string {
  let r: string;
  try { r = show(new v335().decode(new Uint8Array([65]))); } catch (e) { r = "!" + (e as any)?.name; }
  const v335 = globalThis.TextDecoder;
  return r;
}
check(335, [dx_335()]);
// w-blob
function dx_336(): string {
  let r: string;
  try { r = show(new v336(["ab"]).size); } catch (e) { r = "!" + (e as any)?.name; }
  const v336 = globalThis.Blob;
  return r;
}
check(336, [dx_336()]);
// w-json
function dx_337(): string {
  let r: string;
  try { r = show(typeof v337({})); } catch (e) { r = "!" + (e as any)?.name; }
  const v337 = Response.json;
  return r;
}
check(337, [dx_337()]);
// w-url-static
function dx_338(): string {
  let r: string;
  try { r = show(v338.canParse("http://a.b")); } catch (e) { r = "!" + (e as any)?.name; }
  const v338 = URL;
  return r;
}
check(338, [dx_338()]);
// w-event
function dx_339(): string {
  let r: string;
  try { r = show(new v339("x").type); } catch (e) { r = "!" + (e as any)?.name; }
  const v339 = Event;
  return r;
}
check(339, [dx_339()]);
// n-exists
function dx_340(): string {
  let r: string;
  try { r = show(v340("/")); } catch (e) { r = "!" + (e as any)?.name; }
  const v340 = fs.existsSync;
  return r;
}
check(340, [dx_340()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
