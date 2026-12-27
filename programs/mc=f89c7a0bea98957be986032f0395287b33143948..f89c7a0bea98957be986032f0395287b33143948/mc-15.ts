import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError|!ReferenceError|n3|n3","282":"!ReferenceError|!ReferenceError|n1|n1","283":"!ReferenceError|!ReferenceError|n7|n7","284":"!ReferenceError|!ReferenceError|n3|n3","285":"!ReferenceError|!ReferenceError|n3|n3","286":"!ReferenceError|!ReferenceError|n1|n1","287":"!ReferenceError|!ReferenceError|n7|n7","288":"!ReferenceError|!ReferenceError|n3|n3","289":"!ReferenceError|!ReferenceError|!RangeError|!RangeError","290":"!ReferenceError|!ReferenceError|n7|n7","291":"!ReferenceError|!ReferenceError|n7|n7","292":"!ReferenceError|!ReferenceError|n7|n7","293":"!ReferenceError|!ReferenceError|n7|n7","294":"!ReferenceError|!ReferenceError|n7|n7","295":"!ReferenceError|!ReferenceError|n7|n7","296":"!ReferenceError|!ReferenceError|n5|n5","297":"!ReferenceError|!ReferenceError|n3|n4","298":"!ReferenceError|!ReferenceError|n4|n5","299":"!ReferenceError|!ReferenceError|n4|n5","300":"!ReferenceError|!ReferenceError|n4|n4"};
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
class Mc_281 { m(): any { return ((a: any = v281) => a)(); } static s(): any { return ((a: any = v281) => a)(); } }
const mc_281 = new Mc_281();
const mearly_281 = [attempt(() => mc_281.m()), attempt(() => Mc_281.s())];
const v281 = 3;
check(281, [...mearly_281, attempt(() => mc_281.m()), attempt(() => Mc_281.s())]);
// default-param-unused
class Mc_282 { m(): any { return ((a: any = v282) => 1)(); } static s(): any { return ((a: any = v282) => 1)(); } }
const mc_282 = new Mc_282();
const mearly_282 = [attempt(() => mc_282.m()), attempt(() => Mc_282.s())];
const v282 = 3;
check(282, [...mearly_282, attempt(() => mc_282.m()), attempt(() => Mc_282.s())]);
// default-fn
class Mc_283 { m(): any { return ((f: any = v283) => f(3, 4))(); } static s(): any { return ((f: any = v283) => f(3, 4))(); } }
const mc_283 = new Mc_283();
const mearly_283 = [attempt(() => mc_283.m()), attempt(() => Mc_283.s())];
const v283 = named;
check(283, [...mearly_283, attempt(() => mc_283.m()), attempt(() => Mc_283.s())]);
// default-pattern
class Mc_284 { m(): any { return (() => { const { a = v284 } = {} as any; return a; })(); } static s(): any { return (() => { const { a = v284 } = {} as any; return a; })(); } }
const mc_284 = new Mc_284();
const mearly_284 = [attempt(() => mc_284.m()), attempt(() => Mc_284.s())];
const v284 = 3;
check(284, [...mearly_284, attempt(() => mc_284.m()), attempt(() => Mc_284.s())]);
// default-pattern-arr
class Mc_285 { m(): any { return (() => { const [a = v285] = [] as any[]; return a; })(); } static s(): any { return (() => { const [a = v285] = [] as any[]; return a; })(); } }
const mc_285 = new Mc_285();
const mearly_285 = [attempt(() => mc_285.m()), attempt(() => Mc_285.s())];
const v285 = 3;
check(285, [...mearly_285, attempt(() => mc_285.m()), attempt(() => Mc_285.s())]);
// error-cause
class Mc_286 { m(): any { return new Error("x", v286).cause; } static s(): any { return new Error("x", v286).cause; } }
const mc_286 = new Mc_286();
const mearly_286 = [attempt(() => mc_286.m()), attempt(() => Mc_286.s())];
const v286 = { cause: 1 };
check(286, [...mearly_286, attempt(() => mc_286.m()), attempt(() => Mc_286.s())]);
// json-opt
class Mc_287 { m(): any { return JSON.stringify([1], null, v287).length; } static s(): any { return JSON.stringify([1], null, v287).length; } }
const mc_287 = new Mc_287();
const mearly_287 = [attempt(() => mc_287.m()), attempt(() => Mc_287.s())];
const v287 = 2;
check(287, [...mearly_287, attempt(() => mc_287.m()), attempt(() => Mc_287.s())]);
// gen
class Mc_288 { m(): any { return [...(function* () { yield v288; })()][0]; } static s(): any { return [...(function* () { yield v288; })()][0]; } }
const mc_288 = new Mc_288();
const mearly_288 = [attempt(() => mc_288.m()), attempt(() => Mc_288.s())];
const v288 = 3;
check(288, [...mearly_288, attempt(() => mc_288.m()), attempt(() => Mc_288.s())]);
// throw
class Mc_289 { m(): any { return (() => { throw v289; })(); } static s(): any { return (() => { throw v289; })(); } }
const mc_289 = new Mc_289();
const mearly_289 = [attempt(() => mc_289.m()), attempt(() => Mc_289.s())];
const v289 = new RangeError("m");
check(289, [...mearly_289, attempt(() => mc_289.m()), attempt(() => Mc_289.s())]);
// paren-call
class Mc_290 { m(): any { return (v290)(3, 4); } static s(): any { return (v290)(3, 4); } }
const mc_290 = new Mc_290();
const mearly_290 = [attempt(() => mc_290.m()), attempt(() => Mc_290.s())];
const v290 = named;
check(290, [...mearly_290, attempt(() => mc_290.m()), attempt(() => Mc_290.s())]);
// seq-call
class Mc_291 { m(): any { return (0, v291)(3, 4); } static s(): any { return (0, v291)(3, 4); } }
const mc_291 = new Mc_291();
const mearly_291 = [attempt(() => mc_291.m()), attempt(() => Mc_291.s())];
const v291 = named;
check(291, [...mearly_291, attempt(() => mc_291.m()), attempt(() => Mc_291.s())]);
// tern-call
class Mc_292 { m(): any { return (one ? v292 : id)(3, 4); } static s(): any { return (one ? v292 : id)(3, 4); } }
const mc_292 = new Mc_292();
const mearly_292 = [attempt(() => mc_292.m()), attempt(() => Mc_292.s())];
const v292 = named;
check(292, [...mearly_292, attempt(() => mc_292.m()), attempt(() => Mc_292.s())]);
// as-call
class Mc_293 { m(): any { return (v293 as any)(3, 4); } static s(): any { return (v293 as any)(3, 4); } }
const mc_293 = new Mc_293();
const mearly_293 = [attempt(() => mc_293.m()), attempt(() => Mc_293.s())];
const v293 = named;
check(293, [...mearly_293, attempt(() => mc_293.m()), attempt(() => Mc_293.s())]);
// fn-prop
class Mc_294 { m(): any { return v294.f(3, 4); } static s(): any { return v294.f(3, 4); } }
const mc_294 = new Mc_294();
const mearly_294 = [attempt(() => mc_294.m()), attempt(() => Mc_294.s())];
const v294 = { f: named };
check(294, [...mearly_294, attempt(() => mc_294.m()), attempt(() => Mc_294.s())]);
// fn-prop-spread
class Mc_295 { m(): any { return v295.f(...pair); } static s(): any { return v295.f(...pair); } }
const mc_295 = new Mc_295();
const mearly_295 = [attempt(() => mc_295.m()), attempt(() => Mc_295.s())];
const v295 = { f: named };
check(295, [...mearly_295, attempt(() => mc_295.m()), attempt(() => Mc_295.s())]);
// let-set
class Mc_296 { m(): any { return (v296 = 5); } static s(): any { return (v296 = 5); } }
const mc_296 = new Mc_296();
const mearly_296 = [attempt(() => mc_296.m()), attempt(() => Mc_296.s())];
let v296 = 3;
check(296, [...mearly_296, attempt(() => mc_296.m()), attempt(() => Mc_296.s())]);
// let-inc
class Mc_297 { m(): any { return v297++; } static s(): any { return v297++; } }
const mc_297 = new Mc_297();
const mearly_297 = [attempt(() => mc_297.m()), attempt(() => Mc_297.s())];
let v297 = 3;
check(297, [...mearly_297, attempt(() => mc_297.m()), attempt(() => Mc_297.s())]);
// let-preinc
class Mc_298 { m(): any { return ++v298; } static s(): any { return ++v298; } }
const mc_298 = new Mc_298();
const mearly_298 = [attempt(() => mc_298.m()), attempt(() => Mc_298.s())];
let v298 = 3;
check(298, [...mearly_298, attempt(() => mc_298.m()), attempt(() => Mc_298.s())]);
// let-add
class Mc_299 { m(): any { return (v299 += 1); } static s(): any { return (v299 += 1); } }
const mc_299 = new Mc_299();
const mearly_299 = [attempt(() => mc_299.m()), attempt(() => Mc_299.s())];
let v299 = 3;
check(299, [...mearly_299, attempt(() => mc_299.m()), attempt(() => Mc_299.s())]);
// let-read
class Mc_300 { m(): any { return v300 + 1; } static s(): any { return v300 + 1; } }
const mc_300 = new Mc_300();
const mearly_300 = [attempt(() => mc_300.m()), attempt(() => Mc_300.s())];
let v300 = 3;
check(300, [...mearly_300, attempt(() => mc_300.m()), attempt(() => Mc_300.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
