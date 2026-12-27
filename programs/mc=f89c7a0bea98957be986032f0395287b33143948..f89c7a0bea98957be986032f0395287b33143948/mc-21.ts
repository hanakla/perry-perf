import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|!ReferenceError|n2|n2","402":"!ReferenceError|!ReferenceError|n0|n0","403":"!ReferenceError|!ReferenceError|uundefined|uundefined","404":"!ReferenceError|!ReferenceError|n7|n7","405":"!ReferenceError|!ReferenceError|n7|n7","406":"!ReferenceError|!ReferenceError|btrue|btrue","407":"!ReferenceError|!ReferenceError|saz|saz","408":"!ReferenceError|!ReferenceError|sobject|sobject","409":"!ReferenceError|!ReferenceError|sobject|sobject","410":"!ReferenceError|!ReferenceError|n3|n3","411":"!ReferenceError|!ReferenceError|sobject|sobject"};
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
class Mc_401 { m(): any { return [1].map((x) => v401(x, 1))[0]; } static s(): any { return [1].map((x) => v401(x, 1))[0]; } }
const mc_401 = new Mc_401();
const mearly_401 = [attempt(() => mc_401.m()), attempt(() => Mc_401.s())];
const v401 = named;
check(401, [...mearly_401, attempt(() => mc_401.m()), attempt(() => Mc_401.s())]);
// c-noargs
class Mc_402 { m(): any { return v402(); } static s(): any { return v402(); } }
const mc_402 = new Mc_402();
const mearly_402 = [attempt(() => mc_402.m()), attempt(() => Mc_402.s())];
const v402 = counting;
check(402, [...mearly_402, attempt(() => mc_402.m()), attempt(() => Mc_402.s())]);
// c-void
class Mc_403 { m(): any { return v403(1); } static s(): any { return v403(1); } }
const mc_403 = new Mc_403();
const mearly_403 = [attempt(() => mc_403.m()), attempt(() => Mc_403.s())];
const v403 = empty;
check(403, [...mearly_403, attempt(() => mc_403.m()), attempt(() => Mc_403.s())]);
// c-let
class Mc_404 { m(): any { return v404(3, 4); } static s(): any { return v404(3, 4); } }
const mc_404 = new Mc_404();
const mearly_404 = [attempt(() => mc_404.m()), attempt(() => Mc_404.s())];
let v404 = named;
check(404, [...mearly_404, attempt(() => mc_404.m()), attempt(() => Mc_404.s())]);
// c-paramtype
class Mc_405 { m(): any { return v405(3, 4); } static s(): any { return v405(3, 4); } }
const mc_405 = new Mc_405();
const mearly_405 = [attempt(() => mc_405.m()), attempt(() => Mc_405.s())];
const v405 = typedAdd;
check(405, [...mearly_405, attempt(() => mc_405.m()), attempt(() => Mc_405.s())]);
// c-typed-bool
class Mc_406 { m(): any { return v406(3, 4); } static s(): any { return v406(3, 4); } }
const mc_406 = new Mc_406();
const mearly_406 = [attempt(() => mc_406.m()), attempt(() => Mc_406.s())];
const v406 = typedLess;
check(406, [...mearly_406, attempt(() => mc_406.m()), attempt(() => Mc_406.s())]);
// c-typed-str
class Mc_407 { m(): any { return v407("a"); } static s(): any { return v407("a"); } }
const mc_407 = new Mc_407();
const mearly_407 = [attempt(() => mc_407.m()), attempt(() => Mc_407.s())];
const v407 = typedStr;
check(407, [...mearly_407, attempt(() => mc_407.m()), attempt(() => Mc_407.s())]);
// c-gen
class Mc_408 { m(): any { return typeof v408(); } static s(): any { return typeof v408(); } }
const mc_408 = new Mc_408();
const mearly_408 = [attempt(() => mc_408.m()), attempt(() => Mc_408.s())];
const v408 = genFn;
check(408, [...mearly_408, attempt(() => mc_408.m()), attempt(() => Mc_408.s())]);
// c-async
class Mc_409 { m(): any { return typeof v409(); } static s(): any { return typeof v409(); } }
const mc_409 = new Mc_409();
const mearly_409 = [attempt(() => mc_409.m()), attempt(() => Mc_409.s())];
const v409 = asyncFn;
check(409, [...mearly_409, attempt(() => mc_409.m()), attempt(() => Mc_409.s())]);
// c-tag-member
class Mc_410 { m(): any { return v410.t`a${1}b`; } static s(): any { return v410.t`a${1}b`; } }
const mc_410 = new Mc_410();
const mearly_410 = [attempt(() => mc_410.m()), attempt(() => Mc_410.s())];
const v410 = { t: tagger };
check(410, [...mearly_410, attempt(() => mc_410.m()), attempt(() => Mc_410.s())]);
// c-new-fn
class Mc_411 { m(): any { return typeof new (v411 as any)(1); } static s(): any { return typeof new (v411 as any)(1); } }
const mc_411 = new Mc_411();
const mearly_411 = [attempt(() => mc_411.m()), attempt(() => Mc_411.s())];
const v411 = OldPoint;
check(411, [...mearly_411, attempt(() => mc_411.m()), attempt(() => Mc_411.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
