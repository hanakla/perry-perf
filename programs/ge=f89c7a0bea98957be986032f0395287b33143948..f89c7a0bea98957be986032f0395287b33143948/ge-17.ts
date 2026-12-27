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
function* ge_321(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v321 = Object.keys;
      yield v321.call(null, { a: 1 }).length;
      return;
    default:
      yield v321.call(null, { a: 1 }).length;
  }
}
function gr_321(at: number): any { const g = ge_321(at); g.next(); return g.next().value; }
check(321, [attempt(() => gr_321(1)), attempt(() => gr_321(0)), attempt(() => gr_321(1))]);
// o-pass
function* ge_322(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v322 = Object.keys;
      yield id(v322)({ a: 1 }).length;
      return;
    default:
      yield id(v322)({ a: 1 }).length;
  }
}
function gr_322(at: number): any { const g = ge_322(at); g.next(); return g.next().value; }
check(322, [attempt(() => gr_322(1)), attempt(() => gr_322(0)), attempt(() => gr_322(1))]);
// m-min
function* ge_323(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v323 = Math.min;
      yield v323(1, 2);
      return;
    default:
      yield v323(1, 2);
  }
}
function gr_323(at: number): any { const g = ge_323(at); g.next(); return g.next().value; }
check(323, [attempt(() => gr_323(1)), attempt(() => gr_323(0)), attempt(() => gr_323(1))]);
// m-max3
function* ge_324(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v324 = Math.max;
      yield v324(1, 2, 3);
      return;
    default:
      yield v324(1, 2, 3);
  }
}
function gr_324(at: number): any { const g = ge_324(at); g.next(); return g.next().value; }
check(324, [attempt(() => gr_324(1)), attempt(() => gr_324(0)), attempt(() => gr_324(1))]);
// m-abs
function* ge_325(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v325 = Math.abs;
      yield v325(-1);
      return;
    default:
      yield v325(-1);
  }
}
function gr_325(at: number): any { const g = ge_325(at); g.next(); return g.next().value; }
check(325, [attempt(() => gr_325(1)), attempt(() => gr_325(0)), attempt(() => gr_325(1))]);
// m-pow
function* ge_326(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v326 = Math.pow;
      yield v326(2, 3);
      return;
    default:
      yield v326(2, 3);
  }
}
function gr_326(at: number): any { const g = ge_326(at); g.next(); return g.next().value; }
check(326, [attempt(() => gr_326(1)), attempt(() => gr_326(0)), attempt(() => gr_326(1))]);
// m-max-spread
function* ge_327(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v327 = Math.max;
      yield v327(...pair);
      return;
    default:
      yield v327(...pair);
  }
}
function gr_327(at: number): any { const g = ge_327(at); g.next(); return g.next().value; }
check(327, [attempt(() => gr_327(1)), attempt(() => gr_327(0)), attempt(() => gr_327(1))]);
// w-headers
function* ge_328(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v328 = globalThis.Headers;
      yield typeof new v328();
      return;
    default:
      yield typeof new v328();
  }
}
function gr_328(at: number): any { const g = ge_328(at); g.next(); return g.next().value; }
check(328, [attempt(() => gr_328(1)), attempt(() => gr_328(0)), attempt(() => gr_328(1))]);
// w-request
function* ge_329(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v329 = globalThis.Request;
      yield typeof new v329("http://a.b/");
      return;
    default:
      yield typeof new v329("http://a.b/");
  }
}
function gr_329(at: number): any { const g = ge_329(at); g.next(); return g.next().value; }
check(329, [attempt(() => gr_329(1)), attempt(() => gr_329(0)), attempt(() => gr_329(1))]);
// w-response
function* ge_330(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v330 = globalThis.Response;
      yield typeof new v330("x");
      return;
    default:
      yield typeof new v330("x");
  }
}
function gr_330(at: number): any { const g = ge_330(at); g.next(); return g.next().value; }
check(330, [attempt(() => gr_330(1)), attempt(() => gr_330(0)), attempt(() => gr_330(1))]);
// w-usp
function* ge_331(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v331 = URLSearchParams;
      yield new v331("a=1").get("a");
      return;
    default:
      yield new v331("a=1").get("a");
  }
}
function gr_331(at: number): any { const g = ge_331(at); g.next(); return g.next().value; }
check(331, [attempt(() => gr_331(1)), attempt(() => gr_331(0)), attempt(() => gr_331(1))]);
// w-url
function* ge_332(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v332 = URL;
      yield new v332("http://a.b/c").pathname;
      return;
    default:
      yield new v332("http://a.b/c").pathname;
  }
}
function gr_332(at: number): any { const g = ge_332(at); g.next(); return g.next().value; }
check(332, [attempt(() => gr_332(1)), attempt(() => gr_332(0)), attempt(() => gr_332(1))]);
// w-gusp
function* ge_333(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v333 = globalThis.URLSearchParams;
      yield new v333("a=1").get("a");
      return;
    default:
      yield new v333("a=1").get("a");
  }
}
function gr_333(at: number): any { const g = ge_333(at); g.next(); return g.next().value; }
check(333, [attempt(() => gr_333(1)), attempt(() => gr_333(0)), attempt(() => gr_333(1))]);
// w-enc
function* ge_334(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v334 = globalThis.TextEncoder;
      yield new v334().encode("ab").length;
      return;
    default:
      yield new v334().encode("ab").length;
  }
}
function gr_334(at: number): any { const g = ge_334(at); g.next(); return g.next().value; }
check(334, [attempt(() => gr_334(1)), attempt(() => gr_334(0)), attempt(() => gr_334(1))]);
// w-dec
function* ge_335(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v335 = globalThis.TextDecoder;
      yield new v335().decode(new Uint8Array([65]));
      return;
    default:
      yield new v335().decode(new Uint8Array([65]));
  }
}
function gr_335(at: number): any { const g = ge_335(at); g.next(); return g.next().value; }
check(335, [attempt(() => gr_335(1)), attempt(() => gr_335(0)), attempt(() => gr_335(1))]);
// w-blob
function* ge_336(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v336 = globalThis.Blob;
      yield new v336(["ab"]).size;
      return;
    default:
      yield new v336(["ab"]).size;
  }
}
function gr_336(at: number): any { const g = ge_336(at); g.next(); return g.next().value; }
check(336, [attempt(() => gr_336(1)), attempt(() => gr_336(0)), attempt(() => gr_336(1))]);
// w-json
function* ge_337(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v337 = Response.json;
      yield typeof v337({});
      return;
    default:
      yield typeof v337({});
  }
}
function gr_337(at: number): any { const g = ge_337(at); g.next(); return g.next().value; }
check(337, [attempt(() => gr_337(1)), attempt(() => gr_337(0)), attempt(() => gr_337(1))]);
// w-url-static
function* ge_338(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v338 = URL;
      yield v338.canParse("http://a.b");
      return;
    default:
      yield v338.canParse("http://a.b");
  }
}
function gr_338(at: number): any { const g = ge_338(at); g.next(); return g.next().value; }
check(338, [attempt(() => gr_338(1)), attempt(() => gr_338(0)), attempt(() => gr_338(1))]);
// w-event
function* ge_339(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v339 = Event;
      yield new v339("x").type;
      return;
    default:
      yield new v339("x").type;
  }
}
function gr_339(at: number): any { const g = ge_339(at); g.next(); return g.next().value; }
check(339, [attempt(() => gr_339(1)), attempt(() => gr_339(0)), attempt(() => gr_339(1))]);
// n-exists
function* ge_340(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v340 = fs.existsSync;
      yield v340("/");
      return;
    default:
      yield v340("/");
  }
}
function gr_340(at: number): any { const g = ge_340(at); g.next(); return g.next().value; }
check(340, [attempt(() => gr_340(1)), attempt(() => gr_340(0)), attempt(() => gr_340(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
