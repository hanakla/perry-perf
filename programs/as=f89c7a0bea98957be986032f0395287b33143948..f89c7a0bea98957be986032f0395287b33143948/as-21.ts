import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|n2|!ReferenceError","402":"!ReferenceError|n0|!ReferenceError","403":"!ReferenceError|uundefined|!ReferenceError","404":"!ReferenceError|n7|!ReferenceError","405":"!ReferenceError|n7|!ReferenceError","406":"!ReferenceError|btrue|!ReferenceError","407":"!ReferenceError|saz|!ReferenceError","408":"!ReferenceError|sobject|!ReferenceError","409":"!ReferenceError|sobject|!ReferenceError","410":"!ReferenceError|n3|!ReferenceError","411":"!ReferenceError|sobject|!ReferenceError"};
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
// c-arrow-in
async function as_401(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v401 = named;
      return [1].map((x) => v401(x, 1))[0];
    default:
      return [1].map((x) => v401(x, 1))[0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_401(at))); check(401, got); }
// c-noargs
async function as_402(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v402 = counting;
      return v402();
    default:
      return v402();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_402(at))); check(402, got); }
// c-void
async function as_403(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v403 = empty;
      return v403(1);
    default:
      return v403(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_403(at))); check(403, got); }
// c-let
async function as_404(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v404 = named;
      return v404(3, 4);
    default:
      return v404(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_404(at))); check(404, got); }
// c-paramtype
async function as_405(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v405 = typedAdd;
      return v405(3, 4);
    default:
      return v405(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_405(at))); check(405, got); }
// c-typed-bool
async function as_406(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v406 = typedLess;
      return v406(3, 4);
    default:
      return v406(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_406(at))); check(406, got); }
// c-typed-str
async function as_407(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v407 = typedStr;
      return v407("a");
    default:
      return v407("a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_407(at))); check(407, got); }
// c-gen
async function as_408(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v408 = genFn;
      return typeof v408();
    default:
      return typeof v408();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_408(at))); check(408, got); }
// c-async
async function as_409(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v409 = asyncFn;
      return typeof v409();
    default:
      return typeof v409();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_409(at))); check(409, got); }
// c-tag-member
async function as_410(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v410 = { t: tagger };
      return v410.t`a${1}b`;
    default:
      return v410.t`a${1}b`;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_410(at))); check(410, got); }
// c-new-fn
async function as_411(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v411 = OldPoint;
      return typeof new (v411 as any)(1);
    default:
      return typeof new (v411 as any)(1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_411(at))); check(411, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
