import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"321":"!ReferenceError|n1","322":"!ReferenceError|n1","323":"!ReferenceError|n1","324":"!ReferenceError|n1","325":"!ReferenceError|n1","326":"!ReferenceError|n1","327":"!ReferenceError|n1","328":"!ReferenceError|n1","329":"!ReferenceError|n1","330":"!ReferenceError|n1","331":"!ReferenceError|n1","332":"!ReferenceError|n1","333":"!ReferenceError|n1","334":"!ReferenceError|n1","335":"!ReferenceError|n1","336":"!ReferenceError|n1","337":"!ReferenceError|n1","338":"!ReferenceError|n1","339":"!ReferenceError|n1","340":"!ReferenceError|n1"};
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
function pd_321(q: any = (v321.call(null, { a: 1 }).length), v321: any = Object.keys): any { return q; }
check(321, [attempt(() => (pd_321 as any)()), attempt(() => (pd_321 as any)(1))]);
// o-pass
function pd_322(q: any = (id(v322)({ a: 1 }).length), v322: any = Object.keys): any { return q; }
check(322, [attempt(() => (pd_322 as any)()), attempt(() => (pd_322 as any)(1))]);
// m-min
function pd_323(q: any = (v323(1, 2)), v323: any = Math.min): any { return q; }
check(323, [attempt(() => (pd_323 as any)()), attempt(() => (pd_323 as any)(1))]);
// m-max3
function pd_324(q: any = (v324(1, 2, 3)), v324: any = Math.max): any { return q; }
check(324, [attempt(() => (pd_324 as any)()), attempt(() => (pd_324 as any)(1))]);
// m-abs
function pd_325(q: any = (v325(-1)), v325: any = Math.abs): any { return q; }
check(325, [attempt(() => (pd_325 as any)()), attempt(() => (pd_325 as any)(1))]);
// m-pow
function pd_326(q: any = (v326(2, 3)), v326: any = Math.pow): any { return q; }
check(326, [attempt(() => (pd_326 as any)()), attempt(() => (pd_326 as any)(1))]);
// m-max-spread
function pd_327(q: any = (v327(...pair)), v327: any = Math.max): any { return q; }
check(327, [attempt(() => (pd_327 as any)()), attempt(() => (pd_327 as any)(1))]);
// w-headers
function pd_328(q: any = (typeof new v328()), v328: any = globalThis.Headers): any { return q; }
check(328, [attempt(() => (pd_328 as any)()), attempt(() => (pd_328 as any)(1))]);
// w-request
function pd_329(q: any = (typeof new v329("http://a.b/")), v329: any = globalThis.Request): any { return q; }
check(329, [attempt(() => (pd_329 as any)()), attempt(() => (pd_329 as any)(1))]);
// w-response
function pd_330(q: any = (typeof new v330("x")), v330: any = globalThis.Response): any { return q; }
check(330, [attempt(() => (pd_330 as any)()), attempt(() => (pd_330 as any)(1))]);
// w-usp
function pd_331(q: any = (new v331("a=1").get("a")), v331: any = URLSearchParams): any { return q; }
check(331, [attempt(() => (pd_331 as any)()), attempt(() => (pd_331 as any)(1))]);
// w-url
function pd_332(q: any = (new v332("http://a.b/c").pathname), v332: any = URL): any { return q; }
check(332, [attempt(() => (pd_332 as any)()), attempt(() => (pd_332 as any)(1))]);
// w-gusp
function pd_333(q: any = (new v333("a=1").get("a")), v333: any = globalThis.URLSearchParams): any { return q; }
check(333, [attempt(() => (pd_333 as any)()), attempt(() => (pd_333 as any)(1))]);
// w-enc
function pd_334(q: any = (new v334().encode("ab").length), v334: any = globalThis.TextEncoder): any { return q; }
check(334, [attempt(() => (pd_334 as any)()), attempt(() => (pd_334 as any)(1))]);
// w-dec
function pd_335(q: any = (new v335().decode(new Uint8Array([65]))), v335: any = globalThis.TextDecoder): any { return q; }
check(335, [attempt(() => (pd_335 as any)()), attempt(() => (pd_335 as any)(1))]);
// w-blob
function pd_336(q: any = (new v336(["ab"]).size), v336: any = globalThis.Blob): any { return q; }
check(336, [attempt(() => (pd_336 as any)()), attempt(() => (pd_336 as any)(1))]);
// w-json
function pd_337(q: any = (typeof v337({})), v337: any = Response.json): any { return q; }
check(337, [attempt(() => (pd_337 as any)()), attempt(() => (pd_337 as any)(1))]);
// w-url-static
function pd_338(q: any = (v338.canParse("http://a.b")), v338: any = URL): any { return q; }
check(338, [attempt(() => (pd_338 as any)()), attempt(() => (pd_338 as any)(1))]);
// w-event
function pd_339(q: any = (new v339("x").type), v339: any = Event): any { return q; }
check(339, [attempt(() => (pd_339 as any)()), attempt(() => (pd_339 as any)(1))]);
// n-exists
function pd_340(q: any = (v340("/")), v340: any = fs.existsSync): any { return q; }
check(340, [attempt(() => (pd_340 as any)()), attempt(() => (pd_340 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
