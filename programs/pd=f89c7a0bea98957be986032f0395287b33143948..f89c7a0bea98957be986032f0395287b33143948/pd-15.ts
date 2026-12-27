import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError|n1","282":"!ReferenceError|n1","283":"!ReferenceError|n1","284":"!ReferenceError|n1","285":"!ReferenceError|n1","286":"!ReferenceError|n1","287":"!ReferenceError|n1","288":"!ReferenceError|n1","289":"!ReferenceError|n1","290":"!ReferenceError|n1","291":"!ReferenceError|n1","292":"!ReferenceError|n1","293":"!ReferenceError|n1","294":"!ReferenceError|n1","295":"!ReferenceError|n1","296":"!ReferenceError|n1","297":"!ReferenceError|n1","298":"!ReferenceError|n1","299":"!ReferenceError|n1","300":"!ReferenceError|n1"};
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
function pd_281(q: any = (((a: any = v281) => a)()), v281: any = 3): any { return q; }
check(281, [attempt(() => (pd_281 as any)()), attempt(() => (pd_281 as any)(1))]);
// default-param-unused
function pd_282(q: any = (((a: any = v282) => 1)()), v282: any = 3): any { return q; }
check(282, [attempt(() => (pd_282 as any)()), attempt(() => (pd_282 as any)(1))]);
// default-fn
function pd_283(q: any = (((f: any = v283) => f(3, 4))()), v283: any = named): any { return q; }
check(283, [attempt(() => (pd_283 as any)()), attempt(() => (pd_283 as any)(1))]);
// default-pattern
function pd_284(q: any = ((() => { const { a = v284 } = {} as any; return a; })()), v284: any = 3): any { return q; }
check(284, [attempt(() => (pd_284 as any)()), attempt(() => (pd_284 as any)(1))]);
// default-pattern-arr
function pd_285(q: any = ((() => { const [a = v285] = [] as any[]; return a; })()), v285: any = 3): any { return q; }
check(285, [attempt(() => (pd_285 as any)()), attempt(() => (pd_285 as any)(1))]);
// error-cause
function pd_286(q: any = (new Error("x", v286).cause), v286: any = { cause: 1 }): any { return q; }
check(286, [attempt(() => (pd_286 as any)()), attempt(() => (pd_286 as any)(1))]);
// json-opt
function pd_287(q: any = (JSON.stringify([1], null, v287).length), v287: any = 2): any { return q; }
check(287, [attempt(() => (pd_287 as any)()), attempt(() => (pd_287 as any)(1))]);
// gen
function pd_288(q: any = ([...(function* () { yield v288; })()][0]), v288: any = 3): any { return q; }
check(288, [attempt(() => (pd_288 as any)()), attempt(() => (pd_288 as any)(1))]);
// throw
function pd_289(q: any = ((() => { throw v289; })()), v289: any = new RangeError("m")): any { return q; }
check(289, [attempt(() => (pd_289 as any)()), attempt(() => (pd_289 as any)(1))]);
// paren-call
function pd_290(q: any = ((v290)(3, 4)), v290: any = named): any { return q; }
check(290, [attempt(() => (pd_290 as any)()), attempt(() => (pd_290 as any)(1))]);
// seq-call
function pd_291(q: any = ((0, v291)(3, 4)), v291: any = named): any { return q; }
check(291, [attempt(() => (pd_291 as any)()), attempt(() => (pd_291 as any)(1))]);
// tern-call
function pd_292(q: any = ((one ? v292 : id)(3, 4)), v292: any = named): any { return q; }
check(292, [attempt(() => (pd_292 as any)()), attempt(() => (pd_292 as any)(1))]);
// as-call
function pd_293(q: any = ((v293 as any)(3, 4)), v293: any = named): any { return q; }
check(293, [attempt(() => (pd_293 as any)()), attempt(() => (pd_293 as any)(1))]);
// fn-prop
function pd_294(q: any = (v294.f(3, 4)), v294: any = { f: named }): any { return q; }
check(294, [attempt(() => (pd_294 as any)()), attempt(() => (pd_294 as any)(1))]);
// fn-prop-spread
function pd_295(q: any = (v295.f(...pair)), v295: any = { f: named }): any { return q; }
check(295, [attempt(() => (pd_295 as any)()), attempt(() => (pd_295 as any)(1))]);
// let-set
function pd_296(q: any = ((v296 = 5)), v296: any = 3): any { return q; }
check(296, [attempt(() => (pd_296 as any)()), attempt(() => (pd_296 as any)(1))]);
// let-inc
function pd_297(q: any = (v297++), v297: any = 3): any { return q; }
check(297, [attempt(() => (pd_297 as any)()), attempt(() => (pd_297 as any)(1))]);
// let-preinc
function pd_298(q: any = (++v298), v298: any = 3): any { return q; }
check(298, [attempt(() => (pd_298 as any)()), attempt(() => (pd_298 as any)(1))]);
// let-add
function pd_299(q: any = ((v299 += 1)), v299: any = 3): any { return q; }
check(299, [attempt(() => (pd_299 as any)()), attempt(() => (pd_299 as any)(1))]);
// let-read
function pd_300(q: any = (v300 + 1), v300: any = 3): any { return q; }
check(300, [attempt(() => (pd_300 as any)()), attempt(() => (pd_300 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
