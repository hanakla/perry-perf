import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|!ReferenceError|n2|n2","222":"!ReferenceError|!ReferenceError|n1|n1","223":"!ReferenceError|!ReferenceError|n12|n12","224":"!ReferenceError|!ReferenceError|n12|n12","225":"!ReferenceError|!ReferenceError|s12|s12","226":"!ReferenceError|!ReferenceError|s[1]|s[1]","227":"!ReferenceError|!ReferenceError|sobject|sobject","228":"!ReferenceError|!ReferenceError|n2|n2","229":"!ReferenceError|!ReferenceError|n2|n2","230":"!ReferenceError|!ReferenceError|btrue|btrue","231":"!ReferenceError|!ReferenceError|s[1]|s[1]","232":"!ReferenceError|!ReferenceError|n1|n1","233":"!ReferenceError|!ReferenceError|btrue|btrue","234":"!ReferenceError|!ReferenceError|n0|n0","235":"!ReferenceError|!ReferenceError|n3|n3","236":"!ReferenceError|!ReferenceError|sm|sm","237":"!ReferenceError|!ReferenceError|n3|n3","238":"!ReferenceError|!ReferenceError|s/c|s/c","239":"!ReferenceError|!ReferenceError|n5|n5","240":"!ReferenceError|!ReferenceError|n2|n2"};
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
class Mc_221 { m(): any { return v221(1, 2); } static s(): any { return v221(1, 2); } }
const mc_221 = new Mc_221();
const mearly_221 = [attempt(() => mc_221.m()), attempt(() => Mc_221.s())];
const v221 = Math.max;
check(221, [...mearly_221, attempt(() => mc_221.m()), attempt(() => Mc_221.s())]);
// b-floor
class Mc_222 { m(): any { return v222(1.5); } static s(): any { return v222(1.5); } }
const mc_222 = new Mc_222();
const mearly_222 = [attempt(() => mc_222.m()), attempt(() => Mc_222.s())];
const v222 = Math.floor;
check(222, [...mearly_222, attempt(() => mc_222.m()), attempt(() => Mc_222.s())]);
// b-parseint
class Mc_223 { m(): any { return v223("12"); } static s(): any { return v223("12"); } }
const mc_223 = new Mc_223();
const mearly_223 = [attempt(() => mc_223.m()), attempt(() => Mc_223.s())];
const v223 = parseInt;
check(223, [...mearly_223, attempt(() => mc_223.m()), attempt(() => Mc_223.s())]);
// b-number
class Mc_224 { m(): any { return v224("12"); } static s(): any { return v224("12"); } }
const mc_224 = new Mc_224();
const mearly_224 = [attempt(() => mc_224.m()), attempt(() => Mc_224.s())];
const v224 = Number;
check(224, [...mearly_224, attempt(() => mc_224.m()), attempt(() => Mc_224.s())]);
// b-string
class Mc_225 { m(): any { return v225(12); } static s(): any { return v225(12); } }
const mc_225 = new Mc_225();
const mearly_225 = [attempt(() => mc_225.m()), attempt(() => Mc_225.s())];
const v225 = String;
check(225, [...mearly_225, attempt(() => mc_225.m()), attempt(() => Mc_225.s())]);
// b-stringify
class Mc_226 { m(): any { return v226([1]); } static s(): any { return v226([1]); } }
const mc_226 = new Mc_226();
const mearly_226 = [attempt(() => mc_226.m()), attempt(() => Mc_226.s())];
const v226 = JSON.stringify;
check(226, [...mearly_226, attempt(() => mc_226.m()), attempt(() => Mc_226.s())]);
// b-global
class Mc_227 { m(): any { return typeof v227.Math; } static s(): any { return typeof v227.Math; } }
const mc_227 = new Mc_227();
const mearly_227 = [attempt(() => mc_227.m()), attempt(() => Mc_227.s())];
const v227 = globalThis;
check(227, [...mearly_227, attempt(() => mc_227.m()), attempt(() => Mc_227.s())]);
// b-global-max
class Mc_228 { m(): any { return (v228 as any).Math.max(1, 2); } static s(): any { return (v228 as any).Math.max(1, 2); } }
const mc_228 = new Mc_228();
const mearly_228 = [attempt(() => mc_228.m()), attempt(() => Mc_228.s())];
const v228 = globalThis;
check(228, [...mearly_228, attempt(() => mc_228.m()), attempt(() => Mc_228.s())]);
// b-math
class Mc_229 { m(): any { return v229.max(1, 2); } static s(): any { return v229.max(1, 2); } }
const mc_229 = new Mc_229();
const mearly_229 = [attempt(() => mc_229.m()), attempt(() => Mc_229.s())];
const v229 = Math;
check(229, [...mearly_229, attempt(() => mc_229.m()), attempt(() => Mc_229.s())]);
// b-math-pi
class Mc_230 { m(): any { return v230.PI > 3; } static s(): any { return v230.PI > 3; } }
const mc_230 = new Mc_230();
const mearly_230 = [attempt(() => mc_230.m()), attempt(() => Mc_230.s())];
const v230 = Math;
check(230, [...mearly_230, attempt(() => mc_230.m()), attempt(() => Mc_230.s())]);
// b-json
class Mc_231 { m(): any { return v231.stringify([1]); } static s(): any { return v231.stringify([1]); } }
const mc_231 = new Mc_231();
const mearly_231 = [attempt(() => mc_231.m()), attempt(() => Mc_231.s())];
const v231 = JSON;
check(231, [...mearly_231, attempt(() => mc_231.m()), attempt(() => Mc_231.s())]);
// b-object
class Mc_232 { m(): any { return v232.keys({ a: 1 }).length; } static s(): any { return v232.keys({ a: 1 }).length; } }
const mc_232 = new Mc_232();
const mearly_232 = [attempt(() => mc_232.m()), attempt(() => Mc_232.s())];
const v232 = Object;
check(232, [...mearly_232, attempt(() => mc_232.m()), attempt(() => Mc_232.s())]);
// b-array
class Mc_233 { m(): any { return v233.isArray([]); } static s(): any { return v233.isArray([]); } }
const mc_233 = new Mc_233();
const mearly_233 = [attempt(() => mc_233.m()), attempt(() => Mc_233.s())];
const v233 = Array;
check(233, [...mearly_233, attempt(() => mc_233.m()), attempt(() => Mc_233.s())]);
// b-newmap
class Mc_234 { m(): any { return new v234().size; } static s(): any { return new v234().size; } }
const mc_234 = new Mc_234();
const mearly_234 = [attempt(() => mc_234.m()), attempt(() => Mc_234.s())];
const v234 = Map;
check(234, [...mearly_234, attempt(() => mc_234.m()), attempt(() => Mc_234.s())]);
// b-newarr
class Mc_235 { m(): any { return new v235(3).length; } static s(): any { return new v235(3).length; } }
const mc_235 = new Mc_235();
const mearly_235 = [attempt(() => mc_235.m()), attempt(() => Mc_235.s())];
const v235 = Array;
check(235, [...mearly_235, attempt(() => mc_235.m()), attempt(() => Mc_235.s())]);
// b-newerr
class Mc_236 { m(): any { return new v236("m").message; } static s(): any { return new v236("m").message; } }
const mc_236 = new Mc_236();
const mearly_236 = [attempt(() => mc_236.m()), attempt(() => Mc_236.s())];
const v236 = Error;
check(236, [...mearly_236, attempt(() => mc_236.m()), attempt(() => Mc_236.s())]);
// b-newu8
class Mc_237 { m(): any { return new v237(3).length; } static s(): any { return new v237(3).length; } }
const mc_237 = new Mc_237();
const mearly_237 = [attempt(() => mc_237.m()), attempt(() => Mc_237.s())];
const v237 = Uint8Array;
check(237, [...mearly_237, attempt(() => mc_237.m()), attempt(() => Mc_237.s())]);
// b-newurl
class Mc_238 { m(): any { return new v238("http://a.b/c").pathname; } static s(): any { return new v238("http://a.b/c").pathname; } }
const mc_238 = new Mc_238();
const mearly_238 = [attempt(() => mc_238.m()), attempt(() => Mc_238.s())];
const v238 = globalThis.URL;
check(238, [...mearly_238, attempt(() => mc_238.m()), attempt(() => Mc_238.s())]);
// b-newdate
class Mc_239 { m(): any { return new v239(5).getTime(); } static s(): any { return new v239(5).getTime(); } }
const mc_239 = new Mc_239();
const mearly_239 = [attempt(() => mc_239.m()), attempt(() => Mc_239.s())];
const v239 = Date;
check(239, [...mearly_239, attempt(() => mc_239.m()), attempt(() => Mc_239.s())]);
// b-slice
class Mc_240 { m(): any { return v240.call(pair).length; } static s(): any { return v240.call(pair).length; } }
const mc_240 = new Mc_240();
const mearly_240 = [attempt(() => mc_240.m()), attempt(() => Mc_240.s())];
const v240 = Array.prototype.slice;
check(240, [...mearly_240, attempt(() => mc_240.m()), attempt(() => Mc_240.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
