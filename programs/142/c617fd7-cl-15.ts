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
function cl_281(): string[] {
  const f = (): any => ((a: any = v281) => a)();
  const early = attempt(f);
  const v281 = 3;
  return [early, attempt(f)];
}
check(281, cl_281());
// default-param-unused
function cl_282(): string[] {
  const f = (): any => ((a: any = v282) => 1)();
  const early = attempt(f);
  const v282 = 3;
  return [early, attempt(f)];
}
check(282, cl_282());
// default-fn
function cl_283(): string[] {
  const f = (): any => ((f: any = v283) => f(3, 4))();
  const early = attempt(f);
  const v283 = named;
  return [early, attempt(f)];
}
check(283, cl_283());
// default-pattern
function cl_284(): string[] {
  const f = (): any => (() => { const { a = v284 } = {} as any; return a; })();
  const early = attempt(f);
  const v284 = 3;
  return [early, attempt(f)];
}
check(284, cl_284());
// default-pattern-arr
function cl_285(): string[] {
  const f = (): any => (() => { const [a = v285] = [] as any[]; return a; })();
  const early = attempt(f);
  const v285 = 3;
  return [early, attempt(f)];
}
check(285, cl_285());
// error-cause
function cl_286(): string[] {
  const f = (): any => new Error("x", v286).cause;
  const early = attempt(f);
  const v286 = { cause: 1 };
  return [early, attempt(f)];
}
check(286, cl_286());
// json-opt
function cl_287(): string[] {
  const f = (): any => JSON.stringify([1], null, v287).length;
  const early = attempt(f);
  const v287 = 2;
  return [early, attempt(f)];
}
check(287, cl_287());
// gen
function cl_288(): string[] {
  const f = (): any => [...(function* () { yield v288; })()][0];
  const early = attempt(f);
  const v288 = 3;
  return [early, attempt(f)];
}
check(288, cl_288());
// throw
function cl_289(): string[] {
  const f = (): any => (() => { throw v289; })();
  const early = attempt(f);
  const v289 = new RangeError("m");
  return [early, attempt(f)];
}
check(289, cl_289());
// paren-call
function cl_290(): string[] {
  const f = (): any => (v290)(3, 4);
  const early = attempt(f);
  const v290 = named;
  return [early, attempt(f)];
}
check(290, cl_290());
// seq-call
function cl_291(): string[] {
  const f = (): any => (0, v291)(3, 4);
  const early = attempt(f);
  const v291 = named;
  return [early, attempt(f)];
}
check(291, cl_291());
// tern-call
function cl_292(): string[] {
  const f = (): any => (one ? v292 : id)(3, 4);
  const early = attempt(f);
  const v292 = named;
  return [early, attempt(f)];
}
check(292, cl_292());
// as-call
function cl_293(): string[] {
  const f = (): any => (v293 as any)(3, 4);
  const early = attempt(f);
  const v293 = named;
  return [early, attempt(f)];
}
check(293, cl_293());
// fn-prop
function cl_294(): string[] {
  const f = (): any => v294.f(3, 4);
  const early = attempt(f);
  const v294 = { f: named };
  return [early, attempt(f)];
}
check(294, cl_294());
// fn-prop-spread
function cl_295(): string[] {
  const f = (): any => v295.f(...pair);
  const early = attempt(f);
  const v295 = { f: named };
  return [early, attempt(f)];
}
check(295, cl_295());
// let-set
function cl_296(): string[] {
  const f = (): any => (v296 = 5);
  const early = attempt(f);
  let v296 = 3;
  return [early, attempt(f)];
}
check(296, cl_296());
// let-inc
function cl_297(): string[] {
  const f = (): any => v297++;
  const early = attempt(f);
  let v297 = 3;
  return [early, attempt(f)];
}
check(297, cl_297());
// let-preinc
function cl_298(): string[] {
  const f = (): any => ++v298;
  const early = attempt(f);
  let v298 = 3;
  return [early, attempt(f)];
}
check(298, cl_298());
// let-add
function cl_299(): string[] {
  const f = (): any => (v299 += 1);
  const early = attempt(f);
  let v299 = 3;
  return [early, attempt(f)];
}
check(299, cl_299());
// let-read
function cl_300(): string[] {
  const f = (): any => v300 + 1;
  const early = attempt(f);
  let v300 = 3;
  return [early, attempt(f)];
}
check(300, cl_300());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
