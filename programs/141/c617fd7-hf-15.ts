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
function hf_281(): string[] {
  const early = attempt(use);
  const v281 = 3;
  function use(): any { return ((a: any = v281) => a)(); }
  return [early, attempt(use)];
}
check(281, hf_281());
// default-param-unused
function hf_282(): string[] {
  const early = attempt(use);
  const v282 = 3;
  function use(): any { return ((a: any = v282) => 1)(); }
  return [early, attempt(use)];
}
check(282, hf_282());
// default-fn
function hf_283(): string[] {
  const early = attempt(use);
  const v283 = named;
  function use(): any { return ((f: any = v283) => f(3, 4))(); }
  return [early, attempt(use)];
}
check(283, hf_283());
// default-pattern
function hf_284(): string[] {
  const early = attempt(use);
  const v284 = 3;
  function use(): any { return (() => { const { a = v284 } = {} as any; return a; })(); }
  return [early, attempt(use)];
}
check(284, hf_284());
// default-pattern-arr
function hf_285(): string[] {
  const early = attempt(use);
  const v285 = 3;
  function use(): any { return (() => { const [a = v285] = [] as any[]; return a; })(); }
  return [early, attempt(use)];
}
check(285, hf_285());
// error-cause
function hf_286(): string[] {
  const early = attempt(use);
  const v286 = { cause: 1 };
  function use(): any { return new Error("x", v286).cause; }
  return [early, attempt(use)];
}
check(286, hf_286());
// json-opt
function hf_287(): string[] {
  const early = attempt(use);
  const v287 = 2;
  function use(): any { return JSON.stringify([1], null, v287).length; }
  return [early, attempt(use)];
}
check(287, hf_287());
// gen
function hf_288(): string[] {
  const early = attempt(use);
  const v288 = 3;
  function use(): any { return [...(function* () { yield v288; })()][0]; }
  return [early, attempt(use)];
}
check(288, hf_288());
// throw
function hf_289(): string[] {
  const early = attempt(use);
  const v289 = new RangeError("m");
  function use(): any { return (() => { throw v289; })(); }
  return [early, attempt(use)];
}
check(289, hf_289());
// paren-call
function hf_290(): string[] {
  const early = attempt(use);
  const v290 = named;
  function use(): any { return (v290)(3, 4); }
  return [early, attempt(use)];
}
check(290, hf_290());
// seq-call
function hf_291(): string[] {
  const early = attempt(use);
  const v291 = named;
  function use(): any { return (0, v291)(3, 4); }
  return [early, attempt(use)];
}
check(291, hf_291());
// tern-call
function hf_292(): string[] {
  const early = attempt(use);
  const v292 = named;
  function use(): any { return (one ? v292 : id)(3, 4); }
  return [early, attempt(use)];
}
check(292, hf_292());
// as-call
function hf_293(): string[] {
  const early = attempt(use);
  const v293 = named;
  function use(): any { return (v293 as any)(3, 4); }
  return [early, attempt(use)];
}
check(293, hf_293());
// fn-prop
function hf_294(): string[] {
  const early = attempt(use);
  const v294 = { f: named };
  function use(): any { return v294.f(3, 4); }
  return [early, attempt(use)];
}
check(294, hf_294());
// fn-prop-spread
function hf_295(): string[] {
  const early = attempt(use);
  const v295 = { f: named };
  function use(): any { return v295.f(...pair); }
  return [early, attempt(use)];
}
check(295, hf_295());
// let-set
function hf_296(): string[] {
  const early = attempt(use);
  let v296 = 3;
  function use(): any { return (v296 = 5); }
  return [early, attempt(use)];
}
check(296, hf_296());
// let-inc
function hf_297(): string[] {
  const early = attempt(use);
  let v297 = 3;
  function use(): any { return v297++; }
  return [early, attempt(use)];
}
check(297, hf_297());
// let-preinc
function hf_298(): string[] {
  const early = attempt(use);
  let v298 = 3;
  function use(): any { return ++v298; }
  return [early, attempt(use)];
}
check(298, hf_298());
// let-add
function hf_299(): string[] {
  const early = attempt(use);
  let v299 = 3;
  function use(): any { return (v299 += 1); }
  return [early, attempt(use)];
}
check(299, hf_299());
// let-read
function hf_300(): string[] {
  const early = attempt(use);
  let v300 = 3;
  function use(): any { return v300 + 1; }
  return [early, attempt(use)];
}
check(300, hf_300());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
