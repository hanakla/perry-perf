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
function hf_241(): string[] {
  const early = attempt(use);
  const v241 = Object.prototype.hasOwnProperty;
  function use(): any { return v241.call({ a: 1 }, "a"); }
  return [early, attempt(use)];
}
check(241, hf_241());
// b-tostr
function hf_242(): string[] {
  const early = attempt(use);
  const v242 = Object.prototype.toString;
  function use(): any { return v242.call(1); }
  return [early, attempt(use)];
}
check(242, hf_242());
// b-fromcc
function hf_243(): string[] {
  const early = attempt(use);
  const v243 = String.fromCharCode;
  function use(): any { return v243(65); }
  return [early, attempt(use)];
}
check(243, hf_243());
// b-log
function hf_244(): string[] {
  const early = attempt(use);
  const v244 = console;
  function use(): any { return typeof v244.log; }
  return [early, attempt(use)];
}
check(244, hf_244());
// b-promise
function hf_245(): string[] {
  const early = attempt(use);
  const v245 = Promise;
  function use(): any { return typeof v245.resolve(1); }
  return [early, attempt(use)];
}
check(245, hf_245());
// b-symbol
function hf_246(): string[] {
  const early = attempt(use);
  const v246 = Symbol;
  function use(): any { return typeof v246("a"); }
  return [early, attempt(use)];
}
check(246, hf_246());
// p-proto-method
function hf_247(): string[] {
  const early = attempt(use);
  const v247 = Point.prototype;
  function use(): any { return typeof v247.get; }
  return [early, attempt(use)];
}
check(247, hf_247());
// p-proto-call
function hf_248(): string[] {
  const early = attempt(use);
  const v248 = Point.prototype.get;
  function use(): any { return v248.call(point); }
  return [early, attempt(use)];
}
check(248, hf_248());
// p-arr-proto
function hf_249(): string[] {
  const early = attempt(use);
  const v249 = Array.prototype;
  function use(): any { return typeof v249.map; }
  return [early, attempt(use)];
}
check(249, hf_249());
// pass-id
function hf_250(): string[] {
  const early = attempt(use);
  const v250 = 3;
  function use(): any { return id(v250); }
  return [early, attempt(use)];
}
check(250, hf_250());
// pass-ignored
function hf_251(): string[] {
  const early = attempt(use);
  const v251 = 3;
  function use(): any { return ignore(v251); }
  return [early, attempt(use)];
}
check(251, hf_251());
// pass-ignored-obj
function hf_252(): string[] {
  const early = attempt(use);
  const v252 = { x: 1 };
  function use(): any { return ignore(v252); }
  return [early, attempt(use)];
}
check(252, hf_252());
// pass-ignored-fn
function hf_253(): string[] {
  const early = attempt(use);
  const v253 = named;
  function use(): any { return ignore(v253); }
  return [early, attempt(use)];
}
check(253, hf_253());
// pass-ignored-2
function hf_254(): string[] {
  const early = attempt(use);
  const v254 = 3;
  function use(): any { return second(v254, 1); }
  return [early, attempt(use)];
}
check(254, hf_254());
// pass-const-arrow
function hf_255(): string[] {
  const early = attempt(use);
  const v255 = 3;
  function use(): any { return ignoreArrow(v255); }
  return [early, attempt(use)];
}
check(255, hf_255());
// pass-method
function hf_256(): string[] {
  const early = attempt(use);
  const v256 = 3;
  function use(): any { return point.ignore(v256); }
  return [early, attempt(use)];
}
check(256, hf_256());
// pass-empty
function hf_257(): string[] {
  const early = attempt(use);
  const v257 = 3;
  function use(): any { return (empty(v257), 1); }
  return [early, attempt(use)];
}
check(257, hf_257());
// pass-default
function hf_258(): string[] {
  const early = attempt(use);
  const v258 = 3;
  function use(): any { return defaulted(1, v258); }
  return [early, attempt(use)];
}
check(258, hf_258());
// pass-ctor
function hf_259(): string[] {
  const early = attempt(use);
  const v259 = 3;
  function use(): any { return new Point(v259).five(); }
  return [early, attempt(use)];
}
check(259, hf_259());
// void
function hf_260(): string[] {
  const early = attempt(use);
  const v260 = 3;
  function use(): any { return void v260; }
  return [early, attempt(use)];
}
check(260, hf_260());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
