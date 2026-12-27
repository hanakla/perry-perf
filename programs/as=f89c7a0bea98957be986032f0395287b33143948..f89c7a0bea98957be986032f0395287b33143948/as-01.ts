import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|n7|!ReferenceError","2":"!ReferenceError|nNaN|!ReferenceError","3":"!ReferenceError|n7|!ReferenceError","4":"!ReferenceError|n7|!ReferenceError","5":"!ReferenceError|n7|!ReferenceError","6":"!ReferenceError|n7|!ReferenceError","7":"!ReferenceError|n10|!ReferenceError","8":"!ReferenceError|n7|!ReferenceError","9":"!ReferenceError|n7|!ReferenceError","10":"!ReferenceError|n7|!ReferenceError","11":"!ReferenceError|n7|!ReferenceError","12":"!ReferenceError|n7|!ReferenceError","13":"!ReferenceError|n7|!ReferenceError","14":"!ReferenceError|n2|!ReferenceError","15":"!ReferenceError|n2|!ReferenceError","16":"!ReferenceError|n2|!ReferenceError","17":"!ReferenceError|n13|!ReferenceError","18":"!ReferenceError|n2|!ReferenceError","19":"!ReferenceError|n7|!ReferenceError","20":"!ReferenceError|n7|!ReferenceError"};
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
// call-decl
async function as_1(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v1 = named;
      return v1(3, 4);
    default:
      return v1(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_1(at))); check(1, got); }
// call-decl-1
async function as_2(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v2 = named;
      return v2(3);
    default:
      return v2(3);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_2(at))); check(2, got); }
// call-decl-3
async function as_3(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v3 = named;
      return v3(3, 4, 5);
    default:
      return v3(3, 4, 5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_3(at))); check(3, got); }
// call-args-first
async function as_4(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v4 = named;
      return v4(mark(), 4);
    default:
      return v4(mark(), 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_4(at))); check(4, got); }
// call-arrow
async function as_5(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v5 = (a: any, b: any) => a + b;
      return v5(3, 4);
    default:
      return v5(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_5(at))); check(5, got); }
// call-arrow-args
async function as_6(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v6 = (a: any, b: any) => a + b;
      return v6(mark(), 4);
    default:
      return v6(mark(), 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_6(at))); check(6, got); }
// call-block-arrow
async function as_7(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
      return v7(3, 4);
    default:
      return v7(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_7(at))); check(7, got); }
// call-fnexpr
async function as_8(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v8 = function (a: any, b: any) { return a + b; };
      return v8(3, 4);
    default:
      return v8(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_8(at))); check(8, got); }
// call-const-arrow
async function as_9(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v9 = () => 7;
      return v9();
    default:
      return v9();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_9(at))); check(9, got); }
// call-method-value
async function as_10(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v10 = table.add;
      return v10(3, 4);
    default:
      return v10(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_10(at))); check(10, got); }
// call-opt
async function as_11(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v11 = named;
      return v11?.(3, 4);
    default:
      return v11?.(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_11(at))); check(11, got); }
// spread-decl
async function as_12(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v12 = named;
      return v12(...pair);
    default:
      return v12(...pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_12(at))); check(12, got); }
// spread-arrow
async function as_13(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v13 = (a: any, b: any) => a + b;
      return v13(...pair);
    default:
      return v13(...pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_13(at))); check(13, got); }
// spread-rest
async function as_14(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v14 = restful;
      return v14(...pair);
    default:
      return v14(...pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_14(at))); check(14, got); }
// spread-mixed
async function as_15(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v15 = named;
      return v15(1, ...one);
    default:
      return v15(1, ...one);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_15(at))); check(15, got); }
// call-rest
async function as_16(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v16 = restful;
      return v16(3, 4);
    default:
      return v16(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_16(at))); check(16, got); }
// call-default
async function as_17(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v17 = defaulted;
      return v17(3);
    default:
      return v17(3);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_17(at))); check(17, got); }
// call-args-obj
async function as_18(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v18 = counting;
      return v18(3, 4);
    default:
      return v18(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_18(at))); check(18, got); }
// dot-call
async function as_19(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v19 = named;
      return v19.call(null, 3, 4);
    default:
      return v19.call(null, 3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_19(at))); check(19, got); }
// dot-apply
async function as_20(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v20 = named;
      return v20.apply(null, pair as any);
    default:
      return v20.apply(null, pair as any);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_20(at))); check(20, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
