import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError|n3","282":"!ReferenceError|n1","283":"!ReferenceError|n7","284":"!ReferenceError|n3","285":"!ReferenceError|n3","286":"!ReferenceError|n1","287":"!ReferenceError|n7","288":"!ReferenceError|n3","289":"!ReferenceError|!RangeError","290":"!ReferenceError|n7","291":"!ReferenceError|n7","292":"!ReferenceError|n7","293":"!ReferenceError|n7","294":"!ReferenceError|n7","295":"!ReferenceError|n7","296":"!ReferenceError|n5","297":"!ReferenceError|n3","298":"!ReferenceError|n4","299":"!ReferenceError|n4","300":"!ReferenceError|n4"};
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
function cm_281(): string[] {
  class Early { m(): any { return ((a: any = v281) => a)(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v281 = 3;
  return [early, attempt(() => e.m())];
}
check(281, cm_281());
// default-param-unused
function cm_282(): string[] {
  class Early { m(): any { return ((a: any = v282) => 1)(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v282 = 3;
  return [early, attempt(() => e.m())];
}
check(282, cm_282());
// default-fn
function cm_283(): string[] {
  class Early { m(): any { return ((f: any = v283) => f(3, 4))(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v283 = named;
  return [early, attempt(() => e.m())];
}
check(283, cm_283());
// default-pattern
function cm_284(): string[] {
  class Early { m(): any { return (() => { const { a = v284 } = {} as any; return a; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v284 = 3;
  return [early, attempt(() => e.m())];
}
check(284, cm_284());
// default-pattern-arr
function cm_285(): string[] {
  class Early { m(): any { return (() => { const [a = v285] = [] as any[]; return a; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v285 = 3;
  return [early, attempt(() => e.m())];
}
check(285, cm_285());
// error-cause
function cm_286(): string[] {
  class Early { m(): any { return new Error("x", v286).cause; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v286 = { cause: 1 };
  return [early, attempt(() => e.m())];
}
check(286, cm_286());
// json-opt
function cm_287(): string[] {
  class Early { m(): any { return JSON.stringify([1], null, v287).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v287 = 2;
  return [early, attempt(() => e.m())];
}
check(287, cm_287());
// gen
function cm_288(): string[] {
  class Early { m(): any { return [...(function* () { yield v288; })()][0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v288 = 3;
  return [early, attempt(() => e.m())];
}
check(288, cm_288());
// throw
function cm_289(): string[] {
  class Early { m(): any { return (() => { throw v289; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v289 = new RangeError("m");
  return [early, attempt(() => e.m())];
}
check(289, cm_289());
// paren-call
function cm_290(): string[] {
  class Early { m(): any { return (v290)(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v290 = named;
  return [early, attempt(() => e.m())];
}
check(290, cm_290());
// seq-call
function cm_291(): string[] {
  class Early { m(): any { return (0, v291)(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v291 = named;
  return [early, attempt(() => e.m())];
}
check(291, cm_291());
// tern-call
function cm_292(): string[] {
  class Early { m(): any { return (one ? v292 : id)(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v292 = named;
  return [early, attempt(() => e.m())];
}
check(292, cm_292());
// as-call
function cm_293(): string[] {
  class Early { m(): any { return (v293 as any)(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v293 = named;
  return [early, attempt(() => e.m())];
}
check(293, cm_293());
// fn-prop
function cm_294(): string[] {
  class Early { m(): any { return v294.f(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v294 = { f: named };
  return [early, attempt(() => e.m())];
}
check(294, cm_294());
// fn-prop-spread
function cm_295(): string[] {
  class Early { m(): any { return v295.f(...pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v295 = { f: named };
  return [early, attempt(() => e.m())];
}
check(295, cm_295());
// let-set
function cm_296(): string[] {
  class Early { m(): any { return (v296 = 5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v296 = 3;
  return [early, attempt(() => e.m())];
}
check(296, cm_296());
// let-inc
function cm_297(): string[] {
  class Early { m(): any { return v297++; } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v297 = 3;
  return [early, attempt(() => e.m())];
}
check(297, cm_297());
// let-preinc
function cm_298(): string[] {
  class Early { m(): any { return ++v298; } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v298 = 3;
  return [early, attempt(() => e.m())];
}
check(298, cm_298());
// let-add
function cm_299(): string[] {
  class Early { m(): any { return (v299 += 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v299 = 3;
  return [early, attempt(() => e.m())];
}
check(299, cm_299());
// let-read
function cm_300(): string[] {
  class Early { m(): any { return v300 + 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v300 = 3;
  return [early, attempt(() => e.m())];
}
check(300, cm_300());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
