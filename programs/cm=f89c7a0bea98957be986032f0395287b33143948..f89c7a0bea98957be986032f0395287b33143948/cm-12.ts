import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"221":"!ReferenceError|n2","222":"!ReferenceError|n1","223":"!ReferenceError|n12","224":"!ReferenceError|n12","225":"!ReferenceError|s12","226":"!ReferenceError|s[1]","227":"!ReferenceError|sobject","228":"!ReferenceError|n2","229":"!ReferenceError|n2","230":"!ReferenceError|btrue","231":"!ReferenceError|s[1]","232":"!ReferenceError|n1","233":"!ReferenceError|btrue","234":"!ReferenceError|n0","235":"!ReferenceError|n3","236":"!ReferenceError|sm","237":"!ReferenceError|n3","238":"!ReferenceError|s/c","239":"!ReferenceError|n5","240":"!ReferenceError|n2"};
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
function cm_221(): string[] {
  class Early { m(): any { return v221(1, 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v221 = Math.max;
  return [early, attempt(() => e.m())];
}
check(221, cm_221());
// b-floor
function cm_222(): string[] {
  class Early { m(): any { return v222(1.5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v222 = Math.floor;
  return [early, attempt(() => e.m())];
}
check(222, cm_222());
// b-parseint
function cm_223(): string[] {
  class Early { m(): any { return v223("12"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v223 = parseInt;
  return [early, attempt(() => e.m())];
}
check(223, cm_223());
// b-number
function cm_224(): string[] {
  class Early { m(): any { return v224("12"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v224 = Number;
  return [early, attempt(() => e.m())];
}
check(224, cm_224());
// b-string
function cm_225(): string[] {
  class Early { m(): any { return v225(12); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v225 = String;
  return [early, attempt(() => e.m())];
}
check(225, cm_225());
// b-stringify
function cm_226(): string[] {
  class Early { m(): any { return v226([1]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v226 = JSON.stringify;
  return [early, attempt(() => e.m())];
}
check(226, cm_226());
// b-global
function cm_227(): string[] {
  class Early { m(): any { return typeof v227.Math; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v227 = globalThis;
  return [early, attempt(() => e.m())];
}
check(227, cm_227());
// b-global-max
function cm_228(): string[] {
  class Early { m(): any { return (v228 as any).Math.max(1, 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v228 = globalThis;
  return [early, attempt(() => e.m())];
}
check(228, cm_228());
// b-math
function cm_229(): string[] {
  class Early { m(): any { return v229.max(1, 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v229 = Math;
  return [early, attempt(() => e.m())];
}
check(229, cm_229());
// b-math-pi
function cm_230(): string[] {
  class Early { m(): any { return v230.PI > 3; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v230 = Math;
  return [early, attempt(() => e.m())];
}
check(230, cm_230());
// b-json
function cm_231(): string[] {
  class Early { m(): any { return v231.stringify([1]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v231 = JSON;
  return [early, attempt(() => e.m())];
}
check(231, cm_231());
// b-object
function cm_232(): string[] {
  class Early { m(): any { return v232.keys({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v232 = Object;
  return [early, attempt(() => e.m())];
}
check(232, cm_232());
// b-array
function cm_233(): string[] {
  class Early { m(): any { return v233.isArray([]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v233 = Array;
  return [early, attempt(() => e.m())];
}
check(233, cm_233());
// b-newmap
function cm_234(): string[] {
  class Early { m(): any { return new v234().size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v234 = Map;
  return [early, attempt(() => e.m())];
}
check(234, cm_234());
// b-newarr
function cm_235(): string[] {
  class Early { m(): any { return new v235(3).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v235 = Array;
  return [early, attempt(() => e.m())];
}
check(235, cm_235());
// b-newerr
function cm_236(): string[] {
  class Early { m(): any { return new v236("m").message; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v236 = Error;
  return [early, attempt(() => e.m())];
}
check(236, cm_236());
// b-newu8
function cm_237(): string[] {
  class Early { m(): any { return new v237(3).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v237 = Uint8Array;
  return [early, attempt(() => e.m())];
}
check(237, cm_237());
// b-newurl
function cm_238(): string[] {
  class Early { m(): any { return new v238("http://a.b/c").pathname; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v238 = globalThis.URL;
  return [early, attempt(() => e.m())];
}
check(238, cm_238());
// b-newdate
function cm_239(): string[] {
  class Early { m(): any { return new v239(5).getTime(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v239 = Date;
  return [early, attempt(() => e.m())];
}
check(239, cm_239());
// b-slice
function cm_240(): string[] {
  class Early { m(): any { return v240.call(pair).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v240 = Array.prototype.slice;
  return [early, attempt(() => e.m())];
}
check(240, cm_240());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
