import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError|n1","322":"!ReferenceError|n1","323":"!ReferenceError|n1","324":"!ReferenceError|n3","325":"!ReferenceError|n1","326":"!ReferenceError|n8","327":"!ReferenceError|n4","328":"!ReferenceError|sobject","329":"!ReferenceError|sobject","330":"!ReferenceError|sobject","331":"!ReferenceError|s1","332":"!ReferenceError|s/c","333":"!ReferenceError|s1","334":"!ReferenceError|n2","335":"!ReferenceError|sA","336":"!ReferenceError|n2","337":"!ReferenceError|sobject","338":"!ReferenceError|btrue","339":"!ReferenceError|sx","340":"!ReferenceError|btrue"};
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
function cm_321(): string[] {
  class Early { m(): any { return v321.call(null, { a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v321 = Object.keys;
  return [early, attempt(() => e.m())];
}
check(321, cm_321());
// o-pass
function cm_322(): string[] {
  class Early { m(): any { return id(v322)({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v322 = Object.keys;
  return [early, attempt(() => e.m())];
}
check(322, cm_322());
// m-min
function cm_323(): string[] {
  class Early { m(): any { return v323(1, 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v323 = Math.min;
  return [early, attempt(() => e.m())];
}
check(323, cm_323());
// m-max3
function cm_324(): string[] {
  class Early { m(): any { return v324(1, 2, 3); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v324 = Math.max;
  return [early, attempt(() => e.m())];
}
check(324, cm_324());
// m-abs
function cm_325(): string[] {
  class Early { m(): any { return v325(-1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v325 = Math.abs;
  return [early, attempt(() => e.m())];
}
check(325, cm_325());
// m-pow
function cm_326(): string[] {
  class Early { m(): any { return v326(2, 3); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v326 = Math.pow;
  return [early, attempt(() => e.m())];
}
check(326, cm_326());
// m-max-spread
function cm_327(): string[] {
  class Early { m(): any { return v327(...pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v327 = Math.max;
  return [early, attempt(() => e.m())];
}
check(327, cm_327());
// w-headers
function cm_328(): string[] {
  class Early { m(): any { return typeof new v328(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v328 = globalThis.Headers;
  return [early, attempt(() => e.m())];
}
check(328, cm_328());
// w-request
function cm_329(): string[] {
  class Early { m(): any { return typeof new v329("http://a.b/"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v329 = globalThis.Request;
  return [early, attempt(() => e.m())];
}
check(329, cm_329());
// w-response
function cm_330(): string[] {
  class Early { m(): any { return typeof new v330("x"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v330 = globalThis.Response;
  return [early, attempt(() => e.m())];
}
check(330, cm_330());
// w-usp
function cm_331(): string[] {
  class Early { m(): any { return new v331("a=1").get("a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v331 = URLSearchParams;
  return [early, attempt(() => e.m())];
}
check(331, cm_331());
// w-url
function cm_332(): string[] {
  class Early { m(): any { return new v332("http://a.b/c").pathname; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v332 = URL;
  return [early, attempt(() => e.m())];
}
check(332, cm_332());
// w-gusp
function cm_333(): string[] {
  class Early { m(): any { return new v333("a=1").get("a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v333 = globalThis.URLSearchParams;
  return [early, attempt(() => e.m())];
}
check(333, cm_333());
// w-enc
function cm_334(): string[] {
  class Early { m(): any { return new v334().encode("ab").length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v334 = globalThis.TextEncoder;
  return [early, attempt(() => e.m())];
}
check(334, cm_334());
// w-dec
function cm_335(): string[] {
  class Early { m(): any { return new v335().decode(new Uint8Array([65])); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v335 = globalThis.TextDecoder;
  return [early, attempt(() => e.m())];
}
check(335, cm_335());
// w-blob
function cm_336(): string[] {
  class Early { m(): any { return new v336(["ab"]).size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v336 = globalThis.Blob;
  return [early, attempt(() => e.m())];
}
check(336, cm_336());
// w-json
function cm_337(): string[] {
  class Early { m(): any { return typeof v337({}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v337 = Response.json;
  return [early, attempt(() => e.m())];
}
check(337, cm_337());
// w-url-static
function cm_338(): string[] {
  class Early { m(): any { return v338.canParse("http://a.b"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v338 = URL;
  return [early, attempt(() => e.m())];
}
check(338, cm_338());
// w-event
function cm_339(): string[] {
  class Early { m(): any { return new v339("x").type; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v339 = Event;
  return [early, attempt(() => e.m())];
}
check(339, cm_339());
// n-exists
function cm_340(): string[] {
  class Early { m(): any { return v340("/"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v340 = fs.existsSync;
  return [early, attempt(() => e.m())];
}
check(340, cm_340());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
