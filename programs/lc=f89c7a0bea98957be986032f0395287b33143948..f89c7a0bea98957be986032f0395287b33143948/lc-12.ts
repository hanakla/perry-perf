const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError|n2","222":"!ReferenceError|n1|!ReferenceError|n1","223":"!ReferenceError|n12|!ReferenceError|n12","224":"!ReferenceError|n12|!ReferenceError|n12","225":"!ReferenceError|s12|!ReferenceError|s12","226":"!ReferenceError|s[1]|!ReferenceError|s[1]","227":"!ReferenceError|sobject|!ReferenceError|sobject","228":"!ReferenceError|n2|!ReferenceError|n2","229":"!ReferenceError|n2|!ReferenceError|n2","230":"!ReferenceError|btrue|!ReferenceError|btrue","231":"!ReferenceError|s[1]|!ReferenceError|s[1]","232":"!ReferenceError|n1|!ReferenceError|n1","233":"!ReferenceError|btrue|!ReferenceError|btrue","234":"!ReferenceError|n0|!ReferenceError|n0","235":"!ReferenceError|n3|!ReferenceError|n3","236":"!ReferenceError|sm|!ReferenceError|sm","237":"!ReferenceError|n3|!ReferenceError|n3","238":"!ReferenceError|s/c|!ReferenceError|s/c","239":"!ReferenceError|n5|!ReferenceError|n5","240":"!ReferenceError|n2|!ReferenceError|n2"};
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
function lc_221(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v221(1, 2);
    got.push(attempt(f));
    const v221 = Math.max;
    got.push(attempt(f));
  }
  return got;
}
check(221, lc_221());
// b-floor
function lc_222(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v222(1.5);
    got.push(attempt(f));
    const v222 = Math.floor;
    got.push(attempt(f));
  }
  return got;
}
check(222, lc_222());
// b-parseint
function lc_223(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v223("12");
    got.push(attempt(f));
    const v223 = parseInt;
    got.push(attempt(f));
  }
  return got;
}
check(223, lc_223());
// b-number
function lc_224(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v224("12");
    got.push(attempt(f));
    const v224 = Number;
    got.push(attempt(f));
  }
  return got;
}
check(224, lc_224());
// b-string
function lc_225(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v225(12);
    got.push(attempt(f));
    const v225 = String;
    got.push(attempt(f));
  }
  return got;
}
check(225, lc_225());
// b-stringify
function lc_226(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v226([1]);
    got.push(attempt(f));
    const v226 = JSON.stringify;
    got.push(attempt(f));
  }
  return got;
}
check(226, lc_226());
// b-global
function lc_227(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v227.Math;
    got.push(attempt(f));
    const v227 = globalThis;
    got.push(attempt(f));
  }
  return got;
}
check(227, lc_227());
// b-global-max
function lc_228(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v228 as any).Math.max(1, 2);
    got.push(attempt(f));
    const v228 = globalThis;
    got.push(attempt(f));
  }
  return got;
}
check(228, lc_228());
// b-math
function lc_229(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v229.max(1, 2);
    got.push(attempt(f));
    const v229 = Math;
    got.push(attempt(f));
  }
  return got;
}
check(229, lc_229());
// b-math-pi
function lc_230(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v230.PI > 3;
    got.push(attempt(f));
    const v230 = Math;
    got.push(attempt(f));
  }
  return got;
}
check(230, lc_230());
// b-json
function lc_231(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v231.stringify([1]);
    got.push(attempt(f));
    const v231 = JSON;
    got.push(attempt(f));
  }
  return got;
}
check(231, lc_231());
// b-object
function lc_232(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v232.keys({ a: 1 }).length;
    got.push(attempt(f));
    const v232 = Object;
    got.push(attempt(f));
  }
  return got;
}
check(232, lc_232());
// b-array
function lc_233(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v233.isArray([]);
    got.push(attempt(f));
    const v233 = Array;
    got.push(attempt(f));
  }
  return got;
}
check(233, lc_233());
// b-newmap
function lc_234(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v234().size;
    got.push(attempt(f));
    const v234 = Map;
    got.push(attempt(f));
  }
  return got;
}
check(234, lc_234());
// b-newarr
function lc_235(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v235(3).length;
    got.push(attempt(f));
    const v235 = Array;
    got.push(attempt(f));
  }
  return got;
}
check(235, lc_235());
// b-newerr
function lc_236(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v236("m").message;
    got.push(attempt(f));
    const v236 = Error;
    got.push(attempt(f));
  }
  return got;
}
check(236, lc_236());
// b-newu8
function lc_237(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v237(3).length;
    got.push(attempt(f));
    const v237 = Uint8Array;
    got.push(attempt(f));
  }
  return got;
}
check(237, lc_237());
// b-newurl
function lc_238(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v238("http://a.b/c").pathname;
    got.push(attempt(f));
    const v238 = globalThis.URL;
    got.push(attempt(f));
  }
  return got;
}
check(238, lc_238());
// b-newdate
function lc_239(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v239(5).getTime();
    got.push(attempt(f));
    const v239 = Date;
    got.push(attempt(f));
  }
  return got;
}
check(239, lc_239());
// b-slice
function lc_240(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v240.call(pair).length;
    got.push(attempt(f));
    const v240 = Array.prototype.slice;
    got.push(attempt(f));
  }
  return got;
}
check(240, lc_240());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
