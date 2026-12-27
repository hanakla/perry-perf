import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|n1","222":"!ReferenceError|n1","223":"!ReferenceError|n1","224":"!ReferenceError|n1","225":"!ReferenceError|n1","226":"!ReferenceError|n1","227":"!ReferenceError|n1","228":"!ReferenceError|n1","229":"!ReferenceError|n1","230":"!ReferenceError|n1","231":"!ReferenceError|n1","232":"!ReferenceError|n1","233":"!ReferenceError|n1","234":"!ReferenceError|n1","235":"!ReferenceError|n1","236":"!ReferenceError|n1","237":"!ReferenceError|n1","238":"!ReferenceError|n1","239":"!ReferenceError|n1","240":"!ReferenceError|n1"};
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
function pd_221(q: any = (v221(1, 2)), v221: any = Math.max): any { return q; }
check(221, [attempt(() => (pd_221 as any)()), attempt(() => (pd_221 as any)(1))]);
// b-floor
function pd_222(q: any = (v222(1.5)), v222: any = Math.floor): any { return q; }
check(222, [attempt(() => (pd_222 as any)()), attempt(() => (pd_222 as any)(1))]);
// b-parseint
function pd_223(q: any = (v223("12")), v223: any = parseInt): any { return q; }
check(223, [attempt(() => (pd_223 as any)()), attempt(() => (pd_223 as any)(1))]);
// b-number
function pd_224(q: any = (v224("12")), v224: any = Number): any { return q; }
check(224, [attempt(() => (pd_224 as any)()), attempt(() => (pd_224 as any)(1))]);
// b-string
function pd_225(q: any = (v225(12)), v225: any = String): any { return q; }
check(225, [attempt(() => (pd_225 as any)()), attempt(() => (pd_225 as any)(1))]);
// b-stringify
function pd_226(q: any = (v226([1])), v226: any = JSON.stringify): any { return q; }
check(226, [attempt(() => (pd_226 as any)()), attempt(() => (pd_226 as any)(1))]);
// b-global
function pd_227(q: any = (typeof v227.Math), v227: any = globalThis): any { return q; }
check(227, [attempt(() => (pd_227 as any)()), attempt(() => (pd_227 as any)(1))]);
// b-global-max
function pd_228(q: any = ((v228 as any).Math.max(1, 2)), v228: any = globalThis): any { return q; }
check(228, [attempt(() => (pd_228 as any)()), attempt(() => (pd_228 as any)(1))]);
// b-math
function pd_229(q: any = (v229.max(1, 2)), v229: any = Math): any { return q; }
check(229, [attempt(() => (pd_229 as any)()), attempt(() => (pd_229 as any)(1))]);
// b-math-pi
function pd_230(q: any = (v230.PI > 3), v230: any = Math): any { return q; }
check(230, [attempt(() => (pd_230 as any)()), attempt(() => (pd_230 as any)(1))]);
// b-json
function pd_231(q: any = (v231.stringify([1])), v231: any = JSON): any { return q; }
check(231, [attempt(() => (pd_231 as any)()), attempt(() => (pd_231 as any)(1))]);
// b-object
function pd_232(q: any = (v232.keys({ a: 1 }).length), v232: any = Object): any { return q; }
check(232, [attempt(() => (pd_232 as any)()), attempt(() => (pd_232 as any)(1))]);
// b-array
function pd_233(q: any = (v233.isArray([])), v233: any = Array): any { return q; }
check(233, [attempt(() => (pd_233 as any)()), attempt(() => (pd_233 as any)(1))]);
// b-newmap
function pd_234(q: any = (new v234().size), v234: any = Map): any { return q; }
check(234, [attempt(() => (pd_234 as any)()), attempt(() => (pd_234 as any)(1))]);
// b-newarr
function pd_235(q: any = (new v235(3).length), v235: any = Array): any { return q; }
check(235, [attempt(() => (pd_235 as any)()), attempt(() => (pd_235 as any)(1))]);
// b-newerr
function pd_236(q: any = (new v236("m").message), v236: any = Error): any { return q; }
check(236, [attempt(() => (pd_236 as any)()), attempt(() => (pd_236 as any)(1))]);
// b-newu8
function pd_237(q: any = (new v237(3).length), v237: any = Uint8Array): any { return q; }
check(237, [attempt(() => (pd_237 as any)()), attempt(() => (pd_237 as any)(1))]);
// b-newurl
function pd_238(q: any = (new v238("http://a.b/c").pathname), v238: any = globalThis.URL): any { return q; }
check(238, [attempt(() => (pd_238 as any)()), attempt(() => (pd_238 as any)(1))]);
// b-newdate
function pd_239(q: any = (new v239(5).getTime()), v239: any = Date): any { return q; }
check(239, [attempt(() => (pd_239 as any)()), attempt(() => (pd_239 as any)(1))]);
// b-slice
function pd_240(q: any = (v240.call(pair).length), v240: any = Array.prototype.slice): any { return q; }
check(240, [attempt(() => (pd_240 as any)()), attempt(() => (pd_240 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
