import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError|n3|!ReferenceError","282":"!ReferenceError|n1|!ReferenceError","283":"!ReferenceError|n7|!ReferenceError","284":"!ReferenceError|n3|!ReferenceError","285":"!ReferenceError|n3|!ReferenceError","286":"!ReferenceError|n1|!ReferenceError","287":"!ReferenceError|n7|!ReferenceError","288":"!ReferenceError|n3|!ReferenceError","289":"!ReferenceError|!RangeError|!ReferenceError","290":"!ReferenceError|n7|!ReferenceError","291":"!ReferenceError|n7|!ReferenceError","292":"!ReferenceError|n7|!ReferenceError","293":"!ReferenceError|n7|!ReferenceError","294":"!ReferenceError|n7|!ReferenceError","295":"!ReferenceError|n7|!ReferenceError","296":"!ReferenceError|n5|!ReferenceError","297":"!ReferenceError|n3|!ReferenceError","298":"!ReferenceError|n4|!ReferenceError","299":"!ReferenceError|n4|!ReferenceError","300":"!ReferenceError|n4|!ReferenceError"};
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
// default-param
async function as_281(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v281 = 3;
      return ((a: any = v281) => a)();
    default:
      return ((a: any = v281) => a)();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_281(at))); check(281, got); }
// default-param-unused
async function as_282(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v282 = 3;
      return ((a: any = v282) => 1)();
    default:
      return ((a: any = v282) => 1)();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_282(at))); check(282, got); }
// default-fn
async function as_283(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v283 = named;
      return ((f: any = v283) => f(3, 4))();
    default:
      return ((f: any = v283) => f(3, 4))();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_283(at))); check(283, got); }
// default-pattern
async function as_284(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v284 = 3;
      return (() => { const { a = v284 } = {} as any; return a; })();
    default:
      return (() => { const { a = v284 } = {} as any; return a; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_284(at))); check(284, got); }
// default-pattern-arr
async function as_285(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v285 = 3;
      return (() => { const [a = v285] = [] as any[]; return a; })();
    default:
      return (() => { const [a = v285] = [] as any[]; return a; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_285(at))); check(285, got); }
// error-cause
async function as_286(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v286 = { cause: 1 };
      return new Error("x", v286).cause;
    default:
      return new Error("x", v286).cause;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_286(at))); check(286, got); }
// json-opt
async function as_287(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v287 = 2;
      return JSON.stringify([1], null, v287).length;
    default:
      return JSON.stringify([1], null, v287).length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_287(at))); check(287, got); }
// gen
async function as_288(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v288 = 3;
      return [...(function* () { yield v288; })()][0];
    default:
      return [...(function* () { yield v288; })()][0];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_288(at))); check(288, got); }
// throw
async function as_289(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v289 = new RangeError("m");
      return (() => { throw v289; })();
    default:
      return (() => { throw v289; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_289(at))); check(289, got); }
// paren-call
async function as_290(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v290 = named;
      return (v290)(3, 4);
    default:
      return (v290)(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_290(at))); check(290, got); }
// seq-call
async function as_291(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v291 = named;
      return (0, v291)(3, 4);
    default:
      return (0, v291)(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_291(at))); check(291, got); }
// tern-call
async function as_292(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v292 = named;
      return (one ? v292 : id)(3, 4);
    default:
      return (one ? v292 : id)(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_292(at))); check(292, got); }
// as-call
async function as_293(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v293 = named;
      return (v293 as any)(3, 4);
    default:
      return (v293 as any)(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_293(at))); check(293, got); }
// fn-prop
async function as_294(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v294 = { f: named };
      return v294.f(3, 4);
    default:
      return v294.f(3, 4);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_294(at))); check(294, got); }
// fn-prop-spread
async function as_295(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v295 = { f: named };
      return v295.f(...pair);
    default:
      return v295.f(...pair);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_295(at))); check(295, got); }
// let-set
async function as_296(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v296 = 3;
      return (v296 = 5);
    default:
      return (v296 = 5);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_296(at))); check(296, got); }
// let-inc
async function as_297(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v297 = 3;
      return v297++;
    default:
      return v297++;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_297(at))); check(297, got); }
// let-preinc
async function as_298(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v298 = 3;
      return ++v298;
    default:
      return ++v298;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_298(at))); check(298, got); }
// let-add
async function as_299(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v299 = 3;
      return (v299 += 1);
    default:
      return (v299 += 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_299(at))); check(299, got); }
// let-read
async function as_300(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      let v300 = 3;
      return v300 + 1;
    default:
      return v300 + 1;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_300(at))); check(300, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
