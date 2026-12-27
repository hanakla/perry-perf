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
function cl_328(): string[] {
  const f = (): any => typeof new v328();
  const early = attempt(f);
  const v328 = globalThis.Headers;
  return [early, attempt(f)];
}
check(328, cl_328());
// w-request
function cl_329(): string[] {
  const f = (): any => typeof new v329("http://a.b/");
  const early = attempt(f);
  const v329 = globalThis.Request;
  return [early, attempt(f)];
}
check(329, cl_329());
// w-response
function cl_330(): string[] {
  const f = (): any => typeof new v330("x");
  const early = attempt(f);
  const v330 = globalThis.Response;
  return [early, attempt(f)];
}
check(330, cl_330());
// w-usp
function cl_331(): string[] {
  const f = (): any => new v331("a=1").get("a");
  const early = attempt(f);
  const v331 = URLSearchParams;
  return [early, attempt(f)];
}
check(331, cl_331());
// w-url
function cl_332(): string[] {
  const f = (): any => new v332("http://a.b/c").pathname;
  const early = attempt(f);
  const v332 = URL;
  return [early, attempt(f)];
}
check(332, cl_332());
// w-gusp
function cl_333(): string[] {
  const f = (): any => new v333("a=1").get("a");
  const early = attempt(f);
  const v333 = globalThis.URLSearchParams;
  return [early, attempt(f)];
}
check(333, cl_333());
// w-enc
function cl_334(): string[] {
  const f = (): any => new v334().encode("ab").length;
  const early = attempt(f);
  const v334 = globalThis.TextEncoder;
  return [early, attempt(f)];
}
check(334, cl_334());
// w-dec
function cl_335(): string[] {
  const f = (): any => new v335().decode(new Uint8Array([65]));
  const early = attempt(f);
  const v335 = globalThis.TextDecoder;
  return [early, attempt(f)];
}
check(335, cl_335());
// w-blob
function cl_336(): string[] {
  const f = (): any => new v336(["ab"]).size;
  const early = attempt(f);
  const v336 = globalThis.Blob;
  return [early, attempt(f)];
}
check(336, cl_336());
// w-json
function cl_337(): string[] {
  const f = (): any => typeof v337({});
  const early = attempt(f);
  const v337 = Response.json;
  return [early, attempt(f)];
}
check(337, cl_337());
// w-url-static
function cl_338(): string[] {
  const f = (): any => v338.canParse("http://a.b");
  const early = attempt(f);
  const v338 = URL;
  return [early, attempt(f)];
}
check(338, cl_338());
// w-event
function cl_339(): string[] {
  const f = (): any => new v339("x").type;
  const early = attempt(f);
  const v339 = Event;
  return [early, attempt(f)];
}
check(339, cl_339());
// n-exists
function cl_340(): string[] {
  const f = (): any => v340("/");
  const early = attempt(f);
  const v340 = fs.existsSync;
  return [early, attempt(f)];
}
check(340, cl_340());
// n-fs
function cl_341(): string[] {
  const f = (): any => v341.existsSync("/");
  const early = attempt(f);
  const v341 = fs;
  return [early, attempt(f)];
}
check(341, cl_341());
// n-join
function cl_342(): string[] {
  const f = (): any => v342("a", "b");
  const early = attempt(f);
  const v342 = path.join;
  return [early, attempt(f)];
}
check(342, cl_342());
// n-path
function cl_343(): string[] {
  const f = (): any => v343.basename("/a/b");
  const early = attempt(f);
  const v343 = path;
  return [early, attempt(f)];
}
check(343, cl_343());
// ce-static
function cl_344(): string[] {
  const f = (): any => v344.s;
  const early = attempt(f);
  const v344 = class { static s = 5; };
  return [early, attempt(f)];
}
check(344, cl_344());
// ce-static-method
function cl_345(): string[] {
  const f = (): any => v345.m();
  const early = attempt(f);
  const v345 = class { static m(): number { return 5; } };
  return [early, attempt(f)];
}
check(345, cl_345());
// ce-instanceof
function cl_346(): string[] {
  const f = (): any => ({} as any) instanceof v346;
  const early = attempt(f);
  const v346 = class { x = 5; };
  return [early, attempt(f)];
}
check(346, cl_346());
// ce-typeof
function cl_347(): string[] {
  const f = (): any => typeof v347;
  const early = attempt(f);
  const v347 = class { x = 5; };
  return [early, attempt(f)];
}
check(347, cl_347());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
