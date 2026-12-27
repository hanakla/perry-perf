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
function hf_328(): string[] {
  const early = attempt(use);
  const v328 = globalThis.Headers;
  function use(): any { return typeof new v328(); }
  return [early, attempt(use)];
}
check(328, hf_328());
// w-request
function hf_329(): string[] {
  const early = attempt(use);
  const v329 = globalThis.Request;
  function use(): any { return typeof new v329("http://a.b/"); }
  return [early, attempt(use)];
}
check(329, hf_329());
// w-response
function hf_330(): string[] {
  const early = attempt(use);
  const v330 = globalThis.Response;
  function use(): any { return typeof new v330("x"); }
  return [early, attempt(use)];
}
check(330, hf_330());
// w-usp
function hf_331(): string[] {
  const early = attempt(use);
  const v331 = URLSearchParams;
  function use(): any { return new v331("a=1").get("a"); }
  return [early, attempt(use)];
}
check(331, hf_331());
// w-url
function hf_332(): string[] {
  const early = attempt(use);
  const v332 = URL;
  function use(): any { return new v332("http://a.b/c").pathname; }
  return [early, attempt(use)];
}
check(332, hf_332());
// w-gusp
function hf_333(): string[] {
  const early = attempt(use);
  const v333 = globalThis.URLSearchParams;
  function use(): any { return new v333("a=1").get("a"); }
  return [early, attempt(use)];
}
check(333, hf_333());
// w-enc
function hf_334(): string[] {
  const early = attempt(use);
  const v334 = globalThis.TextEncoder;
  function use(): any { return new v334().encode("ab").length; }
  return [early, attempt(use)];
}
check(334, hf_334());
// w-dec
function hf_335(): string[] {
  const early = attempt(use);
  const v335 = globalThis.TextDecoder;
  function use(): any { return new v335().decode(new Uint8Array([65])); }
  return [early, attempt(use)];
}
check(335, hf_335());
// w-blob
function hf_336(): string[] {
  const early = attempt(use);
  const v336 = globalThis.Blob;
  function use(): any { return new v336(["ab"]).size; }
  return [early, attempt(use)];
}
check(336, hf_336());
// w-json
function hf_337(): string[] {
  const early = attempt(use);
  const v337 = Response.json;
  function use(): any { return typeof v337({}); }
  return [early, attempt(use)];
}
check(337, hf_337());
// w-url-static
function hf_338(): string[] {
  const early = attempt(use);
  const v338 = URL;
  function use(): any { return v338.canParse("http://a.b"); }
  return [early, attempt(use)];
}
check(338, hf_338());
// w-event
function hf_339(): string[] {
  const early = attempt(use);
  const v339 = Event;
  function use(): any { return new v339("x").type; }
  return [early, attempt(use)];
}
check(339, hf_339());
// n-exists
function hf_340(): string[] {
  const early = attempt(use);
  const v340 = fs.existsSync;
  function use(): any { return v340("/"); }
  return [early, attempt(use)];
}
check(340, hf_340());
// n-fs
function hf_341(): string[] {
  const early = attempt(use);
  const v341 = fs;
  function use(): any { return v341.existsSync("/"); }
  return [early, attempt(use)];
}
check(341, hf_341());
// n-join
function hf_342(): string[] {
  const early = attempt(use);
  const v342 = path.join;
  function use(): any { return v342("a", "b"); }
  return [early, attempt(use)];
}
check(342, hf_342());
// n-path
function hf_343(): string[] {
  const early = attempt(use);
  const v343 = path;
  function use(): any { return v343.basename("/a/b"); }
  return [early, attempt(use)];
}
check(343, hf_343());
// ce-static
function hf_344(): string[] {
  const early = attempt(use);
  const v344 = class { static s = 5; };
  function use(): any { return v344.s; }
  return [early, attempt(use)];
}
check(344, hf_344());
// ce-static-method
function hf_345(): string[] {
  const early = attempt(use);
  const v345 = class { static m(): number { return 5; } };
  function use(): any { return v345.m(); }
  return [early, attempt(use)];
}
check(345, hf_345());
// ce-instanceof
function hf_346(): string[] {
  const early = attempt(use);
  const v346 = class { x = 5; };
  function use(): any { return ({} as any) instanceof v346; }
  return [early, attempt(use)];
}
check(346, hf_346());
// ce-typeof
function hf_347(): string[] {
  const early = attempt(use);
  const v347 = class { x = 5; };
  function use(): any { return typeof v347; }
  return [early, attempt(use)];
}
check(347, hf_347());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
