import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError","222":"!ReferenceError|n1|!ReferenceError","223":"!ReferenceError|n12|!ReferenceError","224":"!ReferenceError|n12|!ReferenceError","225":"!ReferenceError|s12|!ReferenceError","226":"!ReferenceError|s[1]|!ReferenceError","227":"!ReferenceError|sobject|!ReferenceError","228":"!ReferenceError|n2|!ReferenceError","229":"!ReferenceError|n2|!ReferenceError","230":"!ReferenceError|btrue|!ReferenceError","231":"!ReferenceError|s[1]|!ReferenceError","232":"!ReferenceError|n1|!ReferenceError","233":"!ReferenceError|btrue|!ReferenceError","234":"!ReferenceError|n0|!ReferenceError","235":"!ReferenceError|n3|!ReferenceError","236":"!ReferenceError|sm|!ReferenceError","237":"!ReferenceError|n3|!ReferenceError","238":"!ReferenceError|s/c|!ReferenceError","239":"!ReferenceError|n5|!ReferenceError","240":"!ReferenceError|n2|!ReferenceError"};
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
// b-max
function* ge_221(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v221 = Math.max;
      yield v221(1, 2);
      return;
    default:
      yield v221(1, 2);
  }
}
function gr_221(at: number): any { const g = ge_221(at); g.next(); return g.next().value; }
check(221, [attempt(() => gr_221(1)), attempt(() => gr_221(0)), attempt(() => gr_221(1))]);
// b-floor
function* ge_222(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v222 = Math.floor;
      yield v222(1.5);
      return;
    default:
      yield v222(1.5);
  }
}
function gr_222(at: number): any { const g = ge_222(at); g.next(); return g.next().value; }
check(222, [attempt(() => gr_222(1)), attempt(() => gr_222(0)), attempt(() => gr_222(1))]);
// b-parseint
function* ge_223(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v223 = parseInt;
      yield v223("12");
      return;
    default:
      yield v223("12");
  }
}
function gr_223(at: number): any { const g = ge_223(at); g.next(); return g.next().value; }
check(223, [attempt(() => gr_223(1)), attempt(() => gr_223(0)), attempt(() => gr_223(1))]);
// b-number
function* ge_224(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v224 = Number;
      yield v224("12");
      return;
    default:
      yield v224("12");
  }
}
function gr_224(at: number): any { const g = ge_224(at); g.next(); return g.next().value; }
check(224, [attempt(() => gr_224(1)), attempt(() => gr_224(0)), attempt(() => gr_224(1))]);
// b-string
function* ge_225(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v225 = String;
      yield v225(12);
      return;
    default:
      yield v225(12);
  }
}
function gr_225(at: number): any { const g = ge_225(at); g.next(); return g.next().value; }
check(225, [attempt(() => gr_225(1)), attempt(() => gr_225(0)), attempt(() => gr_225(1))]);
// b-stringify
function* ge_226(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v226 = JSON.stringify;
      yield v226([1]);
      return;
    default:
      yield v226([1]);
  }
}
function gr_226(at: number): any { const g = ge_226(at); g.next(); return g.next().value; }
check(226, [attempt(() => gr_226(1)), attempt(() => gr_226(0)), attempt(() => gr_226(1))]);
// b-global
function* ge_227(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v227 = globalThis;
      yield typeof v227.Math;
      return;
    default:
      yield typeof v227.Math;
  }
}
function gr_227(at: number): any { const g = ge_227(at); g.next(); return g.next().value; }
check(227, [attempt(() => gr_227(1)), attempt(() => gr_227(0)), attempt(() => gr_227(1))]);
// b-global-max
function* ge_228(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v228 = globalThis;
      yield (v228 as any).Math.max(1, 2);
      return;
    default:
      yield (v228 as any).Math.max(1, 2);
  }
}
function gr_228(at: number): any { const g = ge_228(at); g.next(); return g.next().value; }
check(228, [attempt(() => gr_228(1)), attempt(() => gr_228(0)), attempt(() => gr_228(1))]);
// b-math
function* ge_229(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v229 = Math;
      yield v229.max(1, 2);
      return;
    default:
      yield v229.max(1, 2);
  }
}
function gr_229(at: number): any { const g = ge_229(at); g.next(); return g.next().value; }
check(229, [attempt(() => gr_229(1)), attempt(() => gr_229(0)), attempt(() => gr_229(1))]);
// b-math-pi
function* ge_230(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v230 = Math;
      yield v230.PI > 3;
      return;
    default:
      yield v230.PI > 3;
  }
}
function gr_230(at: number): any { const g = ge_230(at); g.next(); return g.next().value; }
check(230, [attempt(() => gr_230(1)), attempt(() => gr_230(0)), attempt(() => gr_230(1))]);
// b-json
function* ge_231(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v231 = JSON;
      yield v231.stringify([1]);
      return;
    default:
      yield v231.stringify([1]);
  }
}
function gr_231(at: number): any { const g = ge_231(at); g.next(); return g.next().value; }
check(231, [attempt(() => gr_231(1)), attempt(() => gr_231(0)), attempt(() => gr_231(1))]);
// b-object
function* ge_232(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v232 = Object;
      yield v232.keys({ a: 1 }).length;
      return;
    default:
      yield v232.keys({ a: 1 }).length;
  }
}
function gr_232(at: number): any { const g = ge_232(at); g.next(); return g.next().value; }
check(232, [attempt(() => gr_232(1)), attempt(() => gr_232(0)), attempt(() => gr_232(1))]);
// b-array
function* ge_233(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v233 = Array;
      yield v233.isArray([]);
      return;
    default:
      yield v233.isArray([]);
  }
}
function gr_233(at: number): any { const g = ge_233(at); g.next(); return g.next().value; }
check(233, [attempt(() => gr_233(1)), attempt(() => gr_233(0)), attempt(() => gr_233(1))]);
// b-newmap
function* ge_234(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v234 = Map;
      yield new v234().size;
      return;
    default:
      yield new v234().size;
  }
}
function gr_234(at: number): any { const g = ge_234(at); g.next(); return g.next().value; }
check(234, [attempt(() => gr_234(1)), attempt(() => gr_234(0)), attempt(() => gr_234(1))]);
// b-newarr
function* ge_235(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v235 = Array;
      yield new v235(3).length;
      return;
    default:
      yield new v235(3).length;
  }
}
function gr_235(at: number): any { const g = ge_235(at); g.next(); return g.next().value; }
check(235, [attempt(() => gr_235(1)), attempt(() => gr_235(0)), attempt(() => gr_235(1))]);
// b-newerr
function* ge_236(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v236 = Error;
      yield new v236("m").message;
      return;
    default:
      yield new v236("m").message;
  }
}
function gr_236(at: number): any { const g = ge_236(at); g.next(); return g.next().value; }
check(236, [attempt(() => gr_236(1)), attempt(() => gr_236(0)), attempt(() => gr_236(1))]);
// b-newu8
function* ge_237(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v237 = Uint8Array;
      yield new v237(3).length;
      return;
    default:
      yield new v237(3).length;
  }
}
function gr_237(at: number): any { const g = ge_237(at); g.next(); return g.next().value; }
check(237, [attempt(() => gr_237(1)), attempt(() => gr_237(0)), attempt(() => gr_237(1))]);
// b-newurl
function* ge_238(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v238 = globalThis.URL;
      yield new v238("http://a.b/c").pathname;
      return;
    default:
      yield new v238("http://a.b/c").pathname;
  }
}
function gr_238(at: number): any { const g = ge_238(at); g.next(); return g.next().value; }
check(238, [attempt(() => gr_238(1)), attempt(() => gr_238(0)), attempt(() => gr_238(1))]);
// b-newdate
function* ge_239(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v239 = Date;
      yield new v239(5).getTime();
      return;
    default:
      yield new v239(5).getTime();
  }
}
function gr_239(at: number): any { const g = ge_239(at); g.next(); return g.next().value; }
check(239, [attempt(() => gr_239(1)), attempt(() => gr_239(0)), attempt(() => gr_239(1))]);
// b-slice
function* ge_240(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v240 = Array.prototype.slice;
      yield v240.call(pair).length;
      return;
    default:
      yield v240.call(pair).length;
  }
}
function gr_240(at: number): any { const g = ge_240(at); g.next(); return g.next().value; }
check(240, [attempt(() => gr_240(1)), attempt(() => gr_240(0)), attempt(() => gr_240(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
