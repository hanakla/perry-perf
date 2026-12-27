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
function hf_221(): string[] {
  const early = attempt(use);
  const v221 = Math.max;
  function use(): any { return v221(1, 2); }
  return [early, attempt(use)];
}
check(221, hf_221());
// b-floor
function hf_222(): string[] {
  const early = attempt(use);
  const v222 = Math.floor;
  function use(): any { return v222(1.5); }
  return [early, attempt(use)];
}
check(222, hf_222());
// b-parseint
function hf_223(): string[] {
  const early = attempt(use);
  const v223 = parseInt;
  function use(): any { return v223("12"); }
  return [early, attempt(use)];
}
check(223, hf_223());
// b-number
function hf_224(): string[] {
  const early = attempt(use);
  const v224 = Number;
  function use(): any { return v224("12"); }
  return [early, attempt(use)];
}
check(224, hf_224());
// b-string
function hf_225(): string[] {
  const early = attempt(use);
  const v225 = String;
  function use(): any { return v225(12); }
  return [early, attempt(use)];
}
check(225, hf_225());
// b-stringify
function hf_226(): string[] {
  const early = attempt(use);
  const v226 = JSON.stringify;
  function use(): any { return v226([1]); }
  return [early, attempt(use)];
}
check(226, hf_226());
// b-global
function hf_227(): string[] {
  const early = attempt(use);
  const v227 = globalThis;
  function use(): any { return typeof v227.Math; }
  return [early, attempt(use)];
}
check(227, hf_227());
// b-global-max
function hf_228(): string[] {
  const early = attempt(use);
  const v228 = globalThis;
  function use(): any { return (v228 as any).Math.max(1, 2); }
  return [early, attempt(use)];
}
check(228, hf_228());
// b-math
function hf_229(): string[] {
  const early = attempt(use);
  const v229 = Math;
  function use(): any { return v229.max(1, 2); }
  return [early, attempt(use)];
}
check(229, hf_229());
// b-math-pi
function hf_230(): string[] {
  const early = attempt(use);
  const v230 = Math;
  function use(): any { return v230.PI > 3; }
  return [early, attempt(use)];
}
check(230, hf_230());
// b-json
function hf_231(): string[] {
  const early = attempt(use);
  const v231 = JSON;
  function use(): any { return v231.stringify([1]); }
  return [early, attempt(use)];
}
check(231, hf_231());
// b-object
function hf_232(): string[] {
  const early = attempt(use);
  const v232 = Object;
  function use(): any { return v232.keys({ a: 1 }).length; }
  return [early, attempt(use)];
}
check(232, hf_232());
// b-array
function hf_233(): string[] {
  const early = attempt(use);
  const v233 = Array;
  function use(): any { return v233.isArray([]); }
  return [early, attempt(use)];
}
check(233, hf_233());
// b-newmap
function hf_234(): string[] {
  const early = attempt(use);
  const v234 = Map;
  function use(): any { return new v234().size; }
  return [early, attempt(use)];
}
check(234, hf_234());
// b-newarr
function hf_235(): string[] {
  const early = attempt(use);
  const v235 = Array;
  function use(): any { return new v235(3).length; }
  return [early, attempt(use)];
}
check(235, hf_235());
// b-newerr
function hf_236(): string[] {
  const early = attempt(use);
  const v236 = Error;
  function use(): any { return new v236("m").message; }
  return [early, attempt(use)];
}
check(236, hf_236());
// b-newu8
function hf_237(): string[] {
  const early = attempt(use);
  const v237 = Uint8Array;
  function use(): any { return new v237(3).length; }
  return [early, attempt(use)];
}
check(237, hf_237());
// b-newurl
function hf_238(): string[] {
  const early = attempt(use);
  const v238 = globalThis.URL;
  function use(): any { return new v238("http://a.b/c").pathname; }
  return [early, attempt(use)];
}
check(238, hf_238());
// b-newdate
function hf_239(): string[] {
  const early = attempt(use);
  const v239 = Date;
  function use(): any { return new v239(5).getTime(); }
  return [early, attempt(use)];
}
check(239, hf_239());
// b-slice
function hf_240(): string[] {
  const early = attempt(use);
  const v240 = Array.prototype.slice;
  function use(): any { return v240.call(pair).length; }
  return [early, attempt(use)];
}
check(240, hf_240());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
