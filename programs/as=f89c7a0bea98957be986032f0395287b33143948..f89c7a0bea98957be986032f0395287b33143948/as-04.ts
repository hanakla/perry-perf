import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError","62":"!ReferenceError|n1|!ReferenceError","63":"!ReferenceError|s{\"x\":1}|!ReferenceError","64":"!ReferenceError|n3|!ReferenceError","65":"!ReferenceError|btrue|!ReferenceError","66":"!ReferenceError|bfalse|!ReferenceError","67":"!ReferenceError|bfalse|!ReferenceError","68":"!ReferenceError|n1|!ReferenceError","69":"!ReferenceError|bfalse|!ReferenceError","70":"!ReferenceError|btrue|!ReferenceError","71":"!ReferenceError|snumber|!ReferenceError","72":"!ReferenceError|sstring|!ReferenceError","73":"!ReferenceError|sfunction|!ReferenceError","74":"!ReferenceError|sfunction|!ReferenceError","75":"!ReferenceError|sobject|!ReferenceError","76":"!ReferenceError|sfunction|!ReferenceError","77":"!ReferenceError|btrue|!ReferenceError","78":"!ReferenceError|btrue|!ReferenceError","79":"!ReferenceError|sundefined|!ReferenceError","80":"!ReferenceError|n3|!ReferenceError"};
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
// obj-spread
async function as_61(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v61 = { x: 1 };
      return ({ ...v61 }).x;
    default:
      return ({ ...v61 }).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_61(at))); check(61, got); }
// obj-keys
async function as_62(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v62 = { x: 1 };
      return Object.keys(v62).length;
    default:
      return Object.keys(v62).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_62(at))); check(62, got); }
// obj-json
async function as_63(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v63 = { x: 1 };
      return JSON.stringify(v63);
    default:
      return JSON.stringify(v63);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_63(at))); check(63, got); }
// obj-class-field
async function as_64(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v64 = { Inner: Point };
      return new v64.Inner(3).x;
    default:
      return new v64.Inner(3).x;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_64(at))); check(64, got); }
// obj-eq-self
async function as_65(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v65 = { x: 1 };
      return v65 === v65;
    default:
      return v65 === v65;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_65(at))); check(65, got); }
// obj-eq
async function as_66(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v66 = { x: 1 };
      return (v66 as any) === table;
    default:
      return (v66 as any) === table;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_66(at))); check(66, got); }
// obj-eq-null
async function as_67(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v67 = { x: 1 };
      return (v67 as any) === null;
    default:
      return (v67 as any) === null;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_67(at))); check(67, got); }
// obj-truthy
async function as_68(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v68 = { x: 1 };
      return (v68 ? 1 : 2);
    default:
      return (v68 ? 1 : 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_68(at))); check(68, got); }
// obj-not
async function as_69(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v69 = { x: 1 };
      return !v69;
    default:
      return !v69;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_69(at))); check(69, got); }
// obj-in
async function as_70(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v70 = { x: 1 };
      return "x" in v70;
    default:
      return "x" in v70;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_70(at))); check(70, got); }
// typeof-num
async function as_71(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v71 = 3;
      return typeof v71;
    default:
      return typeof v71;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_71(at))); check(71, got); }
// typeof-str
async function as_72(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v72 = "s";
      return typeof v72;
    default:
      return typeof v72;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_72(at))); check(72, got); }
// typeof-fn
async function as_73(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v73 = named;
      return typeof v73;
    default:
      return typeof v73;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_73(at))); check(73, got); }
// typeof-arrow
async function as_74(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v74 = () => 1;
      return typeof v74;
    default:
      return typeof v74;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_74(at))); check(74, got); }
// typeof-obj
async function as_75(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v75 = { x: 1 };
      return typeof v75;
    default:
      return typeof v75;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_75(at))); check(75, got); }
// typeof-class
async function as_76(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v76 = Point;
      return typeof v76;
    default:
      return typeof v76;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_76(at))); check(76, got); }
// typeof-eq
async function as_77(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v77 = named;
      return typeof v77 === "function";
    default:
      return typeof v77 === "function";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_77(at))); check(77, got); }
// typeof-eq-num
async function as_78(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v78 = 3;
      return typeof v78 === "number";
    default:
      return typeof v78 === "number";
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_78(at))); check(78, got); }
// typeof-undef
async function as_79(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v79 = undefined;
      return typeof v79;
    default:
      return typeof v79;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_79(at))); check(79, got); }
// num-value
async function as_80(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v80 = 3;
      return v80;
    default:
      return v80;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_80(at))); check(80, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
