import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError","242":"!ReferenceError|s[object Number]|!ReferenceError","243":"!ReferenceError|sA|!ReferenceError","244":"!ReferenceError|sfunction|!ReferenceError","245":"!ReferenceError|sobject|!ReferenceError","246":"!ReferenceError|ssymbol|!ReferenceError","247":"!ReferenceError|sfunction|!ReferenceError","248":"!ReferenceError|n2|!ReferenceError","249":"!ReferenceError|sfunction|!ReferenceError","250":"!ReferenceError|n3|!ReferenceError","251":"!ReferenceError|n1|!ReferenceError","252":"!ReferenceError|n1|!ReferenceError","253":"!ReferenceError|n1|!ReferenceError","254":"!ReferenceError|n1|!ReferenceError","255":"!ReferenceError|n1|!ReferenceError","256":"!ReferenceError|n1|!ReferenceError","257":"!ReferenceError|n1|!ReferenceError","258":"!ReferenceError|n11|!ReferenceError","259":"!ReferenceError|n5|!ReferenceError","260":"!ReferenceError|uundefined|!ReferenceError"};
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
// b-hop
function* ge_241(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v241 = Object.prototype.hasOwnProperty;
      yield v241.call({ a: 1 }, "a");
      return;
    default:
      yield v241.call({ a: 1 }, "a");
  }
}
function gr_241(at: number): any { const g = ge_241(at); g.next(); return g.next().value; }
check(241, [attempt(() => gr_241(1)), attempt(() => gr_241(0)), attempt(() => gr_241(1))]);
// b-tostr
function* ge_242(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v242 = Object.prototype.toString;
      yield v242.call(1);
      return;
    default:
      yield v242.call(1);
  }
}
function gr_242(at: number): any { const g = ge_242(at); g.next(); return g.next().value; }
check(242, [attempt(() => gr_242(1)), attempt(() => gr_242(0)), attempt(() => gr_242(1))]);
// b-fromcc
function* ge_243(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v243 = String.fromCharCode;
      yield v243(65);
      return;
    default:
      yield v243(65);
  }
}
function gr_243(at: number): any { const g = ge_243(at); g.next(); return g.next().value; }
check(243, [attempt(() => gr_243(1)), attempt(() => gr_243(0)), attempt(() => gr_243(1))]);
// b-log
function* ge_244(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v244 = console;
      yield typeof v244.log;
      return;
    default:
      yield typeof v244.log;
  }
}
function gr_244(at: number): any { const g = ge_244(at); g.next(); return g.next().value; }
check(244, [attempt(() => gr_244(1)), attempt(() => gr_244(0)), attempt(() => gr_244(1))]);
// b-promise
function* ge_245(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v245 = Promise;
      yield typeof v245.resolve(1);
      return;
    default:
      yield typeof v245.resolve(1);
  }
}
function gr_245(at: number): any { const g = ge_245(at); g.next(); return g.next().value; }
check(245, [attempt(() => gr_245(1)), attempt(() => gr_245(0)), attempt(() => gr_245(1))]);
// b-symbol
function* ge_246(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v246 = Symbol;
      yield typeof v246("a");
      return;
    default:
      yield typeof v246("a");
  }
}
function gr_246(at: number): any { const g = ge_246(at); g.next(); return g.next().value; }
check(246, [attempt(() => gr_246(1)), attempt(() => gr_246(0)), attempt(() => gr_246(1))]);
// p-proto-method
function* ge_247(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v247 = Point.prototype;
      yield typeof v247.get;
      return;
    default:
      yield typeof v247.get;
  }
}
function gr_247(at: number): any { const g = ge_247(at); g.next(); return g.next().value; }
check(247, [attempt(() => gr_247(1)), attempt(() => gr_247(0)), attempt(() => gr_247(1))]);
// p-proto-call
function* ge_248(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v248 = Point.prototype.get;
      yield v248.call(point);
      return;
    default:
      yield v248.call(point);
  }
}
function gr_248(at: number): any { const g = ge_248(at); g.next(); return g.next().value; }
check(248, [attempt(() => gr_248(1)), attempt(() => gr_248(0)), attempt(() => gr_248(1))]);
// p-arr-proto
function* ge_249(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v249 = Array.prototype;
      yield typeof v249.map;
      return;
    default:
      yield typeof v249.map;
  }
}
function gr_249(at: number): any { const g = ge_249(at); g.next(); return g.next().value; }
check(249, [attempt(() => gr_249(1)), attempt(() => gr_249(0)), attempt(() => gr_249(1))]);
// pass-id
function* ge_250(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v250 = 3;
      yield id(v250);
      return;
    default:
      yield id(v250);
  }
}
function gr_250(at: number): any { const g = ge_250(at); g.next(); return g.next().value; }
check(250, [attempt(() => gr_250(1)), attempt(() => gr_250(0)), attempt(() => gr_250(1))]);
// pass-ignored
function* ge_251(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v251 = 3;
      yield ignore(v251);
      return;
    default:
      yield ignore(v251);
  }
}
function gr_251(at: number): any { const g = ge_251(at); g.next(); return g.next().value; }
check(251, [attempt(() => gr_251(1)), attempt(() => gr_251(0)), attempt(() => gr_251(1))]);
// pass-ignored-obj
function* ge_252(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v252 = { x: 1 };
      yield ignore(v252);
      return;
    default:
      yield ignore(v252);
  }
}
function gr_252(at: number): any { const g = ge_252(at); g.next(); return g.next().value; }
check(252, [attempt(() => gr_252(1)), attempt(() => gr_252(0)), attempt(() => gr_252(1))]);
// pass-ignored-fn
function* ge_253(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v253 = named;
      yield ignore(v253);
      return;
    default:
      yield ignore(v253);
  }
}
function gr_253(at: number): any { const g = ge_253(at); g.next(); return g.next().value; }
check(253, [attempt(() => gr_253(1)), attempt(() => gr_253(0)), attempt(() => gr_253(1))]);
// pass-ignored-2
function* ge_254(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v254 = 3;
      yield second(v254, 1);
      return;
    default:
      yield second(v254, 1);
  }
}
function gr_254(at: number): any { const g = ge_254(at); g.next(); return g.next().value; }
check(254, [attempt(() => gr_254(1)), attempt(() => gr_254(0)), attempt(() => gr_254(1))]);
// pass-const-arrow
function* ge_255(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v255 = 3;
      yield ignoreArrow(v255);
      return;
    default:
      yield ignoreArrow(v255);
  }
}
function gr_255(at: number): any { const g = ge_255(at); g.next(); return g.next().value; }
check(255, [attempt(() => gr_255(1)), attempt(() => gr_255(0)), attempt(() => gr_255(1))]);
// pass-method
function* ge_256(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v256 = 3;
      yield point.ignore(v256);
      return;
    default:
      yield point.ignore(v256);
  }
}
function gr_256(at: number): any { const g = ge_256(at); g.next(); return g.next().value; }
check(256, [attempt(() => gr_256(1)), attempt(() => gr_256(0)), attempt(() => gr_256(1))]);
// pass-empty
function* ge_257(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v257 = 3;
      yield (empty(v257), 1);
      return;
    default:
      yield (empty(v257), 1);
  }
}
function gr_257(at: number): any { const g = ge_257(at); g.next(); return g.next().value; }
check(257, [attempt(() => gr_257(1)), attempt(() => gr_257(0)), attempt(() => gr_257(1))]);
// pass-default
function* ge_258(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v258 = 3;
      yield defaulted(1, v258);
      return;
    default:
      yield defaulted(1, v258);
  }
}
function gr_258(at: number): any { const g = ge_258(at); g.next(); return g.next().value; }
check(258, [attempt(() => gr_258(1)), attempt(() => gr_258(0)), attempt(() => gr_258(1))]);
// pass-ctor
function* ge_259(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v259 = 3;
      yield new Point(v259).five();
      return;
    default:
      yield new Point(v259).five();
  }
}
function gr_259(at: number): any { const g = ge_259(at); g.next(); return g.next().value; }
check(259, [attempt(() => gr_259(1)), attempt(() => gr_259(0)), attempt(() => gr_259(1))]);
// void
function* ge_260(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v260 = 3;
      yield void v260;
      return;
    default:
      yield void v260;
  }
}
function gr_260(at: number): any { const g = ge_260(at); g.next(); return g.next().value; }
check(260, [attempt(() => gr_260(1)), attempt(() => gr_260(0)), attempt(() => gr_260(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
