import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|!ReferenceError|btrue|btrue","242":"!ReferenceError|!ReferenceError|s[object Number]|s[object Number]","243":"!ReferenceError|!ReferenceError|sA|sA","244":"!ReferenceError|!ReferenceError|sfunction|sfunction","245":"!ReferenceError|!ReferenceError|sobject|sobject","246":"!ReferenceError|!ReferenceError|ssymbol|ssymbol","247":"!ReferenceError|!ReferenceError|sfunction|sfunction","248":"!ReferenceError|!ReferenceError|n2|n2","249":"!ReferenceError|!ReferenceError|sfunction|sfunction","250":"!ReferenceError|!ReferenceError|n3|n3","251":"!ReferenceError|!ReferenceError|n1|n1","252":"!ReferenceError|!ReferenceError|n1|n1","253":"!ReferenceError|!ReferenceError|n1|n1","254":"!ReferenceError|!ReferenceError|n1|n1","255":"!ReferenceError|!ReferenceError|n1|n1","256":"!ReferenceError|!ReferenceError|n1|n1","257":"!ReferenceError|!ReferenceError|n1|n1","258":"!ReferenceError|!ReferenceError|n11|n11","259":"!ReferenceError|!ReferenceError|n5|n5","260":"!ReferenceError|!ReferenceError|uundefined|uundefined"};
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
class Mc_241 { m(): any { return v241.call({ a: 1 }, "a"); } static s(): any { return v241.call({ a: 1 }, "a"); } }
const mc_241 = new Mc_241();
const mearly_241 = [attempt(() => mc_241.m()), attempt(() => Mc_241.s())];
const v241 = Object.prototype.hasOwnProperty;
check(241, [...mearly_241, attempt(() => mc_241.m()), attempt(() => Mc_241.s())]);
// b-tostr
class Mc_242 { m(): any { return v242.call(1); } static s(): any { return v242.call(1); } }
const mc_242 = new Mc_242();
const mearly_242 = [attempt(() => mc_242.m()), attempt(() => Mc_242.s())];
const v242 = Object.prototype.toString;
check(242, [...mearly_242, attempt(() => mc_242.m()), attempt(() => Mc_242.s())]);
// b-fromcc
class Mc_243 { m(): any { return v243(65); } static s(): any { return v243(65); } }
const mc_243 = new Mc_243();
const mearly_243 = [attempt(() => mc_243.m()), attempt(() => Mc_243.s())];
const v243 = String.fromCharCode;
check(243, [...mearly_243, attempt(() => mc_243.m()), attempt(() => Mc_243.s())]);
// b-log
class Mc_244 { m(): any { return typeof v244.log; } static s(): any { return typeof v244.log; } }
const mc_244 = new Mc_244();
const mearly_244 = [attempt(() => mc_244.m()), attempt(() => Mc_244.s())];
const v244 = console;
check(244, [...mearly_244, attempt(() => mc_244.m()), attempt(() => Mc_244.s())]);
// b-promise
class Mc_245 { m(): any { return typeof v245.resolve(1); } static s(): any { return typeof v245.resolve(1); } }
const mc_245 = new Mc_245();
const mearly_245 = [attempt(() => mc_245.m()), attempt(() => Mc_245.s())];
const v245 = Promise;
check(245, [...mearly_245, attempt(() => mc_245.m()), attempt(() => Mc_245.s())]);
// b-symbol
class Mc_246 { m(): any { return typeof v246("a"); } static s(): any { return typeof v246("a"); } }
const mc_246 = new Mc_246();
const mearly_246 = [attempt(() => mc_246.m()), attempt(() => Mc_246.s())];
const v246 = Symbol;
check(246, [...mearly_246, attempt(() => mc_246.m()), attempt(() => Mc_246.s())]);
// p-proto-method
class Mc_247 { m(): any { return typeof v247.get; } static s(): any { return typeof v247.get; } }
const mc_247 = new Mc_247();
const mearly_247 = [attempt(() => mc_247.m()), attempt(() => Mc_247.s())];
const v247 = Point.prototype;
check(247, [...mearly_247, attempt(() => mc_247.m()), attempt(() => Mc_247.s())]);
// p-proto-call
class Mc_248 { m(): any { return v248.call(point); } static s(): any { return v248.call(point); } }
const mc_248 = new Mc_248();
const mearly_248 = [attempt(() => mc_248.m()), attempt(() => Mc_248.s())];
const v248 = Point.prototype.get;
check(248, [...mearly_248, attempt(() => mc_248.m()), attempt(() => Mc_248.s())]);
// p-arr-proto
class Mc_249 { m(): any { return typeof v249.map; } static s(): any { return typeof v249.map; } }
const mc_249 = new Mc_249();
const mearly_249 = [attempt(() => mc_249.m()), attempt(() => Mc_249.s())];
const v249 = Array.prototype;
check(249, [...mearly_249, attempt(() => mc_249.m()), attempt(() => Mc_249.s())]);
// pass-id
class Mc_250 { m(): any { return id(v250); } static s(): any { return id(v250); } }
const mc_250 = new Mc_250();
const mearly_250 = [attempt(() => mc_250.m()), attempt(() => Mc_250.s())];
const v250 = 3;
check(250, [...mearly_250, attempt(() => mc_250.m()), attempt(() => Mc_250.s())]);
// pass-ignored
class Mc_251 { m(): any { return ignore(v251); } static s(): any { return ignore(v251); } }
const mc_251 = new Mc_251();
const mearly_251 = [attempt(() => mc_251.m()), attempt(() => Mc_251.s())];
const v251 = 3;
check(251, [...mearly_251, attempt(() => mc_251.m()), attempt(() => Mc_251.s())]);
// pass-ignored-obj
class Mc_252 { m(): any { return ignore(v252); } static s(): any { return ignore(v252); } }
const mc_252 = new Mc_252();
const mearly_252 = [attempt(() => mc_252.m()), attempt(() => Mc_252.s())];
const v252 = { x: 1 };
check(252, [...mearly_252, attempt(() => mc_252.m()), attempt(() => Mc_252.s())]);
// pass-ignored-fn
class Mc_253 { m(): any { return ignore(v253); } static s(): any { return ignore(v253); } }
const mc_253 = new Mc_253();
const mearly_253 = [attempt(() => mc_253.m()), attempt(() => Mc_253.s())];
const v253 = named;
check(253, [...mearly_253, attempt(() => mc_253.m()), attempt(() => Mc_253.s())]);
// pass-ignored-2
class Mc_254 { m(): any { return second(v254, 1); } static s(): any { return second(v254, 1); } }
const mc_254 = new Mc_254();
const mearly_254 = [attempt(() => mc_254.m()), attempt(() => Mc_254.s())];
const v254 = 3;
check(254, [...mearly_254, attempt(() => mc_254.m()), attempt(() => Mc_254.s())]);
// pass-const-arrow
class Mc_255 { m(): any { return ignoreArrow(v255); } static s(): any { return ignoreArrow(v255); } }
const mc_255 = new Mc_255();
const mearly_255 = [attempt(() => mc_255.m()), attempt(() => Mc_255.s())];
const v255 = 3;
check(255, [...mearly_255, attempt(() => mc_255.m()), attempt(() => Mc_255.s())]);
// pass-method
class Mc_256 { m(): any { return point.ignore(v256); } static s(): any { return point.ignore(v256); } }
const mc_256 = new Mc_256();
const mearly_256 = [attempt(() => mc_256.m()), attempt(() => Mc_256.s())];
const v256 = 3;
check(256, [...mearly_256, attempt(() => mc_256.m()), attempt(() => Mc_256.s())]);
// pass-empty
class Mc_257 { m(): any { return (empty(v257), 1); } static s(): any { return (empty(v257), 1); } }
const mc_257 = new Mc_257();
const mearly_257 = [attempt(() => mc_257.m()), attempt(() => Mc_257.s())];
const v257 = 3;
check(257, [...mearly_257, attempt(() => mc_257.m()), attempt(() => Mc_257.s())]);
// pass-default
class Mc_258 { m(): any { return defaulted(1, v258); } static s(): any { return defaulted(1, v258); } }
const mc_258 = new Mc_258();
const mearly_258 = [attempt(() => mc_258.m()), attempt(() => Mc_258.s())];
const v258 = 3;
check(258, [...mearly_258, attempt(() => mc_258.m()), attempt(() => Mc_258.s())]);
// pass-ctor
class Mc_259 { m(): any { return new Point(v259).five(); } static s(): any { return new Point(v259).five(); } }
const mc_259 = new Mc_259();
const mearly_259 = [attempt(() => mc_259.m()), attempt(() => Mc_259.s())];
const v259 = 3;
check(259, [...mearly_259, attempt(() => mc_259.m()), attempt(() => Mc_259.s())]);
// void
class Mc_260 { m(): any { return void v260; } static s(): any { return void v260; } }
const mc_260 = new Mc_260();
const mearly_260 = [attempt(() => mc_260.m()), attempt(() => Mc_260.s())];
const v260 = 3;
check(260, [...mearly_260, attempt(() => mc_260.m()), attempt(() => Mc_260.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
