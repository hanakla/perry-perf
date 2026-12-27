import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError|sxy|!ReferenceError","302":"!ReferenceError|n3|!ReferenceError","303":"!ReferenceError|n1|!ReferenceError","304":"!ReferenceError|n1|!ReferenceError","305":"!ReferenceError|btrue|!ReferenceError","306":"!ReferenceError|n7|!ReferenceError","307":"!ReferenceError|n1|!ReferenceError","308":"!ReferenceError|n1|!ReferenceError","309":"!ReferenceError|n1|!ReferenceError","310":"!ReferenceError|sobject|!ReferenceError","311":"!ReferenceError|sobject|!ReferenceError","312":"!ReferenceError|sobject|!ReferenceError","313":"!ReferenceError|n1|!ReferenceError","314":"!ReferenceError|sobject|!ReferenceError","315":"!ReferenceError|sobject|!ReferenceError","316":"!ReferenceError|btrue|!ReferenceError","317":"!ReferenceError|bfalse|!ReferenceError","318":"!ReferenceError|n1|!ReferenceError","319":"!ReferenceError|sobject|!ReferenceError","320":"!ReferenceError|n1|!ReferenceError"};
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
// let-stradd
async function as_301(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v301 = "x";
      return (v301 += "y");
    default:
      return (v301 += "y");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_301(at))); check(301, got); }
// let-nullish
async function as_302(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v302 = 3;
      return (v302 ??= 1);
    default:
      return (v302 ??= 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_302(at))); check(302, got); }
// let-or
async function as_303(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v303 = 0;
      return (v303 ||= 1);
    default:
      return (v303 ||= 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_303(at))); check(303, got); }
// let-inc-stmt
async function as_304(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v304 = 3;
      return (() => { v304++; return 1; })();
    default:
      return (() => { v304++; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_304(at))); check(304, got); }
// let-noinit
async function as_305(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v305 = undefined;
      return v305 === undefined;
    default:
      return v305 === undefined;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_305(at))); check(305, got); }
// let-call
async function as_306(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v306 = named;
      return v306(3, 4);
    default:
      return v306(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_306(at))); check(306, got); }
// let-destruct
async function as_307(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v307 = 3;
      return (() => { [v307] = [8]; return 1; })();
    default:
      return (() => { [v307] = [8]; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_307(at))); check(307, got); }
// o-entries
async function as_308(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v308 = Object.entries;
      return v308({ a: 1 }).length;
    default:
      return v308({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_308(at))); check(308, got); }
// o-values
async function as_309(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v309 = Object.values;
      return v309({ a: 1 }).length;
    default:
      return v309({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_309(at))); check(309, got); }
// o-create
async function as_310(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v310 = Object.create;
      return typeof v310(null);
    default:
      return typeof v310(null);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_310(at))); check(310, got); }
// o-proto
async function as_311(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v311 = Object.getPrototypeOf;
      return typeof v311({});
    default:
      return typeof v311({});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_311(at))); check(311, got); }
// o-setproto
async function as_312(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v312 = Object.setPrototypeOf;
      return typeof v312({}, null);
    default:
      return typeof v312({}, null);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_312(at))); check(312, got); }
// o-names
async function as_313(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v313 = Object.getOwnPropertyNames;
      return v313({ a: 1 }).length;
    default:
      return v313({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_313(at))); check(313, got); }
// o-desc
async function as_314(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v314 = Object.getOwnPropertyDescriptor;
      return typeof v314({ a: 1 }, "a");
    default:
      return typeof v314({ a: 1 }, "a");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_314(at))); check(314, got); }
// o-from
async function as_315(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v315 = Object.fromEntries;
      return typeof v315([]);
    default:
      return typeof v315([]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_315(at))); check(315, got); }
// o-is
async function as_316(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v316 = Object.is;
      return v316(1, 1);
    default:
      return v316(1, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_316(at))); check(316, got); }
// o-frozen
async function as_317(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v317 = Object.isFrozen;
      return v317({});
    default:
      return v317({});
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_317(at))); check(317, got); }
// o-args
async function as_318(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v318 = Object.keys;
      return v318({ a: mark() }).length;
    default:
      return v318({ a: mark() }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_318(at))); check(318, got); }
// o-spread
async function as_319(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v319 = Object.assign;
      return typeof v319(...([{}, {}] as [any, any]));
    default:
      return typeof v319(...([{}, {}] as [any, any]));
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_319(at))); check(319, got); }
// o-alias2
async function as_320(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v320 = aliasKeys;
      return v320({ a: 1 }).length;
    default:
      return v320({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_320(at))); check(320, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
