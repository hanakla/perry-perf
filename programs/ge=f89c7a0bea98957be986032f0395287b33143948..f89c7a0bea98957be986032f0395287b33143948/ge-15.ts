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
function* ge_281(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v281 = 3;
      yield ((a: any = v281) => a)();
      return;
    default:
      yield ((a: any = v281) => a)();
  }
}
function gr_281(at: number): any { const g = ge_281(at); g.next(); return g.next().value; }
check(281, [attempt(() => gr_281(1)), attempt(() => gr_281(0)), attempt(() => gr_281(1))]);
// default-param-unused
function* ge_282(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v282 = 3;
      yield ((a: any = v282) => 1)();
      return;
    default:
      yield ((a: any = v282) => 1)();
  }
}
function gr_282(at: number): any { const g = ge_282(at); g.next(); return g.next().value; }
check(282, [attempt(() => gr_282(1)), attempt(() => gr_282(0)), attempt(() => gr_282(1))]);
// default-fn
function* ge_283(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v283 = named;
      yield ((f: any = v283) => f(3, 4))();
      return;
    default:
      yield ((f: any = v283) => f(3, 4))();
  }
}
function gr_283(at: number): any { const g = ge_283(at); g.next(); return g.next().value; }
check(283, [attempt(() => gr_283(1)), attempt(() => gr_283(0)), attempt(() => gr_283(1))]);
// default-pattern
function* ge_284(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v284 = 3;
      yield (() => { const { a = v284 } = {} as any; return a; })();
      return;
    default:
      yield (() => { const { a = v284 } = {} as any; return a; })();
  }
}
function gr_284(at: number): any { const g = ge_284(at); g.next(); return g.next().value; }
check(284, [attempt(() => gr_284(1)), attempt(() => gr_284(0)), attempt(() => gr_284(1))]);
// default-pattern-arr
function* ge_285(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v285 = 3;
      yield (() => { const [a = v285] = [] as any[]; return a; })();
      return;
    default:
      yield (() => { const [a = v285] = [] as any[]; return a; })();
  }
}
function gr_285(at: number): any { const g = ge_285(at); g.next(); return g.next().value; }
check(285, [attempt(() => gr_285(1)), attempt(() => gr_285(0)), attempt(() => gr_285(1))]);
// error-cause
function* ge_286(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v286 = { cause: 1 };
      yield new Error("x", v286).cause;
      return;
    default:
      yield new Error("x", v286).cause;
  }
}
function gr_286(at: number): any { const g = ge_286(at); g.next(); return g.next().value; }
check(286, [attempt(() => gr_286(1)), attempt(() => gr_286(0)), attempt(() => gr_286(1))]);
// json-opt
function* ge_287(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v287 = 2;
      yield JSON.stringify([1], null, v287).length;
      return;
    default:
      yield JSON.stringify([1], null, v287).length;
  }
}
function gr_287(at: number): any { const g = ge_287(at); g.next(); return g.next().value; }
check(287, [attempt(() => gr_287(1)), attempt(() => gr_287(0)), attempt(() => gr_287(1))]);
// gen
function* ge_288(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v288 = 3;
      yield [...(function* () { yield v288; })()][0];
      return;
    default:
      yield [...(function* () { yield v288; })()][0];
  }
}
function gr_288(at: number): any { const g = ge_288(at); g.next(); return g.next().value; }
check(288, [attempt(() => gr_288(1)), attempt(() => gr_288(0)), attempt(() => gr_288(1))]);
// throw
function* ge_289(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v289 = new RangeError("m");
      yield (() => { throw v289; })();
      return;
    default:
      yield (() => { throw v289; })();
  }
}
function gr_289(at: number): any { const g = ge_289(at); g.next(); return g.next().value; }
check(289, [attempt(() => gr_289(1)), attempt(() => gr_289(0)), attempt(() => gr_289(1))]);
// paren-call
function* ge_290(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v290 = named;
      yield (v290)(3, 4);
      return;
    default:
      yield (v290)(3, 4);
  }
}
function gr_290(at: number): any { const g = ge_290(at); g.next(); return g.next().value; }
check(290, [attempt(() => gr_290(1)), attempt(() => gr_290(0)), attempt(() => gr_290(1))]);
// seq-call
function* ge_291(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v291 = named;
      yield (0, v291)(3, 4);
      return;
    default:
      yield (0, v291)(3, 4);
  }
}
function gr_291(at: number): any { const g = ge_291(at); g.next(); return g.next().value; }
check(291, [attempt(() => gr_291(1)), attempt(() => gr_291(0)), attempt(() => gr_291(1))]);
// tern-call
function* ge_292(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v292 = named;
      yield (one ? v292 : id)(3, 4);
      return;
    default:
      yield (one ? v292 : id)(3, 4);
  }
}
function gr_292(at: number): any { const g = ge_292(at); g.next(); return g.next().value; }
check(292, [attempt(() => gr_292(1)), attempt(() => gr_292(0)), attempt(() => gr_292(1))]);
// as-call
function* ge_293(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v293 = named;
      yield (v293 as any)(3, 4);
      return;
    default:
      yield (v293 as any)(3, 4);
  }
}
function gr_293(at: number): any { const g = ge_293(at); g.next(); return g.next().value; }
check(293, [attempt(() => gr_293(1)), attempt(() => gr_293(0)), attempt(() => gr_293(1))]);
// fn-prop
function* ge_294(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v294 = { f: named };
      yield v294.f(3, 4);
      return;
    default:
      yield v294.f(3, 4);
  }
}
function gr_294(at: number): any { const g = ge_294(at); g.next(); return g.next().value; }
check(294, [attempt(() => gr_294(1)), attempt(() => gr_294(0)), attempt(() => gr_294(1))]);
// fn-prop-spread
function* ge_295(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v295 = { f: named };
      yield v295.f(...pair);
      return;
    default:
      yield v295.f(...pair);
  }
}
function gr_295(at: number): any { const g = ge_295(at); g.next(); return g.next().value; }
check(295, [attempt(() => gr_295(1)), attempt(() => gr_295(0)), attempt(() => gr_295(1))]);
// let-set
function* ge_296(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v296 = 3;
      yield (v296 = 5);
      return;
    default:
      yield (v296 = 5);
  }
}
function gr_296(at: number): any { const g = ge_296(at); g.next(); return g.next().value; }
check(296, [attempt(() => gr_296(1)), attempt(() => gr_296(0)), attempt(() => gr_296(1))]);
// let-inc
function* ge_297(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v297 = 3;
      yield v297++;
      return;
    default:
      yield v297++;
  }
}
function gr_297(at: number): any { const g = ge_297(at); g.next(); return g.next().value; }
check(297, [attempt(() => gr_297(1)), attempt(() => gr_297(0)), attempt(() => gr_297(1))]);
// let-preinc
function* ge_298(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v298 = 3;
      yield ++v298;
      return;
    default:
      yield ++v298;
  }
}
function gr_298(at: number): any { const g = ge_298(at); g.next(); return g.next().value; }
check(298, [attempt(() => gr_298(1)), attempt(() => gr_298(0)), attempt(() => gr_298(1))]);
// let-add
function* ge_299(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v299 = 3;
      yield (v299 += 1);
      return;
    default:
      yield (v299 += 1);
  }
}
function gr_299(at: number): any { const g = ge_299(at); g.next(); return g.next().value; }
check(299, [attempt(() => gr_299(1)), attempt(() => gr_299(0)), attempt(() => gr_299(1))]);
// let-read
function* ge_300(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v300 = 3;
      yield v300 + 1;
      return;
    default:
      yield v300 + 1;
  }
}
function gr_300(at: number): any { const g = ge_300(at); g.next(); return g.next().value; }
check(300, [attempt(() => gr_300(1)), attempt(() => gr_300(0)), attempt(() => gr_300(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
