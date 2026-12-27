import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError","242":"!ReferenceError|s[object Number]|!ReferenceError","243":"!ReferenceError|sA|!ReferenceError","244":"!ReferenceError|sfunction|!ReferenceError","245":"!ReferenceError|sobject|!ReferenceError","246":"!ReferenceError|ssymbol|!ReferenceError","247":"!ReferenceError|sfunction|!ReferenceError","248":"!ReferenceError|n2|!ReferenceError","249":"!ReferenceError|sfunction|!ReferenceError","250":"!ReferenceError|n3|!ReferenceError","251":"!ReferenceError|n1|!ReferenceError","252":"!ReferenceError|n1|!ReferenceError","253":"!ReferenceError|n1|!ReferenceError","254":"!ReferenceError|n1|!ReferenceError","255":"!ReferenceError|n1|!ReferenceError","256":"!ReferenceError|n1|!ReferenceError","257":"!ReferenceError|n1|!ReferenceError","258":"!ReferenceError|n11|!ReferenceError","259":"!ReferenceError|n5|!ReferenceError","260":"!ReferenceError|uundefined|!ReferenceError"};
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
// b-hop
async function as_241(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v241 = Object.prototype.hasOwnProperty;
      return v241.call({ a: 1 }, "a");
    default:
      return v241.call({ a: 1 }, "a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_241(at))); check(241, got); }
// b-tostr
async function as_242(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v242 = Object.prototype.toString;
      return v242.call(1);
    default:
      return v242.call(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_242(at))); check(242, got); }
// b-fromcc
async function as_243(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v243 = String.fromCharCode;
      return v243(65);
    default:
      return v243(65);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_243(at))); check(243, got); }
// b-log
async function as_244(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v244 = console;
      return typeof v244.log;
    default:
      return typeof v244.log;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_244(at))); check(244, got); }
// b-promise
async function as_245(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v245 = Promise;
      return typeof v245.resolve(1);
    default:
      return typeof v245.resolve(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_245(at))); check(245, got); }
// b-symbol
async function as_246(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v246 = Symbol;
      return typeof v246("a");
    default:
      return typeof v246("a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_246(at))); check(246, got); }
// p-proto-method
async function as_247(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v247 = Point.prototype;
      return typeof v247.get;
    default:
      return typeof v247.get;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_247(at))); check(247, got); }
// p-proto-call
async function as_248(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v248 = Point.prototype.get;
      return v248.call(point);
    default:
      return v248.call(point);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_248(at))); check(248, got); }
// p-arr-proto
async function as_249(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v249 = Array.prototype;
      return typeof v249.map;
    default:
      return typeof v249.map;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_249(at))); check(249, got); }
// pass-id
async function as_250(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v250 = 3;
      return id(v250);
    default:
      return id(v250);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_250(at))); check(250, got); }
// pass-ignored
async function as_251(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v251 = 3;
      return ignore(v251);
    default:
      return ignore(v251);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_251(at))); check(251, got); }
// pass-ignored-obj
async function as_252(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v252 = { x: 1 };
      return ignore(v252);
    default:
      return ignore(v252);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_252(at))); check(252, got); }
// pass-ignored-fn
async function as_253(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v253 = named;
      return ignore(v253);
    default:
      return ignore(v253);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_253(at))); check(253, got); }
// pass-ignored-2
async function as_254(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v254 = 3;
      return second(v254, 1);
    default:
      return second(v254, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_254(at))); check(254, got); }
// pass-const-arrow
async function as_255(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v255 = 3;
      return ignoreArrow(v255);
    default:
      return ignoreArrow(v255);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_255(at))); check(255, got); }
// pass-method
async function as_256(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v256 = 3;
      return point.ignore(v256);
    default:
      return point.ignore(v256);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_256(at))); check(256, got); }
// pass-empty
async function as_257(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v257 = 3;
      return (empty(v257), 1);
    default:
      return (empty(v257), 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_257(at))); check(257, got); }
// pass-default
async function as_258(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v258 = 3;
      return defaulted(1, v258);
    default:
      return defaulted(1, v258);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_258(at))); check(258, got); }
// pass-ctor
async function as_259(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v259 = 3;
      return new Point(v259).five();
    default:
      return new Point(v259).five();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_259(at))); check(259, got); }
// void
async function as_260(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v260 = 3;
      return void v260;
    default:
      return void v260;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_260(at))); check(260, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
