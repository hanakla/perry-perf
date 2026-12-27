import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|n1","402":"!ReferenceError|n1","403":"!ReferenceError|n1","404":"!ReferenceError|n1","405":"!ReferenceError|n1","406":"!ReferenceError|n1","407":"!ReferenceError|n1","408":"!ReferenceError|n1","409":"!ReferenceError|n1","410":"!ReferenceError|n1","411":"!ReferenceError|n1"};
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
// c-arrow-in
function pd_401(q: any = ([1].map((x) => v401(x, 1))[0]), v401: any = named): any { return q; }
check(401, [attempt(() => (pd_401 as any)()), attempt(() => (pd_401 as any)(1))]);
// c-noargs
function pd_402(q: any = (v402()), v402: any = counting): any { return q; }
check(402, [attempt(() => (pd_402 as any)()), attempt(() => (pd_402 as any)(1))]);
// c-void
function pd_403(q: any = (v403(1)), v403: any = empty): any { return q; }
check(403, [attempt(() => (pd_403 as any)()), attempt(() => (pd_403 as any)(1))]);
// c-let
function pd_404(q: any = (v404(3, 4)), v404: any = named): any { return q; }
check(404, [attempt(() => (pd_404 as any)()), attempt(() => (pd_404 as any)(1))]);
// c-paramtype
function pd_405(q: any = (v405(3, 4)), v405: any = typedAdd): any { return q; }
check(405, [attempt(() => (pd_405 as any)()), attempt(() => (pd_405 as any)(1))]);
// c-typed-bool
function pd_406(q: any = (v406(3, 4)), v406: any = typedLess): any { return q; }
check(406, [attempt(() => (pd_406 as any)()), attempt(() => (pd_406 as any)(1))]);
// c-typed-str
function pd_407(q: any = (v407("a")), v407: any = typedStr): any { return q; }
check(407, [attempt(() => (pd_407 as any)()), attempt(() => (pd_407 as any)(1))]);
// c-gen
function pd_408(q: any = (typeof v408()), v408: any = genFn): any { return q; }
check(408, [attempt(() => (pd_408 as any)()), attempt(() => (pd_408 as any)(1))]);
// c-async
function pd_409(q: any = (typeof v409()), v409: any = asyncFn): any { return q; }
check(409, [attempt(() => (pd_409 as any)()), attempt(() => (pd_409 as any)(1))]);
// c-tag-member
function pd_410(q: any = (v410.t`a${1}b`), v410: any = { t: tagger }): any { return q; }
check(410, [attempt(() => (pd_410 as any)()), attempt(() => (pd_410 as any)(1))]);
// c-new-fn
function pd_411(q: any = (typeof new (v411 as any)(1)), v411: any = OldPoint): any { return q; }
check(411, [attempt(() => (pd_411 as any)()), attempt(() => (pd_411 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
