import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"241":"!ReferenceError|n1","242":"!ReferenceError|n1","243":"!ReferenceError|n1","244":"!ReferenceError|n1","245":"!ReferenceError|n1","246":"!ReferenceError|n1","247":"!ReferenceError|n1","248":"!ReferenceError|n1","249":"!ReferenceError|n1","250":"!ReferenceError|n1","251":"!ReferenceError|n1","252":"!ReferenceError|n1","253":"!ReferenceError|n1","254":"!ReferenceError|n1","255":"!ReferenceError|n1","256":"!ReferenceError|n1","257":"!ReferenceError|n1","258":"!ReferenceError|n1","259":"!ReferenceError|n1","260":"!ReferenceError|n1"};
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
function pd_241(q: any = (v241.call({ a: 1 }, "a")), v241: any = Object.prototype.hasOwnProperty): any { return q; }
check(241, [attempt(() => (pd_241 as any)()), attempt(() => (pd_241 as any)(1))]);
// b-tostr
function pd_242(q: any = (v242.call(1)), v242: any = Object.prototype.toString): any { return q; }
check(242, [attempt(() => (pd_242 as any)()), attempt(() => (pd_242 as any)(1))]);
// b-fromcc
function pd_243(q: any = (v243(65)), v243: any = String.fromCharCode): any { return q; }
check(243, [attempt(() => (pd_243 as any)()), attempt(() => (pd_243 as any)(1))]);
// b-log
function pd_244(q: any = (typeof v244.log), v244: any = console): any { return q; }
check(244, [attempt(() => (pd_244 as any)()), attempt(() => (pd_244 as any)(1))]);
// b-promise
function pd_245(q: any = (typeof v245.resolve(1)), v245: any = Promise): any { return q; }
check(245, [attempt(() => (pd_245 as any)()), attempt(() => (pd_245 as any)(1))]);
// b-symbol
function pd_246(q: any = (typeof v246("a")), v246: any = Symbol): any { return q; }
check(246, [attempt(() => (pd_246 as any)()), attempt(() => (pd_246 as any)(1))]);
// p-proto-method
function pd_247(q: any = (typeof v247.get), v247: any = Point.prototype): any { return q; }
check(247, [attempt(() => (pd_247 as any)()), attempt(() => (pd_247 as any)(1))]);
// p-proto-call
function pd_248(q: any = (v248.call(point)), v248: any = Point.prototype.get): any { return q; }
check(248, [attempt(() => (pd_248 as any)()), attempt(() => (pd_248 as any)(1))]);
// p-arr-proto
function pd_249(q: any = (typeof v249.map), v249: any = Array.prototype): any { return q; }
check(249, [attempt(() => (pd_249 as any)()), attempt(() => (pd_249 as any)(1))]);
// pass-id
function pd_250(q: any = (id(v250)), v250: any = 3): any { return q; }
check(250, [attempt(() => (pd_250 as any)()), attempt(() => (pd_250 as any)(1))]);
// pass-ignored
function pd_251(q: any = (ignore(v251)), v251: any = 3): any { return q; }
check(251, [attempt(() => (pd_251 as any)()), attempt(() => (pd_251 as any)(1))]);
// pass-ignored-obj
function pd_252(q: any = (ignore(v252)), v252: any = { x: 1 }): any { return q; }
check(252, [attempt(() => (pd_252 as any)()), attempt(() => (pd_252 as any)(1))]);
// pass-ignored-fn
function pd_253(q: any = (ignore(v253)), v253: any = named): any { return q; }
check(253, [attempt(() => (pd_253 as any)()), attempt(() => (pd_253 as any)(1))]);
// pass-ignored-2
function pd_254(q: any = (second(v254, 1)), v254: any = 3): any { return q; }
check(254, [attempt(() => (pd_254 as any)()), attempt(() => (pd_254 as any)(1))]);
// pass-const-arrow
function pd_255(q: any = (ignoreArrow(v255)), v255: any = 3): any { return q; }
check(255, [attempt(() => (pd_255 as any)()), attempt(() => (pd_255 as any)(1))]);
// pass-method
function pd_256(q: any = (point.ignore(v256)), v256: any = 3): any { return q; }
check(256, [attempt(() => (pd_256 as any)()), attempt(() => (pd_256 as any)(1))]);
// pass-empty
function pd_257(q: any = ((empty(v257), 1)), v257: any = 3): any { return q; }
check(257, [attempt(() => (pd_257 as any)()), attempt(() => (pd_257 as any)(1))]);
// pass-default
function pd_258(q: any = (defaulted(1, v258)), v258: any = 3): any { return q; }
check(258, [attempt(() => (pd_258 as any)()), attempt(() => (pd_258 as any)(1))]);
// pass-ctor
function pd_259(q: any = (new Point(v259).five()), v259: any = 3): any { return q; }
check(259, [attempt(() => (pd_259 as any)()), attempt(() => (pd_259 as any)(1))]);
// void
function pd_260(q: any = (void v260), v260: any = 3): any { return q; }
check(260, [attempt(() => (pd_260 as any)()), attempt(() => (pd_260 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
