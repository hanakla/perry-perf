const want: Record<number, string> = {"281":"!ReferenceError|n3","282":"!ReferenceError|n1","283":"!ReferenceError|n7","284":"!ReferenceError|n3","285":"!ReferenceError|n3","286":"!ReferenceError|n1","287":"!ReferenceError|n7","288":"!ReferenceError|n3","289":"!ReferenceError|!RangeError","290":"!ReferenceError|n7","291":"!ReferenceError|n7","292":"!ReferenceError|n7","293":"!ReferenceError|n7","294":"!ReferenceError|n7","295":"!ReferenceError|n7","296":"!ReferenceError|n5","297":"!ReferenceError|n3","298":"!ReferenceError|n4","299":"!ReferenceError|n4","300":"!ReferenceError|n4"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
const early_281 = attempt(use_281);
const v281 = 3;
function use_281(): any { return ((a: any = v281) => a)(); }
check(281, [early_281, attempt(use_281)]);
// default-param-unused
const early_282 = attempt(use_282);
const v282 = 3;
function use_282(): any { return ((a: any = v282) => 1)(); }
check(282, [early_282, attempt(use_282)]);
// default-fn
const early_283 = attempt(use_283);
const v283 = named;
function use_283(): any { return ((f: any = v283) => f(3, 4))(); }
check(283, [early_283, attempt(use_283)]);
// default-pattern
const early_284 = attempt(use_284);
const v284 = 3;
function use_284(): any { return (() => { const { a = v284 } = {} as any; return a; })(); }
check(284, [early_284, attempt(use_284)]);
// default-pattern-arr
const early_285 = attempt(use_285);
const v285 = 3;
function use_285(): any { return (() => { const [a = v285] = [] as any[]; return a; })(); }
check(285, [early_285, attempt(use_285)]);
// error-cause
const early_286 = attempt(use_286);
const v286 = { cause: 1 };
function use_286(): any { return new Error("x", v286).cause; }
check(286, [early_286, attempt(use_286)]);
// json-opt
const early_287 = attempt(use_287);
const v287 = 2;
function use_287(): any { return JSON.stringify([1], null, v287).length; }
check(287, [early_287, attempt(use_287)]);
// gen
const early_288 = attempt(use_288);
const v288 = 3;
function use_288(): any { return [...(function* () { yield v288; })()][0]; }
check(288, [early_288, attempt(use_288)]);
// throw
const early_289 = attempt(use_289);
const v289 = new RangeError("m");
function use_289(): any { return (() => { throw v289; })(); }
check(289, [early_289, attempt(use_289)]);
// paren-call
const early_290 = attempt(use_290);
const v290 = named;
function use_290(): any { return (v290)(3, 4); }
check(290, [early_290, attempt(use_290)]);
// seq-call
const early_291 = attempt(use_291);
const v291 = named;
function use_291(): any { return (0, v291)(3, 4); }
check(291, [early_291, attempt(use_291)]);
// tern-call
const early_292 = attempt(use_292);
const v292 = named;
function use_292(): any { return (one ? v292 : id)(3, 4); }
check(292, [early_292, attempt(use_292)]);
// as-call
const early_293 = attempt(use_293);
const v293 = named;
function use_293(): any { return (v293 as any)(3, 4); }
check(293, [early_293, attempt(use_293)]);
// fn-prop
const early_294 = attempt(use_294);
const v294 = { f: named };
function use_294(): any { return v294.f(3, 4); }
check(294, [early_294, attempt(use_294)]);
// fn-prop-spread
const early_295 = attempt(use_295);
const v295 = { f: named };
function use_295(): any { return v295.f(...pair); }
check(295, [early_295, attempt(use_295)]);
// let-set
const early_296 = attempt(use_296);
let v296 = 3;
function use_296(): any { return (v296 = 5); }
check(296, [early_296, attempt(use_296)]);
// let-inc
const early_297 = attempt(use_297);
let v297 = 3;
function use_297(): any { return v297++; }
check(297, [early_297, attempt(use_297)]);
// let-preinc
const early_298 = attempt(use_298);
let v298 = 3;
function use_298(): any { return ++v298; }
check(298, [early_298, attempt(use_298)]);
// let-add
const early_299 = attempt(use_299);
let v299 = 3;
function use_299(): any { return (v299 += 1); }
check(299, [early_299, attempt(use_299)]);
// let-read
const early_300 = attempt(use_300);
let v300 = 3;
function use_300(): any { return v300 + 1; }
check(300, [early_300, attempt(use_300)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
