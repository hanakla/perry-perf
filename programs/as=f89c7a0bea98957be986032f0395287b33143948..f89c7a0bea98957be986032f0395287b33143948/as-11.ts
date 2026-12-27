import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError","202":"!ReferenceError|bfalse|!ReferenceError","203":"!ReferenceError|n6|!ReferenceError","204":"!ReferenceError|btrue|!ReferenceError","205":"!ReferenceError|n5|!ReferenceError","206":"!ReferenceError|btrue|!ReferenceError","207":"!ReferenceError|n1|!ReferenceError","208":"!ReferenceError|scut|!ReferenceError","209":"!ReferenceError|sa|!ReferenceError","210":"!ReferenceError|n5|!ReferenceError","211":"!ReferenceError|sm|!ReferenceError","212":"!ReferenceError|n1|!ReferenceError","213":"!ReferenceError|sobject|!ReferenceError","214":"!ReferenceError|n1|!ReferenceError","215":"!ReferenceError|btrue|!ReferenceError","216":"!ReferenceError|sobject|!ReferenceError","217":"!ReferenceError|sobject|!ReferenceError","218":"!ReferenceError|sobject|!ReferenceError","219":"!ReferenceError|btrue|!ReferenceError","220":"!ReferenceError|n2|!ReferenceError"};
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
// set-size
async function as_201(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v201 = new Set([1]);
      return v201.size;
    default:
      return v201.size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_201(at))); check(201, got); }
// weakmap
async function as_202(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v202 = new WeakMap();
      return v202.has({});
    default:
      return v202.has({});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_202(at))); check(202, got); }
// big-add
async function as_203(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v203 = 5n;
      return v203 + 1n;
    default:
      return v203 + 1n;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_203(at))); check(203, got); }
// big-eq
async function as_204(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v204 = 5n;
      return v204 === 5n;
    default:
      return v204 === 5n;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_204(at))); check(204, got); }
// big-value
async function as_205(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v205 = 5n;
      return v205;
    default:
      return v205;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_205(at))); check(205, got); }
// re-test
async function as_206(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v206 = /a/;
      return v206.test("a");
    default:
      return v206.test("a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_206(at))); check(206, got); }
// re-exec
async function as_207(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v207 = /a/;
      return v207.exec("a")!.length;
    default:
      return v207.exec("a")!.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_207(at))); check(207, got); }
// re-replace
async function as_208(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v208 = /a/;
      return "cat".replace(v208, "u");
    default:
      return "cat".replace(v208, "u");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_208(at))); check(208, got); }
// re-source
async function as_209(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v209 = /a/;
      return v209.source;
    default:
      return v209.source;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_209(at))); check(209, got); }
// date
async function as_210(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v210 = new Date(5);
      return v210.getTime();
    default:
      return v210.getTime();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_210(at))); check(210, got); }
// err
async function as_211(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v211 = new Error("m");
      return v211.message;
    default:
      return v211.message;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_211(at))); check(211, got); }
// proxy
async function as_212(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v212 = new Proxy({ x: 1 }, {});
      return v212.x;
    default:
      return v212.x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_212(at))); check(212, got); }
// weakref
async function as_213(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v213 = new WeakRef(table);
      return typeof v213.deref();
    default:
      return typeof v213.deref();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_213(at))); check(213, got); }
// b-keys
async function as_214(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v214 = Object.keys;
      return v214({ a: 1 }).length;
    default:
      return v214({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_214(at))); check(214, got); }
// b-hasown
async function as_215(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v215 = Object.hasOwn;
      return v215({ a: 1 }, "a");
    default:
      return v215({ a: 1 }, "a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_215(at))); check(215, got); }
// b-defprop
async function as_216(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v216 = Object.defineProperty;
      return typeof v216({}, "a", { value: 1 });
    default:
      return typeof v216({}, "a", { value: 1 });
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_216(at))); check(216, got); }
// b-freeze
async function as_217(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v217 = Object.freeze;
      return typeof v217({});
    default:
      return typeof v217({});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_217(at))); check(217, got); }
// b-assign
async function as_218(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v218 = Object.assign;
      return typeof v218({}, {});
    default:
      return typeof v218({}, {});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_218(at))); check(218, got); }
// b-isarray
async function as_219(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v219 = Array.isArray;
      return v219([]);
    default:
      return v219([]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_219(at))); check(219, got); }
// b-arrayfrom
async function as_220(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v220 = Array.from;
      return v220([1, 2]).length;
    default:
      return v220([1, 2]).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_220(at))); check(220, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
