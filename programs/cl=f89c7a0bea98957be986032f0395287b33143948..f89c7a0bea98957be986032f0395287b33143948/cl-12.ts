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
function cl_221(): string[] {
  const f = (): any => v221(1, 2);
  const early = attempt(f);
  const v221 = Math.max;
  return [early, attempt(f)];
}
check(221, cl_221());
// b-floor
function cl_222(): string[] {
  const f = (): any => v222(1.5);
  const early = attempt(f);
  const v222 = Math.floor;
  return [early, attempt(f)];
}
check(222, cl_222());
// b-parseint
function cl_223(): string[] {
  const f = (): any => v223("12");
  const early = attempt(f);
  const v223 = parseInt;
  return [early, attempt(f)];
}
check(223, cl_223());
// b-number
function cl_224(): string[] {
  const f = (): any => v224("12");
  const early = attempt(f);
  const v224 = Number;
  return [early, attempt(f)];
}
check(224, cl_224());
// b-string
function cl_225(): string[] {
  const f = (): any => v225(12);
  const early = attempt(f);
  const v225 = String;
  return [early, attempt(f)];
}
check(225, cl_225());
// b-stringify
function cl_226(): string[] {
  const f = (): any => v226([1]);
  const early = attempt(f);
  const v226 = JSON.stringify;
  return [early, attempt(f)];
}
check(226, cl_226());
// b-global
function cl_227(): string[] {
  const f = (): any => typeof v227.Math;
  const early = attempt(f);
  const v227 = globalThis;
  return [early, attempt(f)];
}
check(227, cl_227());
// b-global-max
function cl_228(): string[] {
  const f = (): any => (v228 as any).Math.max(1, 2);
  const early = attempt(f);
  const v228 = globalThis;
  return [early, attempt(f)];
}
check(228, cl_228());
// b-math
function cl_229(): string[] {
  const f = (): any => v229.max(1, 2);
  const early = attempt(f);
  const v229 = Math;
  return [early, attempt(f)];
}
check(229, cl_229());
// b-math-pi
function cl_230(): string[] {
  const f = (): any => v230.PI > 3;
  const early = attempt(f);
  const v230 = Math;
  return [early, attempt(f)];
}
check(230, cl_230());
// b-json
function cl_231(): string[] {
  const f = (): any => v231.stringify([1]);
  const early = attempt(f);
  const v231 = JSON;
  return [early, attempt(f)];
}
check(231, cl_231());
// b-object
function cl_232(): string[] {
  const f = (): any => v232.keys({ a: 1 }).length;
  const early = attempt(f);
  const v232 = Object;
  return [early, attempt(f)];
}
check(232, cl_232());
// b-array
function cl_233(): string[] {
  const f = (): any => v233.isArray([]);
  const early = attempt(f);
  const v233 = Array;
  return [early, attempt(f)];
}
check(233, cl_233());
// b-newmap
function cl_234(): string[] {
  const f = (): any => new v234().size;
  const early = attempt(f);
  const v234 = Map;
  return [early, attempt(f)];
}
check(234, cl_234());
// b-newarr
function cl_235(): string[] {
  const f = (): any => new v235(3).length;
  const early = attempt(f);
  const v235 = Array;
  return [early, attempt(f)];
}
check(235, cl_235());
// b-newerr
function cl_236(): string[] {
  const f = (): any => new v236("m").message;
  const early = attempt(f);
  const v236 = Error;
  return [early, attempt(f)];
}
check(236, cl_236());
// b-newu8
function cl_237(): string[] {
  const f = (): any => new v237(3).length;
  const early = attempt(f);
  const v237 = Uint8Array;
  return [early, attempt(f)];
}
check(237, cl_237());
// b-newurl
function cl_238(): string[] {
  const f = (): any => new v238("http://a.b/c").pathname;
  const early = attempt(f);
  const v238 = globalThis.URL;
  return [early, attempt(f)];
}
check(238, cl_238());
// b-newdate
function cl_239(): string[] {
  const f = (): any => new v239(5).getTime();
  const early = attempt(f);
  const v239 = Date;
  return [early, attempt(f)];
}
check(239, cl_239());
// b-slice
function cl_240(): string[] {
  const f = (): any => v240.call(pair).length;
  const early = attempt(f);
  const v240 = Array.prototype.slice;
  return [early, attempt(f)];
}
check(240, cl_240());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
