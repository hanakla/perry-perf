import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError|!ReferenceError|n1|n1","322":"!ReferenceError|!ReferenceError|n1|n1","323":"!ReferenceError|!ReferenceError|n1|n1","324":"!ReferenceError|!ReferenceError|n3|n3","325":"!ReferenceError|!ReferenceError|n1|n1","326":"!ReferenceError|!ReferenceError|n8|n8","327":"!ReferenceError|!ReferenceError|n4|n4","328":"!ReferenceError|!ReferenceError|sobject|sobject","329":"!ReferenceError|!ReferenceError|sobject|sobject","330":"!ReferenceError|!ReferenceError|sobject|sobject","331":"!ReferenceError|!ReferenceError|s1|s1","332":"!ReferenceError|!ReferenceError|s/c|s/c","333":"!ReferenceError|!ReferenceError|s1|s1","334":"!ReferenceError|!ReferenceError|n2|n2","335":"!ReferenceError|!ReferenceError|sA|sA","336":"!ReferenceError|!ReferenceError|n2|n2","337":"!ReferenceError|!ReferenceError|sobject|sobject","338":"!ReferenceError|!ReferenceError|btrue|btrue","339":"!ReferenceError|!ReferenceError|sx|sx","340":"!ReferenceError|!ReferenceError|btrue|btrue"};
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
class Mc_321 { m(): any { return v321.call(null, { a: 1 }).length; } static s(): any { return v321.call(null, { a: 1 }).length; } }
const mc_321 = new Mc_321();
const mearly_321 = [attempt(() => mc_321.m()), attempt(() => Mc_321.s())];
const v321 = Object.keys;
check(321, [...mearly_321, attempt(() => mc_321.m()), attempt(() => Mc_321.s())]);
// o-pass
class Mc_322 { m(): any { return id(v322)({ a: 1 }).length; } static s(): any { return id(v322)({ a: 1 }).length; } }
const mc_322 = new Mc_322();
const mearly_322 = [attempt(() => mc_322.m()), attempt(() => Mc_322.s())];
const v322 = Object.keys;
check(322, [...mearly_322, attempt(() => mc_322.m()), attempt(() => Mc_322.s())]);
// m-min
class Mc_323 { m(): any { return v323(1, 2); } static s(): any { return v323(1, 2); } }
const mc_323 = new Mc_323();
const mearly_323 = [attempt(() => mc_323.m()), attempt(() => Mc_323.s())];
const v323 = Math.min;
check(323, [...mearly_323, attempt(() => mc_323.m()), attempt(() => Mc_323.s())]);
// m-max3
class Mc_324 { m(): any { return v324(1, 2, 3); } static s(): any { return v324(1, 2, 3); } }
const mc_324 = new Mc_324();
const mearly_324 = [attempt(() => mc_324.m()), attempt(() => Mc_324.s())];
const v324 = Math.max;
check(324, [...mearly_324, attempt(() => mc_324.m()), attempt(() => Mc_324.s())]);
// m-abs
class Mc_325 { m(): any { return v325(-1); } static s(): any { return v325(-1); } }
const mc_325 = new Mc_325();
const mearly_325 = [attempt(() => mc_325.m()), attempt(() => Mc_325.s())];
const v325 = Math.abs;
check(325, [...mearly_325, attempt(() => mc_325.m()), attempt(() => Mc_325.s())]);
// m-pow
class Mc_326 { m(): any { return v326(2, 3); } static s(): any { return v326(2, 3); } }
const mc_326 = new Mc_326();
const mearly_326 = [attempt(() => mc_326.m()), attempt(() => Mc_326.s())];
const v326 = Math.pow;
check(326, [...mearly_326, attempt(() => mc_326.m()), attempt(() => Mc_326.s())]);
// m-max-spread
class Mc_327 { m(): any { return v327(...pair); } static s(): any { return v327(...pair); } }
const mc_327 = new Mc_327();
const mearly_327 = [attempt(() => mc_327.m()), attempt(() => Mc_327.s())];
const v327 = Math.max;
check(327, [...mearly_327, attempt(() => mc_327.m()), attempt(() => Mc_327.s())]);
// w-headers
class Mc_328 { m(): any { return typeof new v328(); } static s(): any { return typeof new v328(); } }
const mc_328 = new Mc_328();
const mearly_328 = [attempt(() => mc_328.m()), attempt(() => Mc_328.s())];
const v328 = globalThis.Headers;
check(328, [...mearly_328, attempt(() => mc_328.m()), attempt(() => Mc_328.s())]);
// w-request
class Mc_329 { m(): any { return typeof new v329("http://a.b/"); } static s(): any { return typeof new v329("http://a.b/"); } }
const mc_329 = new Mc_329();
const mearly_329 = [attempt(() => mc_329.m()), attempt(() => Mc_329.s())];
const v329 = globalThis.Request;
check(329, [...mearly_329, attempt(() => mc_329.m()), attempt(() => Mc_329.s())]);
// w-response
class Mc_330 { m(): any { return typeof new v330("x"); } static s(): any { return typeof new v330("x"); } }
const mc_330 = new Mc_330();
const mearly_330 = [attempt(() => mc_330.m()), attempt(() => Mc_330.s())];
const v330 = globalThis.Response;
check(330, [...mearly_330, attempt(() => mc_330.m()), attempt(() => Mc_330.s())]);
// w-usp
class Mc_331 { m(): any { return new v331("a=1").get("a"); } static s(): any { return new v331("a=1").get("a"); } }
const mc_331 = new Mc_331();
const mearly_331 = [attempt(() => mc_331.m()), attempt(() => Mc_331.s())];
const v331 = URLSearchParams;
check(331, [...mearly_331, attempt(() => mc_331.m()), attempt(() => Mc_331.s())]);
// w-url
class Mc_332 { m(): any { return new v332("http://a.b/c").pathname; } static s(): any { return new v332("http://a.b/c").pathname; } }
const mc_332 = new Mc_332();
const mearly_332 = [attempt(() => mc_332.m()), attempt(() => Mc_332.s())];
const v332 = URL;
check(332, [...mearly_332, attempt(() => mc_332.m()), attempt(() => Mc_332.s())]);
// w-gusp
class Mc_333 { m(): any { return new v333("a=1").get("a"); } static s(): any { return new v333("a=1").get("a"); } }
const mc_333 = new Mc_333();
const mearly_333 = [attempt(() => mc_333.m()), attempt(() => Mc_333.s())];
const v333 = globalThis.URLSearchParams;
check(333, [...mearly_333, attempt(() => mc_333.m()), attempt(() => Mc_333.s())]);
// w-enc
class Mc_334 { m(): any { return new v334().encode("ab").length; } static s(): any { return new v334().encode("ab").length; } }
const mc_334 = new Mc_334();
const mearly_334 = [attempt(() => mc_334.m()), attempt(() => Mc_334.s())];
const v334 = globalThis.TextEncoder;
check(334, [...mearly_334, attempt(() => mc_334.m()), attempt(() => Mc_334.s())]);
// w-dec
class Mc_335 { m(): any { return new v335().decode(new Uint8Array([65])); } static s(): any { return new v335().decode(new Uint8Array([65])); } }
const mc_335 = new Mc_335();
const mearly_335 = [attempt(() => mc_335.m()), attempt(() => Mc_335.s())];
const v335 = globalThis.TextDecoder;
check(335, [...mearly_335, attempt(() => mc_335.m()), attempt(() => Mc_335.s())]);
// w-blob
class Mc_336 { m(): any { return new v336(["ab"]).size; } static s(): any { return new v336(["ab"]).size; } }
const mc_336 = new Mc_336();
const mearly_336 = [attempt(() => mc_336.m()), attempt(() => Mc_336.s())];
const v336 = globalThis.Blob;
check(336, [...mearly_336, attempt(() => mc_336.m()), attempt(() => Mc_336.s())]);
// w-json
class Mc_337 { m(): any { return typeof v337({}); } static s(): any { return typeof v337({}); } }
const mc_337 = new Mc_337();
const mearly_337 = [attempt(() => mc_337.m()), attempt(() => Mc_337.s())];
const v337 = Response.json;
check(337, [...mearly_337, attempt(() => mc_337.m()), attempt(() => Mc_337.s())]);
// w-url-static
class Mc_338 { m(): any { return v338.canParse("http://a.b"); } static s(): any { return v338.canParse("http://a.b"); } }
const mc_338 = new Mc_338();
const mearly_338 = [attempt(() => mc_338.m()), attempt(() => Mc_338.s())];
const v338 = URL;
check(338, [...mearly_338, attempt(() => mc_338.m()), attempt(() => Mc_338.s())]);
// w-event
class Mc_339 { m(): any { return new v339("x").type; } static s(): any { return new v339("x").type; } }
const mc_339 = new Mc_339();
const mearly_339 = [attempt(() => mc_339.m()), attempt(() => Mc_339.s())];
const v339 = Event;
check(339, [...mearly_339, attempt(() => mc_339.m()), attempt(() => Mc_339.s())]);
// n-exists
class Mc_340 { m(): any { return v340("/"); } static s(): any { return v340("/"); } }
const mc_340 = new Mc_340();
const mearly_340 = [attempt(() => mc_340.m()), attempt(() => Mc_340.s())];
const v340 = fs.existsSync;
check(340, [...mearly_340, attempt(() => mc_340.m()), attempt(() => Mc_340.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
