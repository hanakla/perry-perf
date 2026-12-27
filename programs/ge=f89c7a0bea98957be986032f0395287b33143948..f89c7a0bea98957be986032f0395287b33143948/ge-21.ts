import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|n2|!ReferenceError","402":"!ReferenceError|n0|!ReferenceError","403":"!ReferenceError|uundefined|!ReferenceError","404":"!ReferenceError|n7|!ReferenceError","405":"!ReferenceError|n7|!ReferenceError","406":"!ReferenceError|btrue|!ReferenceError","407":"!ReferenceError|saz|!ReferenceError","408":"!ReferenceError|sobject|!ReferenceError","409":"!ReferenceError|sobject|!ReferenceError","410":"!ReferenceError|n3|!ReferenceError","411":"!ReferenceError|sobject|!ReferenceError"};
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
// c-arrow-in
function* ge_401(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v401 = named;
      yield [1].map((x) => v401(x, 1))[0];
      return;
    default:
      yield [1].map((x) => v401(x, 1))[0];
  }
}
function gr_401(at: number): any { const g = ge_401(at); g.next(); return g.next().value; }
check(401, [attempt(() => gr_401(1)), attempt(() => gr_401(0)), attempt(() => gr_401(1))]);
// c-noargs
function* ge_402(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v402 = counting;
      yield v402();
      return;
    default:
      yield v402();
  }
}
function gr_402(at: number): any { const g = ge_402(at); g.next(); return g.next().value; }
check(402, [attempt(() => gr_402(1)), attempt(() => gr_402(0)), attempt(() => gr_402(1))]);
// c-void
function* ge_403(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v403 = empty;
      yield v403(1);
      return;
    default:
      yield v403(1);
  }
}
function gr_403(at: number): any { const g = ge_403(at); g.next(); return g.next().value; }
check(403, [attempt(() => gr_403(1)), attempt(() => gr_403(0)), attempt(() => gr_403(1))]);
// c-let
function* ge_404(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      let v404 = named;
      yield v404(3, 4);
      return;
    default:
      yield v404(3, 4);
  }
}
function gr_404(at: number): any { const g = ge_404(at); g.next(); return g.next().value; }
check(404, [attempt(() => gr_404(1)), attempt(() => gr_404(0)), attempt(() => gr_404(1))]);
// c-paramtype
function* ge_405(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v405 = typedAdd;
      yield v405(3, 4);
      return;
    default:
      yield v405(3, 4);
  }
}
function gr_405(at: number): any { const g = ge_405(at); g.next(); return g.next().value; }
check(405, [attempt(() => gr_405(1)), attempt(() => gr_405(0)), attempt(() => gr_405(1))]);
// c-typed-bool
function* ge_406(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v406 = typedLess;
      yield v406(3, 4);
      return;
    default:
      yield v406(3, 4);
  }
}
function gr_406(at: number): any { const g = ge_406(at); g.next(); return g.next().value; }
check(406, [attempt(() => gr_406(1)), attempt(() => gr_406(0)), attempt(() => gr_406(1))]);
// c-typed-str
function* ge_407(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v407 = typedStr;
      yield v407("a");
      return;
    default:
      yield v407("a");
  }
}
function gr_407(at: number): any { const g = ge_407(at); g.next(); return g.next().value; }
check(407, [attempt(() => gr_407(1)), attempt(() => gr_407(0)), attempt(() => gr_407(1))]);
// c-gen
function* ge_408(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v408 = genFn;
      yield typeof v408();
      return;
    default:
      yield typeof v408();
  }
}
function gr_408(at: number): any { const g = ge_408(at); g.next(); return g.next().value; }
check(408, [attempt(() => gr_408(1)), attempt(() => gr_408(0)), attempt(() => gr_408(1))]);
// c-async
function* ge_409(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v409 = asyncFn;
      yield typeof v409();
      return;
    default:
      yield typeof v409();
  }
}
function gr_409(at: number): any { const g = ge_409(at); g.next(); return g.next().value; }
check(409, [attempt(() => gr_409(1)), attempt(() => gr_409(0)), attempt(() => gr_409(1))]);
// c-tag-member
function* ge_410(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v410 = { t: tagger };
      yield v410.t`a${1}b`;
      return;
    default:
      yield v410.t`a${1}b`;
  }
}
function gr_410(at: number): any { const g = ge_410(at); g.next(); return g.next().value; }
check(410, [attempt(() => gr_410(1)), attempt(() => gr_410(0)), attempt(() => gr_410(1))]);
// c-new-fn
function* ge_411(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v411 = OldPoint;
      yield typeof new (v411 as any)(1);
      return;
    default:
      yield typeof new (v411 as any)(1);
  }
}
function gr_411(at: number): any { const g = ge_411(at); g.next(); return g.next().value; }
check(411, [attempt(() => gr_411(1)), attempt(() => gr_411(0)), attempt(() => gr_411(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
