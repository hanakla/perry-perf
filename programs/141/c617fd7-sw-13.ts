const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError","242":"!ReferenceError|s[object Number]|!ReferenceError","243":"!ReferenceError|sA|!ReferenceError","244":"!ReferenceError|sfunction|!ReferenceError","245":"!ReferenceError|sobject|!ReferenceError","246":"!ReferenceError|ssymbol|!ReferenceError","247":"!ReferenceError|sfunction|!ReferenceError","248":"!ReferenceError|n2|!ReferenceError","249":"!ReferenceError|sfunction|!ReferenceError","250":"!ReferenceError|n3|!ReferenceError","251":"!ReferenceError|n1|!ReferenceError","252":"!ReferenceError|n1|!ReferenceError","253":"!ReferenceError|n1|!ReferenceError","254":"!ReferenceError|n1|!ReferenceError","255":"!ReferenceError|n1|!ReferenceError","256":"!ReferenceError|n1|!ReferenceError","257":"!ReferenceError|n1|!ReferenceError","258":"!ReferenceError|n11|!ReferenceError","259":"!ReferenceError|n5|!ReferenceError","260":"!ReferenceError|uundefined|!ReferenceError"};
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
// b-hop
function sw_241(at: number): any {
  switch (at) {
    case 0:
      const v241 = Object.prototype.hasOwnProperty;
      return v241.call({ a: 1 }, "a");
    default:
      return v241.call({ a: 1 }, "a");
  }
}
check(241, [attempt(() => sw_241(1)), attempt(() => sw_241(0)), attempt(() => sw_241(1))]);
// b-tostr
function sw_242(at: number): any {
  switch (at) {
    case 0:
      const v242 = Object.prototype.toString;
      return v242.call(1);
    default:
      return v242.call(1);
  }
}
check(242, [attempt(() => sw_242(1)), attempt(() => sw_242(0)), attempt(() => sw_242(1))]);
// b-fromcc
function sw_243(at: number): any {
  switch (at) {
    case 0:
      const v243 = String.fromCharCode;
      return v243(65);
    default:
      return v243(65);
  }
}
check(243, [attempt(() => sw_243(1)), attempt(() => sw_243(0)), attempt(() => sw_243(1))]);
// b-log
function sw_244(at: number): any {
  switch (at) {
    case 0:
      const v244 = console;
      return typeof v244.log;
    default:
      return typeof v244.log;
  }
}
check(244, [attempt(() => sw_244(1)), attempt(() => sw_244(0)), attempt(() => sw_244(1))]);
// b-promise
function sw_245(at: number): any {
  switch (at) {
    case 0:
      const v245 = Promise;
      return typeof v245.resolve(1);
    default:
      return typeof v245.resolve(1);
  }
}
check(245, [attempt(() => sw_245(1)), attempt(() => sw_245(0)), attempt(() => sw_245(1))]);
// b-symbol
function sw_246(at: number): any {
  switch (at) {
    case 0:
      const v246 = Symbol;
      return typeof v246("a");
    default:
      return typeof v246("a");
  }
}
check(246, [attempt(() => sw_246(1)), attempt(() => sw_246(0)), attempt(() => sw_246(1))]);
// p-proto-method
function sw_247(at: number): any {
  switch (at) {
    case 0:
      const v247 = Point.prototype;
      return typeof v247.get;
    default:
      return typeof v247.get;
  }
}
check(247, [attempt(() => sw_247(1)), attempt(() => sw_247(0)), attempt(() => sw_247(1))]);
// p-proto-call
function sw_248(at: number): any {
  switch (at) {
    case 0:
      const v248 = Point.prototype.get;
      return v248.call(point);
    default:
      return v248.call(point);
  }
}
check(248, [attempt(() => sw_248(1)), attempt(() => sw_248(0)), attempt(() => sw_248(1))]);
// p-arr-proto
function sw_249(at: number): any {
  switch (at) {
    case 0:
      const v249 = Array.prototype;
      return typeof v249.map;
    default:
      return typeof v249.map;
  }
}
check(249, [attempt(() => sw_249(1)), attempt(() => sw_249(0)), attempt(() => sw_249(1))]);
// pass-id
function sw_250(at: number): any {
  switch (at) {
    case 0:
      const v250 = 3;
      return id(v250);
    default:
      return id(v250);
  }
}
check(250, [attempt(() => sw_250(1)), attempt(() => sw_250(0)), attempt(() => sw_250(1))]);
// pass-ignored
function sw_251(at: number): any {
  switch (at) {
    case 0:
      const v251 = 3;
      return ignore(v251);
    default:
      return ignore(v251);
  }
}
check(251, [attempt(() => sw_251(1)), attempt(() => sw_251(0)), attempt(() => sw_251(1))]);
// pass-ignored-obj
function sw_252(at: number): any {
  switch (at) {
    case 0:
      const v252 = { x: 1 };
      return ignore(v252);
    default:
      return ignore(v252);
  }
}
check(252, [attempt(() => sw_252(1)), attempt(() => sw_252(0)), attempt(() => sw_252(1))]);
// pass-ignored-fn
function sw_253(at: number): any {
  switch (at) {
    case 0:
      const v253 = named;
      return ignore(v253);
    default:
      return ignore(v253);
  }
}
check(253, [attempt(() => sw_253(1)), attempt(() => sw_253(0)), attempt(() => sw_253(1))]);
// pass-ignored-2
function sw_254(at: number): any {
  switch (at) {
    case 0:
      const v254 = 3;
      return second(v254, 1);
    default:
      return second(v254, 1);
  }
}
check(254, [attempt(() => sw_254(1)), attempt(() => sw_254(0)), attempt(() => sw_254(1))]);
// pass-const-arrow
function sw_255(at: number): any {
  switch (at) {
    case 0:
      const v255 = 3;
      return ignoreArrow(v255);
    default:
      return ignoreArrow(v255);
  }
}
check(255, [attempt(() => sw_255(1)), attempt(() => sw_255(0)), attempt(() => sw_255(1))]);
// pass-method
function sw_256(at: number): any {
  switch (at) {
    case 0:
      const v256 = 3;
      return point.ignore(v256);
    default:
      return point.ignore(v256);
  }
}
check(256, [attempt(() => sw_256(1)), attempt(() => sw_256(0)), attempt(() => sw_256(1))]);
// pass-empty
function sw_257(at: number): any {
  switch (at) {
    case 0:
      const v257 = 3;
      return (empty(v257), 1);
    default:
      return (empty(v257), 1);
  }
}
check(257, [attempt(() => sw_257(1)), attempt(() => sw_257(0)), attempt(() => sw_257(1))]);
// pass-default
function sw_258(at: number): any {
  switch (at) {
    case 0:
      const v258 = 3;
      return defaulted(1, v258);
    default:
      return defaulted(1, v258);
  }
}
check(258, [attempt(() => sw_258(1)), attempt(() => sw_258(0)), attempt(() => sw_258(1))]);
// pass-ctor
function sw_259(at: number): any {
  switch (at) {
    case 0:
      const v259 = 3;
      return new Point(v259).five();
    default:
      return new Point(v259).five();
  }
}
check(259, [attempt(() => sw_259(1)), attempt(() => sw_259(0)), attempt(() => sw_259(1))]);
// void
function sw_260(at: number): any {
  switch (at) {
    case 0:
      const v260 = 3;
      return void v260;
    default:
      return void v260;
  }
}
check(260, [attempt(() => sw_260(1)), attempt(() => sw_260(0)), attempt(() => sw_260(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
