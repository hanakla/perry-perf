import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError","22":"!ReferenceError|n7|!ReferenceError","23":"!ReferenceError|n7|!ReferenceError","24":"!ReferenceError|n7|!ReferenceError","25":"!ReferenceError|n2|!ReferenceError","26":"!ReferenceError|snamed|!ReferenceError","27":"!ReferenceError|s2,3|!ReferenceError","28":"!ReferenceError|s2,1|!ReferenceError","29":"!ReferenceError|n3|!ReferenceError","30":"!ReferenceError|n7|!ReferenceError","31":"!ReferenceError|n2|!ReferenceError","32":"!ReferenceError|n2|!ReferenceError","33":"!ReferenceError|n1|!ReferenceError","34":"!ReferenceError|n5|!ReferenceError","35":"!ReferenceError|n2|!ReferenceError","36":"!ReferenceError|n1|!ReferenceError","37":"!ReferenceError|n3|!ReferenceError","38":"!ReferenceError|n4|!ReferenceError","39":"!ReferenceError|n7|!ReferenceError","40":"!ReferenceError|sobject|!ReferenceError"};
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
// dot-bind
async function as_21(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v21 = named;
      return v21.bind(null, 3)(4);
    default:
      return v21.bind(null, 3)(4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_21(at))); check(21, got); }
// arrow-dot-call
async function as_22(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v22 = (a: any, b: any) => a + b;
      return v22.call(null, 3, 4);
    default:
      return v22.call(null, 3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_22(at))); check(22, got); }
// arrow-dot-apply
async function as_23(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v23 = (a: any, b: any) => a + b;
      return v23.apply(null, pair as any);
    default:
      return v23.apply(null, pair as any);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_23(at))); check(23, got); }
// reflect-apply
async function as_24(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v24 = named;
      return Reflect.apply(v24, null, pair);
    default:
      return Reflect.apply(v24, null, pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_24(at))); check(24, got); }
// fn-length
async function as_25(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v25 = named;
      return v25.length;
    default:
      return v25.length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_25(at))); check(25, got); }
// fn-name
async function as_26(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v26 = named;
      return v26.name;
    default:
      return v26.name;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_26(at))); check(26, got); }
// as-callback
async function as_27(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v27 = named2;
      return [1, 2].map(v27 as any).join();
    default:
      return [1, 2].map(v27 as any).join();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_27(at))); check(27, got); }
// sort-callback
async function as_28(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v28 = (a: any, b: any) => b - a;
      return [1, 2].sort(v28).join();
    default:
      return [1, 2].sort(v28).join();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_28(at))); check(28, got); }
// tag
async function as_29(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v29 = tagger;
      return v29`a${1}b`;
    default:
      return v29`a${1}b`;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_29(at))); check(29, got); }
// alias-of-alias
async function as_30(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v30 = aliasNamed;
      return v30(3, 4);
    default:
      return v30(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_30(at))); check(30, got); }
// new-class
async function as_31(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v31 = Point;
      return new (v31 as any)(2).x;
    default:
      return new (v31 as any)(2).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_31(at))); check(31, got); }
// new-class-bare
async function as_32(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v32 = Point;
      return new v32(2).x;
    default:
      return new v32(2).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_32(at))); check(32, got); }
// new-class-spread
async function as_33(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v33 = Point;
      return new v33(...(one as [number])).x;
    default:
      return new v33(...(one as [number])).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_33(at))); check(33, got); }
// new-classexpr
async function as_34(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v34 = class { x = 5; };
      return new v34().x;
    default:
      return new v34().x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_34(at))); check(34, got); }
// new-fn
async function as_35(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v35 = OldPoint;
      return new (v35 as any)(2).x;
    default:
      return new (v35 as any)(2).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_35(at))); check(35, got); }
// new-noargs
async function as_36(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v36 = Point;
      return (new (v36 as any), 1);
    default:
      return (new (v36 as any), 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_36(at))); check(36, got); }
// static-method
async function as_37(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v37 = Point;
      return v37.make(3).x;
    default:
      return v37.make(3).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_37(at))); check(37, got); }
// static-field
async function as_38(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v38 = Point;
      return v38.count;
    default:
      return v38.count;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_38(at))); check(38, got); }
// static-pure
async function as_39(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v39 = Point;
      return v39.seven();
    default:
      return v39.seven();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_39(at))); check(39, got); }
// proto
async function as_40(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v40 = Point;
      return typeof v40.prototype;
    default:
      return typeof v40.prototype;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_40(at))); check(40, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
