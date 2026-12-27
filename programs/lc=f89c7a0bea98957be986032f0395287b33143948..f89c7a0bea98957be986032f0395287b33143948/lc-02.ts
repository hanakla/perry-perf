import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"328":"!ReferenceError|sobject|!ReferenceError|sobject","329":"!ReferenceError|sobject|!ReferenceError|sobject","330":"!ReferenceError|sobject|!ReferenceError|sobject","331":"!ReferenceError|s1|!ReferenceError|s1","332":"!ReferenceError|s/c|!ReferenceError|s/c","333":"!ReferenceError|s1|!ReferenceError|s1","334":"!ReferenceError|n2|!ReferenceError|n2","335":"!ReferenceError|sA|!ReferenceError|sA","336":"!ReferenceError|n2|!ReferenceError|n2","337":"!ReferenceError|sobject|!ReferenceError|sobject","338":"!ReferenceError|btrue|!ReferenceError|btrue","339":"!ReferenceError|sx|!ReferenceError|sx","340":"!ReferenceError|btrue|!ReferenceError|btrue","341":"!ReferenceError|btrue|!ReferenceError|btrue","342":"!ReferenceError|sa/b|!ReferenceError|sa/b","343":"!ReferenceError|sb|!ReferenceError|sb","344":"!ReferenceError|n5|!ReferenceError|n5","345":"!ReferenceError|n5|!ReferenceError|n5","346":"!ReferenceError|bfalse|!ReferenceError|bfalse","347":"!ReferenceError|sfunction|!ReferenceError|sfunction"};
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
function lc_328(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof new v328();
    got.push(attempt(f));
    const v328 = globalThis.Headers;
    got.push(attempt(f));
  }
  return got;
}
check(328, lc_328());
// w-request
function lc_329(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof new v329("http://a.b/");
    got.push(attempt(f));
    const v329 = globalThis.Request;
    got.push(attempt(f));
  }
  return got;
}
check(329, lc_329());
// w-response
function lc_330(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof new v330("x");
    got.push(attempt(f));
    const v330 = globalThis.Response;
    got.push(attempt(f));
  }
  return got;
}
check(330, lc_330());
// w-usp
function lc_331(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v331("a=1").get("a");
    got.push(attempt(f));
    const v331 = URLSearchParams;
    got.push(attempt(f));
  }
  return got;
}
check(331, lc_331());
// w-url
function lc_332(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v332("http://a.b/c").pathname;
    got.push(attempt(f));
    const v332 = URL;
    got.push(attempt(f));
  }
  return got;
}
check(332, lc_332());
// w-gusp
function lc_333(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v333("a=1").get("a");
    got.push(attempt(f));
    const v333 = globalThis.URLSearchParams;
    got.push(attempt(f));
  }
  return got;
}
check(333, lc_333());
// w-enc
function lc_334(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v334().encode("ab").length;
    got.push(attempt(f));
    const v334 = globalThis.TextEncoder;
    got.push(attempt(f));
  }
  return got;
}
check(334, lc_334());
// w-dec
function lc_335(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v335().decode(new Uint8Array([65]));
    got.push(attempt(f));
    const v335 = globalThis.TextDecoder;
    got.push(attempt(f));
  }
  return got;
}
check(335, lc_335());
// w-blob
function lc_336(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v336(["ab"]).size;
    got.push(attempt(f));
    const v336 = globalThis.Blob;
    got.push(attempt(f));
  }
  return got;
}
check(336, lc_336());
// w-json
function lc_337(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v337({});
    got.push(attempt(f));
    const v337 = Response.json;
    got.push(attempt(f));
  }
  return got;
}
check(337, lc_337());
// w-url-static
function lc_338(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v338.canParse("http://a.b");
    got.push(attempt(f));
    const v338 = URL;
    got.push(attempt(f));
  }
  return got;
}
check(338, lc_338());
// w-event
function lc_339(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v339("x").type;
    got.push(attempt(f));
    const v339 = Event;
    got.push(attempt(f));
  }
  return got;
}
check(339, lc_339());
// n-exists
function lc_340(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v340("/");
    got.push(attempt(f));
    const v340 = fs.existsSync;
    got.push(attempt(f));
  }
  return got;
}
check(340, lc_340());
// n-fs
function lc_341(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v341.existsSync("/");
    got.push(attempt(f));
    const v341 = fs;
    got.push(attempt(f));
  }
  return got;
}
check(341, lc_341());
// n-join
function lc_342(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v342("a", "b");
    got.push(attempt(f));
    const v342 = path.join;
    got.push(attempt(f));
  }
  return got;
}
check(342, lc_342());
// n-path
function lc_343(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v343.basename("/a/b");
    got.push(attempt(f));
    const v343 = path;
    got.push(attempt(f));
  }
  return got;
}
check(343, lc_343());
// ce-static
function lc_344(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v344.s;
    got.push(attempt(f));
    const v344 = class { static s = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(344, lc_344());
// ce-static-method
function lc_345(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v345.m();
    got.push(attempt(f));
    const v345 = class { static m(): number { return 5; } };
    got.push(attempt(f));
  }
  return got;
}
check(345, lc_345());
// ce-instanceof
function lc_346(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({} as any) instanceof v346;
    got.push(attempt(f));
    const v346 = class { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(346, lc_346());
// ce-typeof
function lc_347(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v347;
    got.push(attempt(f));
    const v347 = class { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(347, lc_347());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
