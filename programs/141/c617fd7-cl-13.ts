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
function cl_241(): string[] {
  const f = (): any => v241.call({ a: 1 }, "a");
  const early = attempt(f);
  const v241 = Object.prototype.hasOwnProperty;
  return [early, attempt(f)];
}
check(241, cl_241());
// b-tostr
function cl_242(): string[] {
  const f = (): any => v242.call(1);
  const early = attempt(f);
  const v242 = Object.prototype.toString;
  return [early, attempt(f)];
}
check(242, cl_242());
// b-fromcc
function cl_243(): string[] {
  const f = (): any => v243(65);
  const early = attempt(f);
  const v243 = String.fromCharCode;
  return [early, attempt(f)];
}
check(243, cl_243());
// b-log
function cl_244(): string[] {
  const f = (): any => typeof v244.log;
  const early = attempt(f);
  const v244 = console;
  return [early, attempt(f)];
}
check(244, cl_244());
// b-promise
function cl_245(): string[] {
  const f = (): any => typeof v245.resolve(1);
  const early = attempt(f);
  const v245 = Promise;
  return [early, attempt(f)];
}
check(245, cl_245());
// b-symbol
function cl_246(): string[] {
  const f = (): any => typeof v246("a");
  const early = attempt(f);
  const v246 = Symbol;
  return [early, attempt(f)];
}
check(246, cl_246());
// p-proto-method
function cl_247(): string[] {
  const f = (): any => typeof v247.get;
  const early = attempt(f);
  const v247 = Point.prototype;
  return [early, attempt(f)];
}
check(247, cl_247());
// p-proto-call
function cl_248(): string[] {
  const f = (): any => v248.call(point);
  const early = attempt(f);
  const v248 = Point.prototype.get;
  return [early, attempt(f)];
}
check(248, cl_248());
// p-arr-proto
function cl_249(): string[] {
  const f = (): any => typeof v249.map;
  const early = attempt(f);
  const v249 = Array.prototype;
  return [early, attempt(f)];
}
check(249, cl_249());
// pass-id
function cl_250(): string[] {
  const f = (): any => id(v250);
  const early = attempt(f);
  const v250 = 3;
  return [early, attempt(f)];
}
check(250, cl_250());
// pass-ignored
function cl_251(): string[] {
  const f = (): any => ignore(v251);
  const early = attempt(f);
  const v251 = 3;
  return [early, attempt(f)];
}
check(251, cl_251());
// pass-ignored-obj
function cl_252(): string[] {
  const f = (): any => ignore(v252);
  const early = attempt(f);
  const v252 = { x: 1 };
  return [early, attempt(f)];
}
check(252, cl_252());
// pass-ignored-fn
function cl_253(): string[] {
  const f = (): any => ignore(v253);
  const early = attempt(f);
  const v253 = named;
  return [early, attempt(f)];
}
check(253, cl_253());
// pass-ignored-2
function cl_254(): string[] {
  const f = (): any => second(v254, 1);
  const early = attempt(f);
  const v254 = 3;
  return [early, attempt(f)];
}
check(254, cl_254());
// pass-const-arrow
function cl_255(): string[] {
  const f = (): any => ignoreArrow(v255);
  const early = attempt(f);
  const v255 = 3;
  return [early, attempt(f)];
}
check(255, cl_255());
// pass-method
function cl_256(): string[] {
  const f = (): any => point.ignore(v256);
  const early = attempt(f);
  const v256 = 3;
  return [early, attempt(f)];
}
check(256, cl_256());
// pass-empty
function cl_257(): string[] {
  const f = (): any => (empty(v257), 1);
  const early = attempt(f);
  const v257 = 3;
  return [early, attempt(f)];
}
check(257, cl_257());
// pass-default
function cl_258(): string[] {
  const f = (): any => defaulted(1, v258);
  const early = attempt(f);
  const v258 = 3;
  return [early, attempt(f)];
}
check(258, cl_258());
// pass-ctor
function cl_259(): string[] {
  const f = (): any => new Point(v259).five();
  const early = attempt(f);
  const v259 = 3;
  return [early, attempt(f)];
}
check(259, cl_259());
// void
function cl_260(): string[] {
  const f = (): any => void v260;
  const early = attempt(f);
  const v260 = 3;
  return [early, attempt(f)];
}
check(260, cl_260());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
