const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError","222":"!ReferenceError|n1|!ReferenceError","223":"!ReferenceError|n12|!ReferenceError","224":"!ReferenceError|n12|!ReferenceError","225":"!ReferenceError|s12|!ReferenceError","226":"!ReferenceError|s[1]|!ReferenceError","227":"!ReferenceError|sobject|!ReferenceError","228":"!ReferenceError|n2|!ReferenceError","229":"!ReferenceError|n2|!ReferenceError","230":"!ReferenceError|btrue|!ReferenceError","231":"!ReferenceError|s[1]|!ReferenceError","232":"!ReferenceError|n1|!ReferenceError","233":"!ReferenceError|btrue|!ReferenceError","234":"!ReferenceError|n0|!ReferenceError","235":"!ReferenceError|n3|!ReferenceError","236":"!ReferenceError|sm|!ReferenceError","237":"!ReferenceError|n3|!ReferenceError","238":"!ReferenceError|s/c|!ReferenceError","239":"!ReferenceError|n5|!ReferenceError","240":"!ReferenceError|n2|!ReferenceError"};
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
function sw_221(at: number): any {
  switch (at) {
    case 0:
      const v221 = Math.max;
      return v221(1, 2);
    default:
      return v221(1, 2);
  }
}
check(221, [attempt(() => sw_221(1)), attempt(() => sw_221(0)), attempt(() => sw_221(1))]);
// b-floor
function sw_222(at: number): any {
  switch (at) {
    case 0:
      const v222 = Math.floor;
      return v222(1.5);
    default:
      return v222(1.5);
  }
}
check(222, [attempt(() => sw_222(1)), attempt(() => sw_222(0)), attempt(() => sw_222(1))]);
// b-parseint
function sw_223(at: number): any {
  switch (at) {
    case 0:
      const v223 = parseInt;
      return v223("12");
    default:
      return v223("12");
  }
}
check(223, [attempt(() => sw_223(1)), attempt(() => sw_223(0)), attempt(() => sw_223(1))]);
// b-number
function sw_224(at: number): any {
  switch (at) {
    case 0:
      const v224 = Number;
      return v224("12");
    default:
      return v224("12");
  }
}
check(224, [attempt(() => sw_224(1)), attempt(() => sw_224(0)), attempt(() => sw_224(1))]);
// b-string
function sw_225(at: number): any {
  switch (at) {
    case 0:
      const v225 = String;
      return v225(12);
    default:
      return v225(12);
  }
}
check(225, [attempt(() => sw_225(1)), attempt(() => sw_225(0)), attempt(() => sw_225(1))]);
// b-stringify
function sw_226(at: number): any {
  switch (at) {
    case 0:
      const v226 = JSON.stringify;
      return v226([1]);
    default:
      return v226([1]);
  }
}
check(226, [attempt(() => sw_226(1)), attempt(() => sw_226(0)), attempt(() => sw_226(1))]);
// b-global
function sw_227(at: number): any {
  switch (at) {
    case 0:
      const v227 = globalThis;
      return typeof v227.Math;
    default:
      return typeof v227.Math;
  }
}
check(227, [attempt(() => sw_227(1)), attempt(() => sw_227(0)), attempt(() => sw_227(1))]);
// b-global-max
function sw_228(at: number): any {
  switch (at) {
    case 0:
      const v228 = globalThis;
      return (v228 as any).Math.max(1, 2);
    default:
      return (v228 as any).Math.max(1, 2);
  }
}
check(228, [attempt(() => sw_228(1)), attempt(() => sw_228(0)), attempt(() => sw_228(1))]);
// b-math
function sw_229(at: number): any {
  switch (at) {
    case 0:
      const v229 = Math;
      return v229.max(1, 2);
    default:
      return v229.max(1, 2);
  }
}
check(229, [attempt(() => sw_229(1)), attempt(() => sw_229(0)), attempt(() => sw_229(1))]);
// b-math-pi
function sw_230(at: number): any {
  switch (at) {
    case 0:
      const v230 = Math;
      return v230.PI > 3;
    default:
      return v230.PI > 3;
  }
}
check(230, [attempt(() => sw_230(1)), attempt(() => sw_230(0)), attempt(() => sw_230(1))]);
// b-json
function sw_231(at: number): any {
  switch (at) {
    case 0:
      const v231 = JSON;
      return v231.stringify([1]);
    default:
      return v231.stringify([1]);
  }
}
check(231, [attempt(() => sw_231(1)), attempt(() => sw_231(0)), attempt(() => sw_231(1))]);
// b-object
function sw_232(at: number): any {
  switch (at) {
    case 0:
      const v232 = Object;
      return v232.keys({ a: 1 }).length;
    default:
      return v232.keys({ a: 1 }).length;
  }
}
check(232, [attempt(() => sw_232(1)), attempt(() => sw_232(0)), attempt(() => sw_232(1))]);
// b-array
function sw_233(at: number): any {
  switch (at) {
    case 0:
      const v233 = Array;
      return v233.isArray([]);
    default:
      return v233.isArray([]);
  }
}
check(233, [attempt(() => sw_233(1)), attempt(() => sw_233(0)), attempt(() => sw_233(1))]);
// b-newmap
function sw_234(at: number): any {
  switch (at) {
    case 0:
      const v234 = Map;
      return new v234().size;
    default:
      return new v234().size;
  }
}
check(234, [attempt(() => sw_234(1)), attempt(() => sw_234(0)), attempt(() => sw_234(1))]);
// b-newarr
function sw_235(at: number): any {
  switch (at) {
    case 0:
      const v235 = Array;
      return new v235(3).length;
    default:
      return new v235(3).length;
  }
}
check(235, [attempt(() => sw_235(1)), attempt(() => sw_235(0)), attempt(() => sw_235(1))]);
// b-newerr
function sw_236(at: number): any {
  switch (at) {
    case 0:
      const v236 = Error;
      return new v236("m").message;
    default:
      return new v236("m").message;
  }
}
check(236, [attempt(() => sw_236(1)), attempt(() => sw_236(0)), attempt(() => sw_236(1))]);
// b-newu8
function sw_237(at: number): any {
  switch (at) {
    case 0:
      const v237 = Uint8Array;
      return new v237(3).length;
    default:
      return new v237(3).length;
  }
}
check(237, [attempt(() => sw_237(1)), attempt(() => sw_237(0)), attempt(() => sw_237(1))]);
// b-newurl
function sw_238(at: number): any {
  switch (at) {
    case 0:
      const v238 = globalThis.URL;
      return new v238("http://a.b/c").pathname;
    default:
      return new v238("http://a.b/c").pathname;
  }
}
check(238, [attempt(() => sw_238(1)), attempt(() => sw_238(0)), attempt(() => sw_238(1))]);
// b-newdate
function sw_239(at: number): any {
  switch (at) {
    case 0:
      const v239 = Date;
      return new v239(5).getTime();
    default:
      return new v239(5).getTime();
  }
}
check(239, [attempt(() => sw_239(1)), attempt(() => sw_239(0)), attempt(() => sw_239(1))]);
// b-slice
function sw_240(at: number): any {
  switch (at) {
    case 0:
      const v240 = Array.prototype.slice;
      return v240.call(pair).length;
    default:
      return v240.call(pair).length;
  }
}
check(240, [attempt(() => sw_240(1)), attempt(() => sw_240(0)), attempt(() => sw_240(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
