import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"328":"!ReferenceError|sobject","329":"!ReferenceError|sobject","330":"!ReferenceError|sobject","331":"!ReferenceError|s1","332":"!ReferenceError|s/c","333":"!ReferenceError|s1","334":"!ReferenceError|n2","335":"!ReferenceError|sA","336":"!ReferenceError|n2","337":"!ReferenceError|sobject","338":"!ReferenceError|btrue","339":"!ReferenceError|sx","340":"!ReferenceError|btrue","341":"!ReferenceError|btrue","342":"!ReferenceError|sa/b","343":"!ReferenceError|sb","344":"!ReferenceError|n5","345":"!ReferenceError|n5","346":"!ReferenceError|bfalse","347":"!ReferenceError|sfunction"};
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
// w-headers
const early_328 = attempt(use_328);
const v328 = globalThis.Headers;
function use_328(): any { return typeof new v328(); }
check(328, [early_328, attempt(use_328)]);
// w-request
const early_329 = attempt(use_329);
const v329 = globalThis.Request;
function use_329(): any { return typeof new v329("http://a.b/"); }
check(329, [early_329, attempt(use_329)]);
// w-response
const early_330 = attempt(use_330);
const v330 = globalThis.Response;
function use_330(): any { return typeof new v330("x"); }
check(330, [early_330, attempt(use_330)]);
// w-usp
const early_331 = attempt(use_331);
const v331 = URLSearchParams;
function use_331(): any { return new v331("a=1").get("a"); }
check(331, [early_331, attempt(use_331)]);
// w-url
const early_332 = attempt(use_332);
const v332 = URL;
function use_332(): any { return new v332("http://a.b/c").pathname; }
check(332, [early_332, attempt(use_332)]);
// w-gusp
const early_333 = attempt(use_333);
const v333 = globalThis.URLSearchParams;
function use_333(): any { return new v333("a=1").get("a"); }
check(333, [early_333, attempt(use_333)]);
// w-enc
const early_334 = attempt(use_334);
const v334 = globalThis.TextEncoder;
function use_334(): any { return new v334().encode("ab").length; }
check(334, [early_334, attempt(use_334)]);
// w-dec
const early_335 = attempt(use_335);
const v335 = globalThis.TextDecoder;
function use_335(): any { return new v335().decode(new Uint8Array([65])); }
check(335, [early_335, attempt(use_335)]);
// w-blob
const early_336 = attempt(use_336);
const v336 = globalThis.Blob;
function use_336(): any { return new v336(["ab"]).size; }
check(336, [early_336, attempt(use_336)]);
// w-json
const early_337 = attempt(use_337);
const v337 = Response.json;
function use_337(): any { return typeof v337({}); }
check(337, [early_337, attempt(use_337)]);
// w-url-static
const early_338 = attempt(use_338);
const v338 = URL;
function use_338(): any { return v338.canParse("http://a.b"); }
check(338, [early_338, attempt(use_338)]);
// w-event
const early_339 = attempt(use_339);
const v339 = Event;
function use_339(): any { return new v339("x").type; }
check(339, [early_339, attempt(use_339)]);
// n-exists
const early_340 = attempt(use_340);
const v340 = fs.existsSync;
function use_340(): any { return v340("/"); }
check(340, [early_340, attempt(use_340)]);
// n-fs
const early_341 = attempt(use_341);
const v341 = fs;
function use_341(): any { return v341.existsSync("/"); }
check(341, [early_341, attempt(use_341)]);
// n-join
const early_342 = attempt(use_342);
const v342 = path.join;
function use_342(): any { return v342("a", "b"); }
check(342, [early_342, attempt(use_342)]);
// n-path
const early_343 = attempt(use_343);
const v343 = path;
function use_343(): any { return v343.basename("/a/b"); }
check(343, [early_343, attempt(use_343)]);
// ce-static
const early_344 = attempt(use_344);
const v344 = class { static s = 5; };
function use_344(): any { return v344.s; }
check(344, [early_344, attempt(use_344)]);
// ce-static-method
const early_345 = attempt(use_345);
const v345 = class { static m(): number { return 5; } };
function use_345(): any { return v345.m(); }
check(345, [early_345, attempt(use_345)]);
// ce-instanceof
const early_346 = attempt(use_346);
const v346 = class { x = 5; };
function use_346(): any { return ({} as any) instanceof v346; }
check(346, [early_346, attempt(use_346)]);
// ce-typeof
const early_347 = attempt(use_347);
const v347 = class { x = 5; };
function use_347(): any { return typeof v347; }
check(347, [early_347, attempt(use_347)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
