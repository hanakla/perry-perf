import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|btrue","242":"!ReferenceError|s[object Number]","243":"!ReferenceError|sA","244":"!ReferenceError|sfunction","245":"!ReferenceError|sobject","246":"!ReferenceError|ssymbol","247":"!ReferenceError|sfunction","248":"!ReferenceError|n2","249":"!ReferenceError|sfunction","250":"!ReferenceError|n3","251":"!ReferenceError|n1","252":"!ReferenceError|n1","253":"!ReferenceError|n1","254":"!ReferenceError|n1","255":"!ReferenceError|n1","256":"!ReferenceError|n1","257":"!ReferenceError|n1","258":"!ReferenceError|n11","259":"!ReferenceError|n5","260":"!ReferenceError|uundefined"};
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
// b-hop
function cm_241(): string[] {
  class Early { m(): any { return v241.call({ a: 1 }, "a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v241 = Object.prototype.hasOwnProperty;
  return [early, attempt(() => e.m())];
}
check(241, cm_241());
// b-tostr
function cm_242(): string[] {
  class Early { m(): any { return v242.call(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v242 = Object.prototype.toString;
  return [early, attempt(() => e.m())];
}
check(242, cm_242());
// b-fromcc
function cm_243(): string[] {
  class Early { m(): any { return v243(65); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v243 = String.fromCharCode;
  return [early, attempt(() => e.m())];
}
check(243, cm_243());
// b-log
function cm_244(): string[] {
  class Early { m(): any { return typeof v244.log; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v244 = console;
  return [early, attempt(() => e.m())];
}
check(244, cm_244());
// b-promise
function cm_245(): string[] {
  class Early { m(): any { return typeof v245.resolve(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v245 = Promise;
  return [early, attempt(() => e.m())];
}
check(245, cm_245());
// b-symbol
function cm_246(): string[] {
  class Early { m(): any { return typeof v246("a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v246 = Symbol;
  return [early, attempt(() => e.m())];
}
check(246, cm_246());
// p-proto-method
function cm_247(): string[] {
  class Early { m(): any { return typeof v247.get; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v247 = Point.prototype;
  return [early, attempt(() => e.m())];
}
check(247, cm_247());
// p-proto-call
function cm_248(): string[] {
  class Early { m(): any { return v248.call(point); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v248 = Point.prototype.get;
  return [early, attempt(() => e.m())];
}
check(248, cm_248());
// p-arr-proto
function cm_249(): string[] {
  class Early { m(): any { return typeof v249.map; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v249 = Array.prototype;
  return [early, attempt(() => e.m())];
}
check(249, cm_249());
// pass-id
function cm_250(): string[] {
  class Early { m(): any { return id(v250); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v250 = 3;
  return [early, attempt(() => e.m())];
}
check(250, cm_250());
// pass-ignored
function cm_251(): string[] {
  class Early { m(): any { return ignore(v251); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v251 = 3;
  return [early, attempt(() => e.m())];
}
check(251, cm_251());
// pass-ignored-obj
function cm_252(): string[] {
  class Early { m(): any { return ignore(v252); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v252 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(252, cm_252());
// pass-ignored-fn
function cm_253(): string[] {
  class Early { m(): any { return ignore(v253); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v253 = named;
  return [early, attempt(() => e.m())];
}
check(253, cm_253());
// pass-ignored-2
function cm_254(): string[] {
  class Early { m(): any { return second(v254, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v254 = 3;
  return [early, attempt(() => e.m())];
}
check(254, cm_254());
// pass-const-arrow
function cm_255(): string[] {
  class Early { m(): any { return ignoreArrow(v255); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v255 = 3;
  return [early, attempt(() => e.m())];
}
check(255, cm_255());
// pass-method
function cm_256(): string[] {
  class Early { m(): any { return point.ignore(v256); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v256 = 3;
  return [early, attempt(() => e.m())];
}
check(256, cm_256());
// pass-empty
function cm_257(): string[] {
  class Early { m(): any { return (empty(v257), 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v257 = 3;
  return [early, attempt(() => e.m())];
}
check(257, cm_257());
// pass-default
function cm_258(): string[] {
  class Early { m(): any { return defaulted(1, v258); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v258 = 3;
  return [early, attempt(() => e.m())];
}
check(258, cm_258());
// pass-ctor
function cm_259(): string[] {
  class Early { m(): any { return new Point(v259).five(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v259 = 3;
  return [early, attempt(() => e.m())];
}
check(259, cm_259());
// void
function cm_260(): string[] {
  class Early { m(): any { return void v260; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v260 = 3;
  return [early, attempt(() => e.m())];
}
check(260, cm_260());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
