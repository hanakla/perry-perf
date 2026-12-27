import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"367":"!ReferenceError|n1","368":"!ReferenceError|n1","369":"!ReferenceError|n1","370":"!ReferenceError|n1","371":"!ReferenceError|n1","372":"!ReferenceError|n1","373":"!ReferenceError|n1","374":"!ReferenceError|n1","375":"!ReferenceError|n1","376":"!ReferenceError|n1","377":"!ReferenceError|n1","378":"!ReferenceError|n1","379":"!ReferenceError|n1","380":"!ReferenceError|n1"};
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
// cd-value
// cd-proto
// cd-unused
// cd-static-set
// cd-spread
// cd-eq
// k-or
function pd_367(q: any = (((rec as any)[v367] ||= 1)), v367: any = "x"): any { return q; }
check(367, [attempt(() => (pd_367 as any)()), attempt(() => (pd_367 as any)(1))]);
// k-dec
function pd_368(q: any = (--(rec as any)[v368]), v368: any = "x"): any { return q; }
check(368, [attempt(() => (pd_368 as any)()), attempt(() => (pd_368 as any)(1))]);
// k-num
function pd_369(q: any = (((rec as any)[v369] = 1)), v369: any = 7): any { return q; }
check(369, [attempt(() => (pd_369 as any)()), attempt(() => (pd_369 as any)(1))]);
// k-array
function pd_370(q: any = (((scratch as any)[v370] = 1)), v370: any = "zz"): any { return q; }
check(370, [attempt(() => (pd_370 as any)()), attempt(() => (pd_370 as any)(1))]);
// k-stmt
function pd_371(q: any = ((() => { (rec as any)[v371] = 1; return 1; })()), v371: any = "x"): any { return q; }
check(371, [attempt(() => (pd_371 as any)()), attempt(() => (pd_371 as any)(1))]);
// k-this
function pd_372(q: any = ((function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 })), v372: any = "x"): any { return q; }
check(372, [attempt(() => (pd_372 as any)()), attempt(() => (pd_372 as any)(1))]);
// k-class
function pd_373(q: any = (new (class { [v373] = 4; })()["x" as never]), v373: any = "x"): any { return q; }
check(373, [attempt(() => (pd_373 as any)()), attempt(() => (pd_373 as any)(1))]);
// k-method
function pd_374(q: any = (({ [v374]() { return 4; } } as any).x()), v374: any = "x"): any { return q; }
check(374, [attempt(() => (pd_374 as any)()), attempt(() => (pd_374 as any)(1))]);
// k-reflect-set
function pd_375(q: any = (Reflect.set(rec, v375, 1)), v375: any = "x"): any { return q; }
check(375, [attempt(() => (pd_375 as any)()), attempt(() => (pd_375 as any)(1))]);
// k-value-order
function pd_376(q: any = (((rec as any)[v376] = mark())), v376: any = "x"): any { return q; }
check(376, [attempt(() => (pd_376 as any)()), attempt(() => (pd_376 as any)(1))]);
// k-sym
function pd_377(q: any = (((({} as any)[v377]) = 1)), v377: any = Symbol.iterator): any { return q; }
check(377, [attempt(() => (pd_377 as any)()), attempt(() => (pd_377 as any)(1))]);
// k-tpl
function pd_378(q: any = (((rec as any)[v378] = 1)), v378: any = `x`): any { return q; }
check(378, [attempt(() => (pd_378 as any)()), attempt(() => (pd_378 as any)(1))]);
// a-sum
function pd_379(q: any = (v379[0] + v379[1]), v379: any = [10, 20, 30]): any { return q; }
check(379, [attempt(() => (pd_379 as any)()), attempt(() => (pd_379 as any)(1))]);
// a-float
function pd_380(q: any = (v380[1]), v380: any = [1.5, 2.5]): any { return q; }
check(380, [attempt(() => (pd_380 as any)()), attempt(() => (pd_380 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
