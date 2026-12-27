import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"328":"!ReferenceError|sobject|!ReferenceError","329":"!ReferenceError|sobject|!ReferenceError","330":"!ReferenceError|sobject|!ReferenceError","331":"!ReferenceError|s1|!ReferenceError","332":"!ReferenceError|s/c|!ReferenceError","333":"!ReferenceError|s1|!ReferenceError","334":"!ReferenceError|n2|!ReferenceError","335":"!ReferenceError|sA|!ReferenceError","336":"!ReferenceError|n2|!ReferenceError","337":"!ReferenceError|sobject|!ReferenceError","338":"!ReferenceError|btrue|!ReferenceError","339":"!ReferenceError|sx|!ReferenceError","340":"!ReferenceError|btrue|!ReferenceError","341":"!ReferenceError|btrue|!ReferenceError","342":"!ReferenceError|sa/b|!ReferenceError","343":"!ReferenceError|sb|!ReferenceError","344":"!ReferenceError|n5|!ReferenceError","345":"!ReferenceError|n5|!ReferenceError","346":"!ReferenceError|bfalse|!ReferenceError","347":"!ReferenceError|sfunction|!ReferenceError"};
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
function sw_328(at: number): any {
  switch (at) {
    case 0:
      const v328 = globalThis.Headers;
      return typeof new v328();
    default:
      return typeof new v328();
  }
}
check(328, [attempt(() => sw_328(1)), attempt(() => sw_328(0)), attempt(() => sw_328(1))]);
// w-request
function sw_329(at: number): any {
  switch (at) {
    case 0:
      const v329 = globalThis.Request;
      return typeof new v329("http://a.b/");
    default:
      return typeof new v329("http://a.b/");
  }
}
check(329, [attempt(() => sw_329(1)), attempt(() => sw_329(0)), attempt(() => sw_329(1))]);
// w-response
function sw_330(at: number): any {
  switch (at) {
    case 0:
      const v330 = globalThis.Response;
      return typeof new v330("x");
    default:
      return typeof new v330("x");
  }
}
check(330, [attempt(() => sw_330(1)), attempt(() => sw_330(0)), attempt(() => sw_330(1))]);
// w-usp
function sw_331(at: number): any {
  switch (at) {
    case 0:
      const v331 = URLSearchParams;
      return new v331("a=1").get("a");
    default:
      return new v331("a=1").get("a");
  }
}
check(331, [attempt(() => sw_331(1)), attempt(() => sw_331(0)), attempt(() => sw_331(1))]);
// w-url
function sw_332(at: number): any {
  switch (at) {
    case 0:
      const v332 = URL;
      return new v332("http://a.b/c").pathname;
    default:
      return new v332("http://a.b/c").pathname;
  }
}
check(332, [attempt(() => sw_332(1)), attempt(() => sw_332(0)), attempt(() => sw_332(1))]);
// w-gusp
function sw_333(at: number): any {
  switch (at) {
    case 0:
      const v333 = globalThis.URLSearchParams;
      return new v333("a=1").get("a");
    default:
      return new v333("a=1").get("a");
  }
}
check(333, [attempt(() => sw_333(1)), attempt(() => sw_333(0)), attempt(() => sw_333(1))]);
// w-enc
function sw_334(at: number): any {
  switch (at) {
    case 0:
      const v334 = globalThis.TextEncoder;
      return new v334().encode("ab").length;
    default:
      return new v334().encode("ab").length;
  }
}
check(334, [attempt(() => sw_334(1)), attempt(() => sw_334(0)), attempt(() => sw_334(1))]);
// w-dec
function sw_335(at: number): any {
  switch (at) {
    case 0:
      const v335 = globalThis.TextDecoder;
      return new v335().decode(new Uint8Array([65]));
    default:
      return new v335().decode(new Uint8Array([65]));
  }
}
check(335, [attempt(() => sw_335(1)), attempt(() => sw_335(0)), attempt(() => sw_335(1))]);
// w-blob
function sw_336(at: number): any {
  switch (at) {
    case 0:
      const v336 = globalThis.Blob;
      return new v336(["ab"]).size;
    default:
      return new v336(["ab"]).size;
  }
}
check(336, [attempt(() => sw_336(1)), attempt(() => sw_336(0)), attempt(() => sw_336(1))]);
// w-json
function sw_337(at: number): any {
  switch (at) {
    case 0:
      const v337 = Response.json;
      return typeof v337({});
    default:
      return typeof v337({});
  }
}
check(337, [attempt(() => sw_337(1)), attempt(() => sw_337(0)), attempt(() => sw_337(1))]);
// w-url-static
function sw_338(at: number): any {
  switch (at) {
    case 0:
      const v338 = URL;
      return v338.canParse("http://a.b");
    default:
      return v338.canParse("http://a.b");
  }
}
check(338, [attempt(() => sw_338(1)), attempt(() => sw_338(0)), attempt(() => sw_338(1))]);
// w-event
function sw_339(at: number): any {
  switch (at) {
    case 0:
      const v339 = Event;
      return new v339("x").type;
    default:
      return new v339("x").type;
  }
}
check(339, [attempt(() => sw_339(1)), attempt(() => sw_339(0)), attempt(() => sw_339(1))]);
// n-exists
function sw_340(at: number): any {
  switch (at) {
    case 0:
      const v340 = fs.existsSync;
      return v340("/");
    default:
      return v340("/");
  }
}
check(340, [attempt(() => sw_340(1)), attempt(() => sw_340(0)), attempt(() => sw_340(1))]);
// n-fs
function sw_341(at: number): any {
  switch (at) {
    case 0:
      const v341 = fs;
      return v341.existsSync("/");
    default:
      return v341.existsSync("/");
  }
}
check(341, [attempt(() => sw_341(1)), attempt(() => sw_341(0)), attempt(() => sw_341(1))]);
// n-join
function sw_342(at: number): any {
  switch (at) {
    case 0:
      const v342 = path.join;
      return v342("a", "b");
    default:
      return v342("a", "b");
  }
}
check(342, [attempt(() => sw_342(1)), attempt(() => sw_342(0)), attempt(() => sw_342(1))]);
// n-path
function sw_343(at: number): any {
  switch (at) {
    case 0:
      const v343 = path;
      return v343.basename("/a/b");
    default:
      return v343.basename("/a/b");
  }
}
check(343, [attempt(() => sw_343(1)), attempt(() => sw_343(0)), attempt(() => sw_343(1))]);
// ce-static
function sw_344(at: number): any {
  switch (at) {
    case 0:
      const v344 = class { static s = 5; };
      return v344.s;
    default:
      return v344.s;
  }
}
check(344, [attempt(() => sw_344(1)), attempt(() => sw_344(0)), attempt(() => sw_344(1))]);
// ce-static-method
function sw_345(at: number): any {
  switch (at) {
    case 0:
      const v345 = class { static m(): number { return 5; } };
      return v345.m();
    default:
      return v345.m();
  }
}
check(345, [attempt(() => sw_345(1)), attempt(() => sw_345(0)), attempt(() => sw_345(1))]);
// ce-instanceof
function sw_346(at: number): any {
  switch (at) {
    case 0:
      const v346 = class { x = 5; };
      return ({} as any) instanceof v346;
    default:
      return ({} as any) instanceof v346;
  }
}
check(346, [attempt(() => sw_346(1)), attempt(() => sw_346(0)), attempt(() => sw_346(1))]);
// ce-typeof
function sw_347(at: number): any {
  switch (at) {
    case 0:
      const v347 = class { x = 5; };
      return typeof v347;
    default:
      return typeof v347;
  }
}
check(347, [attempt(() => sw_347(1)), attempt(() => sw_347(0)), attempt(() => sw_347(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
