import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"341":"!ReferenceError|n1","342":"!ReferenceError|n1","343":"!ReferenceError|n1","344":"!ReferenceError|n1","345":"!ReferenceError|n1","346":"!ReferenceError|n1","347":"!ReferenceError|n1","348":"!ReferenceError|n1","349":"!ReferenceError|n1","350":"!ReferenceError|n1","351":"!ReferenceError|n1","352":"!ReferenceError|n1","353":"!ReferenceError|n1"};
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
// n-fs
function pd_341(q: any = (v341.existsSync("/")), v341: any = fs): any { return q; }
check(341, [attempt(() => (pd_341 as any)()), attempt(() => (pd_341 as any)(1))]);
// n-join
function pd_342(q: any = (v342("a", "b")), v342: any = path.join): any { return q; }
check(342, [attempt(() => (pd_342 as any)()), attempt(() => (pd_342 as any)(1))]);
// n-path
function pd_343(q: any = (v343.basename("/a/b")), v343: any = path): any { return q; }
check(343, [attempt(() => (pd_343 as any)()), attempt(() => (pd_343 as any)(1))]);
// ce-static
function pd_344(q: any = (v344.s), v344: any = class { static s = 5; }): any { return q; }
check(344, [attempt(() => (pd_344 as any)()), attempt(() => (pd_344 as any)(1))]);
// ce-static-method
function pd_345(q: any = (v345.m()), v345: any = class { static m(): number { return 5; } }): any { return q; }
check(345, [attempt(() => (pd_345 as any)()), attempt(() => (pd_345 as any)(1))]);
// ce-instanceof
function pd_346(q: any = (({} as any) instanceof v346), v346: any = class { x = 5; }): any { return q; }
check(346, [attempt(() => (pd_346 as any)()), attempt(() => (pd_346 as any)(1))]);
// ce-typeof
function pd_347(q: any = (typeof v347), v347: any = class { x = 5; }): any { return q; }
check(347, [attempt(() => (pd_347 as any)()), attempt(() => (pd_347 as any)(1))]);
// ce-extends
function pd_348(q: any = (new (class extends v348 {})().x), v348: any = class { x = 5; }): any { return q; }
check(348, [attempt(() => (pd_348 as any)()), attempt(() => (pd_348 as any)(1))]);
// ce-args
function pd_349(q: any = (new v349(mark()).x), v349: any = class { x: any; constructor(x: any) { this.x = x; } }): any { return q; }
check(349, [attempt(() => (pd_349 as any)()), attempt(() => (pd_349 as any)(1))]);
// ce-value
function pd_350(q: any = (id(v350) !== null), v350: any = class { x = 5; }): any { return q; }
check(350, [attempt(() => (pd_350 as any)()), attempt(() => (pd_350 as any)(1))]);
// ce-named
function pd_351(q: any = (new v351().x), v351: any = class Foo { x = 5; }): any { return q; }
check(351, [attempt(() => (pd_351 as any)()), attempt(() => (pd_351 as any)(1))]);
// ce-method
function pd_352(q: any = (new v352().m()), v352: any = class { m(): number { return 5; } }): any { return q; }
check(352, [attempt(() => (pd_352 as any)()), attempt(() => (pd_352 as any)(1))]);
// ce-spread
function pd_353(q: any = (new v353(...pair).x), v353: any = class { x: any; constructor(...a: any[]) { this.x = a.length; } }): any { return q; }
check(353, [attempt(() => (pd_353 as any)()), attempt(() => (pd_353 as any)(1))]);
// cd-new
// cd-new-args
// cd-static
// cd-static-method
// cd-typeof
// cd-instanceof
// cd-extends
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
