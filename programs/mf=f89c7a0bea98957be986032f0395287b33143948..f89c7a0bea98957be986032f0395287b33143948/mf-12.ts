const want: Record<number, string> = {"221":"!ReferenceError|n2","222":"!ReferenceError|n1","223":"!ReferenceError|n12","224":"!ReferenceError|n12","225":"!ReferenceError|s12","226":"!ReferenceError|s[1]","227":"!ReferenceError|sobject","228":"!ReferenceError|n2","229":"!ReferenceError|n2","230":"!ReferenceError|btrue","231":"!ReferenceError|s[1]","232":"!ReferenceError|n1","233":"!ReferenceError|btrue","234":"!ReferenceError|n0","235":"!ReferenceError|n3","236":"!ReferenceError|sm","237":"!ReferenceError|n3","238":"!ReferenceError|s/c","239":"!ReferenceError|n5","240":"!ReferenceError|n2"};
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
// b-max
const early_221 = attempt(use_221);
const v221 = Math.max;
function use_221(): any { return v221(1, 2); }
check(221, [early_221, attempt(use_221)]);
// b-floor
const early_222 = attempt(use_222);
const v222 = Math.floor;
function use_222(): any { return v222(1.5); }
check(222, [early_222, attempt(use_222)]);
// b-parseint
const early_223 = attempt(use_223);
const v223 = parseInt;
function use_223(): any { return v223("12"); }
check(223, [early_223, attempt(use_223)]);
// b-number
const early_224 = attempt(use_224);
const v224 = Number;
function use_224(): any { return v224("12"); }
check(224, [early_224, attempt(use_224)]);
// b-string
const early_225 = attempt(use_225);
const v225 = String;
function use_225(): any { return v225(12); }
check(225, [early_225, attempt(use_225)]);
// b-stringify
const early_226 = attempt(use_226);
const v226 = JSON.stringify;
function use_226(): any { return v226([1]); }
check(226, [early_226, attempt(use_226)]);
// b-global
const early_227 = attempt(use_227);
const v227 = globalThis;
function use_227(): any { return typeof v227.Math; }
check(227, [early_227, attempt(use_227)]);
// b-global-max
const early_228 = attempt(use_228);
const v228 = globalThis;
function use_228(): any { return (v228 as any).Math.max(1, 2); }
check(228, [early_228, attempt(use_228)]);
// b-math
const early_229 = attempt(use_229);
const v229 = Math;
function use_229(): any { return v229.max(1, 2); }
check(229, [early_229, attempt(use_229)]);
// b-math-pi
const early_230 = attempt(use_230);
const v230 = Math;
function use_230(): any { return v230.PI > 3; }
check(230, [early_230, attempt(use_230)]);
// b-json
const early_231 = attempt(use_231);
const v231 = JSON;
function use_231(): any { return v231.stringify([1]); }
check(231, [early_231, attempt(use_231)]);
// b-object
const early_232 = attempt(use_232);
const v232 = Object;
function use_232(): any { return v232.keys({ a: 1 }).length; }
check(232, [early_232, attempt(use_232)]);
// b-array
const early_233 = attempt(use_233);
const v233 = Array;
function use_233(): any { return v233.isArray([]); }
check(233, [early_233, attempt(use_233)]);
// b-newmap
const early_234 = attempt(use_234);
const v234 = Map;
function use_234(): any { return new v234().size; }
check(234, [early_234, attempt(use_234)]);
// b-newarr
const early_235 = attempt(use_235);
const v235 = Array;
function use_235(): any { return new v235(3).length; }
check(235, [early_235, attempt(use_235)]);
// b-newerr
const early_236 = attempt(use_236);
const v236 = Error;
function use_236(): any { return new v236("m").message; }
check(236, [early_236, attempt(use_236)]);
// b-newu8
const early_237 = attempt(use_237);
const v237 = Uint8Array;
function use_237(): any { return new v237(3).length; }
check(237, [early_237, attempt(use_237)]);
// b-newurl
const early_238 = attempt(use_238);
const v238 = globalThis.URL;
function use_238(): any { return new v238("http://a.b/c").pathname; }
check(238, [early_238, attempt(use_238)]);
// b-newdate
const early_239 = attempt(use_239);
const v239 = Date;
function use_239(): any { return new v239(5).getTime(); }
check(239, [early_239, attempt(use_239)]);
// b-slice
const early_240 = attempt(use_240);
const v240 = Array.prototype.slice;
function use_240(): any { return v240.call(pair).length; }
check(240, [early_240, attempt(use_240)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
