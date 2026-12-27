import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"281":"!ReferenceError","282":"!ReferenceError","283":"!ReferenceError","284":"!ReferenceError","285":"!ReferenceError","286":"!ReferenceError","287":"!ReferenceError","288":"!ReferenceError","289":"!ReferenceError","290":"!ReferenceError","291":"!ReferenceError","292":"!ReferenceError","293":"!ReferenceError","294":"!ReferenceError","295":"!ReferenceError","296":"!ReferenceError","297":"!ReferenceError","298":"!ReferenceError","299":"!ReferenceError","300":"!ReferenceError"};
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
function dx_281(): string {
  let r: string;
  try { r = show(((a: any = v281) => a)()); } catch (e) { r = "!" + (e as any)?.name; }
  const v281 = 3;
  return r;
}
check(281, [dx_281()]);
// default-param-unused
function dx_282(): string {
  let r: string;
  try { r = show(((a: any = v282) => 1)()); } catch (e) { r = "!" + (e as any)?.name; }
  const v282 = 3;
  return r;
}
check(282, [dx_282()]);
// default-fn
function dx_283(): string {
  let r: string;
  try { r = show(((f: any = v283) => f(3, 4))()); } catch (e) { r = "!" + (e as any)?.name; }
  const v283 = named;
  return r;
}
check(283, [dx_283()]);
// default-pattern
function dx_284(): string {
  let r: string;
  try { r = show((() => { const { a = v284 } = {} as any; return a; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v284 = 3;
  return r;
}
check(284, [dx_284()]);
// default-pattern-arr
function dx_285(): string {
  let r: string;
  try { r = show((() => { const [a = v285] = [] as any[]; return a; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v285 = 3;
  return r;
}
check(285, [dx_285()]);
// error-cause
function dx_286(): string {
  let r: string;
  try { r = show(new Error("x", v286).cause); } catch (e) { r = "!" + (e as any)?.name; }
  const v286 = { cause: 1 };
  return r;
}
check(286, [dx_286()]);
// json-opt
function dx_287(): string {
  let r: string;
  try { r = show(JSON.stringify([1], null, v287).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v287 = 2;
  return r;
}
check(287, [dx_287()]);
// gen
function dx_288(): string {
  let r: string;
  try { r = show([...(function* () { yield v288; })()][0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v288 = 3;
  return r;
}
check(288, [dx_288()]);
// throw
function dx_289(): string {
  let r: string;
  try { r = show((() => { throw v289; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v289 = new RangeError("m");
  return r;
}
check(289, [dx_289()]);
// paren-call
function dx_290(): string {
  let r: string;
  try { r = show((v290)(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v290 = named;
  return r;
}
check(290, [dx_290()]);
// seq-call
function dx_291(): string {
  let r: string;
  try { r = show((0, v291)(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v291 = named;
  return r;
}
check(291, [dx_291()]);
// tern-call
function dx_292(): string {
  let r: string;
  try { r = show((one ? v292 : id)(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v292 = named;
  return r;
}
check(292, [dx_292()]);
// as-call
function dx_293(): string {
  let r: string;
  try { r = show((v293 as any)(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v293 = named;
  return r;
}
check(293, [dx_293()]);
// fn-prop
function dx_294(): string {
  let r: string;
  try { r = show(v294.f(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v294 = { f: named };
  return r;
}
check(294, [dx_294()]);
// fn-prop-spread
function dx_295(): string {
  let r: string;
  try { r = show(v295.f(...pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v295 = { f: named };
  return r;
}
check(295, [dx_295()]);
// let-set
function dx_296(): string {
  let r: string;
  try { r = show((v296 = 5)); } catch (e) { r = "!" + (e as any)?.name; }
  let v296 = 3;
  return r;
}
check(296, [dx_296()]);
// let-inc
function dx_297(): string {
  let r: string;
  try { r = show(v297++); } catch (e) { r = "!" + (e as any)?.name; }
  let v297 = 3;
  return r;
}
check(297, [dx_297()]);
// let-preinc
function dx_298(): string {
  let r: string;
  try { r = show(++v298); } catch (e) { r = "!" + (e as any)?.name; }
  let v298 = 3;
  return r;
}
check(298, [dx_298()]);
// let-add
function dx_299(): string {
  let r: string;
  try { r = show((v299 += 1)); } catch (e) { r = "!" + (e as any)?.name; }
  let v299 = 3;
  return r;
}
check(299, [dx_299()]);
// let-read
function dx_300(): string {
  let r: string;
  try { r = show(v300 + 1); } catch (e) { r = "!" + (e as any)?.name; }
  let v300 = 3;
  return r;
}
check(300, [dx_300()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
