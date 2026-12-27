import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError","222":"!ReferenceError|n1|!ReferenceError","223":"!ReferenceError|n12|!ReferenceError","224":"!ReferenceError|n12|!ReferenceError","225":"!ReferenceError|s12|!ReferenceError","226":"!ReferenceError|s[1]|!ReferenceError","227":"!ReferenceError|sobject|!ReferenceError","228":"!ReferenceError|n2|!ReferenceError","229":"!ReferenceError|n2|!ReferenceError","230":"!ReferenceError|btrue|!ReferenceError","231":"!ReferenceError|s[1]|!ReferenceError","232":"!ReferenceError|n1|!ReferenceError","233":"!ReferenceError|btrue|!ReferenceError","234":"!ReferenceError|n0|!ReferenceError","235":"!ReferenceError|n3|!ReferenceError","236":"!ReferenceError|sm|!ReferenceError","237":"!ReferenceError|n3|!ReferenceError","238":"!ReferenceError|s/c|!ReferenceError","239":"!ReferenceError|n5|!ReferenceError","240":"!ReferenceError|n2|!ReferenceError"};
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
// b-max
async function as_221(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v221 = Math.max;
      return v221(1, 2);
    default:
      return v221(1, 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_221(at))); check(221, got); }
// b-floor
async function as_222(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v222 = Math.floor;
      return v222(1.5);
    default:
      return v222(1.5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_222(at))); check(222, got); }
// b-parseint
async function as_223(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v223 = parseInt;
      return v223("12");
    default:
      return v223("12");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_223(at))); check(223, got); }
// b-number
async function as_224(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v224 = Number;
      return v224("12");
    default:
      return v224("12");
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_224(at))); check(224, got); }
// b-string
async function as_225(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v225 = String;
      return v225(12);
    default:
      return v225(12);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_225(at))); check(225, got); }
// b-stringify
async function as_226(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v226 = JSON.stringify;
      return v226([1]);
    default:
      return v226([1]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_226(at))); check(226, got); }
// b-global
async function as_227(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v227 = globalThis;
      return typeof v227.Math;
    default:
      return typeof v227.Math;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_227(at))); check(227, got); }
// b-global-max
async function as_228(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v228 = globalThis;
      return (v228 as any).Math.max(1, 2);
    default:
      return (v228 as any).Math.max(1, 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_228(at))); check(228, got); }
// b-math
async function as_229(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v229 = Math;
      return v229.max(1, 2);
    default:
      return v229.max(1, 2);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_229(at))); check(229, got); }
// b-math-pi
async function as_230(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v230 = Math;
      return v230.PI > 3;
    default:
      return v230.PI > 3;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_230(at))); check(230, got); }
// b-json
async function as_231(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v231 = JSON;
      return v231.stringify([1]);
    default:
      return v231.stringify([1]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_231(at))); check(231, got); }
// b-object
async function as_232(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v232 = Object;
      return v232.keys({ a: 1 }).length;
    default:
      return v232.keys({ a: 1 }).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_232(at))); check(232, got); }
// b-array
async function as_233(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v233 = Array;
      return v233.isArray([]);
    default:
      return v233.isArray([]);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_233(at))); check(233, got); }
// b-newmap
async function as_234(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v234 = Map;
      return new v234().size;
    default:
      return new v234().size;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_234(at))); check(234, got); }
// b-newarr
async function as_235(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v235 = Array;
      return new v235(3).length;
    default:
      return new v235(3).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_235(at))); check(235, got); }
// b-newerr
async function as_236(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v236 = Error;
      return new v236("m").message;
    default:
      return new v236("m").message;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_236(at))); check(236, got); }
// b-newu8
async function as_237(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v237 = Uint8Array;
      return new v237(3).length;
    default:
      return new v237(3).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_237(at))); check(237, got); }
// b-newurl
async function as_238(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v238 = globalThis.URL;
      return new v238("http://a.b/c").pathname;
    default:
      return new v238("http://a.b/c").pathname;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_238(at))); check(238, got); }
// b-newdate
async function as_239(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v239 = Date;
      return new v239(5).getTime();
    default:
      return new v239(5).getTime();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_239(at))); check(239, got); }
// b-slice
async function as_240(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v240 = Array.prototype.slice;
      return v240.call(pair).length;
    default:
      return v240.call(pair).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_240(at))); check(240, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
