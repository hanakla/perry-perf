const want: Record<number, string> = {"241":"!ReferenceError|btrue","242":"!ReferenceError|s[object Number]","243":"!ReferenceError|sA","244":"!ReferenceError|sfunction","245":"!ReferenceError|sobject","246":"!ReferenceError|ssymbol","247":"!ReferenceError|sfunction","248":"!ReferenceError|n2","249":"!ReferenceError|sfunction","250":"!ReferenceError|n3","251":"!ReferenceError|n1","252":"!ReferenceError|n1","253":"!ReferenceError|n1","254":"!ReferenceError|n1","255":"!ReferenceError|n1","256":"!ReferenceError|n1","257":"!ReferenceError|n1","258":"!ReferenceError|n11","259":"!ReferenceError|n5","260":"!ReferenceError|uundefined"};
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
const early_241 = attempt(use_241);
const v241 = Object.prototype.hasOwnProperty;
function use_241(): any { return v241.call({ a: 1 }, "a"); }
check(241, [early_241, attempt(use_241)]);
// b-tostr
const early_242 = attempt(use_242);
const v242 = Object.prototype.toString;
function use_242(): any { return v242.call(1); }
check(242, [early_242, attempt(use_242)]);
// b-fromcc
const early_243 = attempt(use_243);
const v243 = String.fromCharCode;
function use_243(): any { return v243(65); }
check(243, [early_243, attempt(use_243)]);
// b-log
const early_244 = attempt(use_244);
const v244 = console;
function use_244(): any { return typeof v244.log; }
check(244, [early_244, attempt(use_244)]);
// b-promise
const early_245 = attempt(use_245);
const v245 = Promise;
function use_245(): any { return typeof v245.resolve(1); }
check(245, [early_245, attempt(use_245)]);
// b-symbol
const early_246 = attempt(use_246);
const v246 = Symbol;
function use_246(): any { return typeof v246("a"); }
check(246, [early_246, attempt(use_246)]);
// p-proto-method
const early_247 = attempt(use_247);
const v247 = Point.prototype;
function use_247(): any { return typeof v247.get; }
check(247, [early_247, attempt(use_247)]);
// p-proto-call
const early_248 = attempt(use_248);
const v248 = Point.prototype.get;
function use_248(): any { return v248.call(point); }
check(248, [early_248, attempt(use_248)]);
// p-arr-proto
const early_249 = attempt(use_249);
const v249 = Array.prototype;
function use_249(): any { return typeof v249.map; }
check(249, [early_249, attempt(use_249)]);
// pass-id
const early_250 = attempt(use_250);
const v250 = 3;
function use_250(): any { return id(v250); }
check(250, [early_250, attempt(use_250)]);
// pass-ignored
const early_251 = attempt(use_251);
const v251 = 3;
function use_251(): any { return ignore(v251); }
check(251, [early_251, attempt(use_251)]);
// pass-ignored-obj
const early_252 = attempt(use_252);
const v252 = { x: 1 };
function use_252(): any { return ignore(v252); }
check(252, [early_252, attempt(use_252)]);
// pass-ignored-fn
const early_253 = attempt(use_253);
const v253 = named;
function use_253(): any { return ignore(v253); }
check(253, [early_253, attempt(use_253)]);
// pass-ignored-2
const early_254 = attempt(use_254);
const v254 = 3;
function use_254(): any { return second(v254, 1); }
check(254, [early_254, attempt(use_254)]);
// pass-const-arrow
const early_255 = attempt(use_255);
const v255 = 3;
function use_255(): any { return ignoreArrow(v255); }
check(255, [early_255, attempt(use_255)]);
// pass-method
const early_256 = attempt(use_256);
const v256 = 3;
function use_256(): any { return point.ignore(v256); }
check(256, [early_256, attempt(use_256)]);
// pass-empty
const early_257 = attempt(use_257);
const v257 = 3;
function use_257(): any { return (empty(v257), 1); }
check(257, [early_257, attempt(use_257)]);
// pass-default
const early_258 = attempt(use_258);
const v258 = 3;
function use_258(): any { return defaulted(1, v258); }
check(258, [early_258, attempt(use_258)]);
// pass-ctor
const early_259 = attempt(use_259);
const v259 = 3;
function use_259(): any { return new Point(v259).five(); }
check(259, [early_259, attempt(use_259)]);
// void
const early_260 = attempt(use_260);
const v260 = 3;
function use_260(): any { return void v260; }
check(260, [early_260, attempt(use_260)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
