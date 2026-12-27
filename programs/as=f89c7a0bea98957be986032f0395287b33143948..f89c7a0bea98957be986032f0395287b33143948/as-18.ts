import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|btrue|!ReferenceError","342":"!ReferenceError|sa/b|!ReferenceError","343":"!ReferenceError|sb|!ReferenceError","344":"!ReferenceError|n5|!ReferenceError","345":"!ReferenceError|n5|!ReferenceError","346":"!ReferenceError|bfalse|!ReferenceError","347":"!ReferenceError|sfunction|!ReferenceError","348":"!ReferenceError|n5|!ReferenceError","349":"!ReferenceError|n3|!ReferenceError","350":"!ReferenceError|btrue|!ReferenceError","351":"!ReferenceError|n5|!ReferenceError","352":"!ReferenceError|n5|!ReferenceError","353":"!ReferenceError|n2|!ReferenceError","354":"!ReferenceError|n5|!ReferenceError","355":"!ReferenceError|n3|!ReferenceError","356":"!ReferenceError|n5|!ReferenceError","357":"!ReferenceError|n5|!ReferenceError","358":"!ReferenceError|sfunction|!ReferenceError","359":"!ReferenceError|bfalse|!ReferenceError","360":"!ReferenceError|n5|!ReferenceError"};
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
// n-fs
async function as_341(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v341 = fs;
      return v341.existsSync("/");
    default:
      return v341.existsSync("/");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_341(at))); check(341, got); }
// n-join
async function as_342(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v342 = path.join;
      return v342("a", "b");
    default:
      return v342("a", "b");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_342(at))); check(342, got); }
// n-path
async function as_343(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v343 = path;
      return v343.basename("/a/b");
    default:
      return v343.basename("/a/b");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_343(at))); check(343, got); }
// ce-static
async function as_344(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v344 = class { static s = 5; };
      return v344.s;
    default:
      return v344.s;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_344(at))); check(344, got); }
// ce-static-method
async function as_345(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v345 = class { static m(): number { return 5; } };
      return v345.m();
    default:
      return v345.m();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_345(at))); check(345, got); }
// ce-instanceof
async function as_346(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v346 = class { x = 5; };
      return ({} as any) instanceof v346;
    default:
      return ({} as any) instanceof v346;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_346(at))); check(346, got); }
// ce-typeof
async function as_347(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v347 = class { x = 5; };
      return typeof v347;
    default:
      return typeof v347;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_347(at))); check(347, got); }
// ce-extends
async function as_348(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v348 = class { x = 5; };
      return new (class extends v348 {})().x;
    default:
      return new (class extends v348 {})().x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_348(at))); check(348, got); }
// ce-args
async function as_349(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v349 = class { x: any; constructor(x: any) { this.x = x; } };
      return new v349(mark()).x;
    default:
      return new v349(mark()).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_349(at))); check(349, got); }
// ce-value
async function as_350(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v350 = class { x = 5; };
      return id(v350) !== null;
    default:
      return id(v350) !== null;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_350(at))); check(350, got); }
// ce-named
async function as_351(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v351 = class Foo { x = 5; };
      return new v351().x;
    default:
      return new v351().x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_351(at))); check(351, got); }
// ce-method
async function as_352(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v352 = class { m(): number { return 5; } };
      return new v352().m();
    default:
      return new v352().m();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_352(at))); check(352, got); }
// ce-spread
async function as_353(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
      return new v353(...pair).x;
    default:
      return new v353(...pair).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_353(at))); check(353, got); }
// cd-new
async function as_354(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v354 { x = 5; }
      return new v354().x;
    default:
      return new v354().x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_354(at))); check(354, got); }
// cd-new-args
async function as_355(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v355 { x: any; constructor(x: any) { this.x = x; } }
      return new v355(mark()).x;
    default:
      return new v355(mark()).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_355(at))); check(355, got); }
// cd-static
async function as_356(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v356 { static s = 5; }
      return v356.s;
    default:
      return v356.s;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_356(at))); check(356, got); }
// cd-static-method
async function as_357(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v357 { static m(): number { return 5; } }
      return v357.m();
    default:
      return v357.m();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_357(at))); check(357, got); }
// cd-typeof
async function as_358(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v358 { x = 5; }
      return typeof v358;
    default:
      return typeof v358;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_358(at))); check(358, got); }
// cd-instanceof
async function as_359(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v359 { x = 5; }
      return ({} as any) instanceof v359;
    default:
      return ({} as any) instanceof v359;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_359(at))); check(359, got); }
// cd-extends
async function as_360(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      class v360 { x = 5; }
      return new (class extends v360 {})().x;
    default:
      return new (class extends v360 {})().x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_360(at))); check(360, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
