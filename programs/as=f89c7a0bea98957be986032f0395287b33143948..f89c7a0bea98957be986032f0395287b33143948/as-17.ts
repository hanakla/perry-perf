import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError|n1|!ReferenceError","322":"!ReferenceError|n1|!ReferenceError","323":"!ReferenceError|n1|!ReferenceError","324":"!ReferenceError|n3|!ReferenceError","325":"!ReferenceError|n1|!ReferenceError","326":"!ReferenceError|n8|!ReferenceError","327":"!ReferenceError|n4|!ReferenceError","328":"!ReferenceError|sobject|!ReferenceError","329":"!ReferenceError|sobject|!ReferenceError","330":"!ReferenceError|sobject|!ReferenceError","331":"!ReferenceError|s1|!ReferenceError","332":"!ReferenceError|s/c|!ReferenceError","333":"!ReferenceError|s1|!ReferenceError","334":"!ReferenceError|n2|!ReferenceError","335":"!ReferenceError|sA|!ReferenceError","336":"!ReferenceError|n2|!ReferenceError","337":"!ReferenceError|sobject|!ReferenceError","338":"!ReferenceError|btrue|!ReferenceError","339":"!ReferenceError|sx|!ReferenceError","340":"!ReferenceError|btrue|!ReferenceError"};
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
async function as_321(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v321 = Object.keys;
      return v321.call(null, { a: 1 }).length;
    default:
      return v321.call(null, { a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_321(at))); check(321, got); }
// o-pass
async function as_322(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v322 = Object.keys;
      return id(v322)({ a: 1 }).length;
    default:
      return id(v322)({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_322(at))); check(322, got); }
// m-min
async function as_323(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v323 = Math.min;
      return v323(1, 2);
    default:
      return v323(1, 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_323(at))); check(323, got); }
// m-max3
async function as_324(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v324 = Math.max;
      return v324(1, 2, 3);
    default:
      return v324(1, 2, 3);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_324(at))); check(324, got); }
// m-abs
async function as_325(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v325 = Math.abs;
      return v325(-1);
    default:
      return v325(-1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_325(at))); check(325, got); }
// m-pow
async function as_326(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v326 = Math.pow;
      return v326(2, 3);
    default:
      return v326(2, 3);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_326(at))); check(326, got); }
// m-max-spread
async function as_327(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v327 = Math.max;
      return v327(...pair);
    default:
      return v327(...pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_327(at))); check(327, got); }
// w-headers
async function as_328(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v328 = globalThis.Headers;
      return typeof new v328();
    default:
      return typeof new v328();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_328(at))); check(328, got); }
// w-request
async function as_329(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v329 = globalThis.Request;
      return typeof new v329("http://a.b/");
    default:
      return typeof new v329("http://a.b/");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_329(at))); check(329, got); }
// w-response
async function as_330(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v330 = globalThis.Response;
      return typeof new v330("x");
    default:
      return typeof new v330("x");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_330(at))); check(330, got); }
// w-usp
async function as_331(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v331 = URLSearchParams;
      return new v331("a=1").get("a");
    default:
      return new v331("a=1").get("a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_331(at))); check(331, got); }
// w-url
async function as_332(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v332 = URL;
      return new v332("http://a.b/c").pathname;
    default:
      return new v332("http://a.b/c").pathname;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_332(at))); check(332, got); }
// w-gusp
async function as_333(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v333 = globalThis.URLSearchParams;
      return new v333("a=1").get("a");
    default:
      return new v333("a=1").get("a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_333(at))); check(333, got); }
// w-enc
async function as_334(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v334 = globalThis.TextEncoder;
      return new v334().encode("ab").length;
    default:
      return new v334().encode("ab").length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_334(at))); check(334, got); }
// w-dec
async function as_335(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v335 = globalThis.TextDecoder;
      return new v335().decode(new Uint8Array([65]));
    default:
      return new v335().decode(new Uint8Array([65]));
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_335(at))); check(335, got); }
// w-blob
async function as_336(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v336 = globalThis.Blob;
      return new v336(["ab"]).size;
    default:
      return new v336(["ab"]).size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_336(at))); check(336, got); }
// w-json
async function as_337(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v337 = Response.json;
      return typeof v337({});
    default:
      return typeof v337({});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_337(at))); check(337, got); }
// w-url-static
async function as_338(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v338 = URL;
      return v338.canParse("http://a.b");
    default:
      return v338.canParse("http://a.b");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_338(at))); check(338, got); }
// w-event
async function as_339(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v339 = Event;
      return new v339("x").type;
    default:
      return new v339("x").type;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_339(at))); check(339, got); }
// n-exists
async function as_340(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v340 = fs.existsSync;
      return v340("/");
    default:
      return v340("/");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_340(at))); check(340, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
