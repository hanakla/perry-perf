import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"388":"!ReferenceError|n10","389":"!ReferenceError|uundefined","390":"!ReferenceError|n10","391":"!ReferenceError|n-40","392":"!ReferenceError|n10","393":"!ReferenceError|s10,20","394":"!ReferenceError|n10","395":"!ReferenceError|n10","396":"!ReferenceError|n10","397":"!ReferenceError|n1","398":"!ReferenceError|n6","399":"!ReferenceError|n1","400":"!ReferenceError|n7","401":"!ReferenceError|n2","402":"!ReferenceError|n0","403":"!ReferenceError|uundefined","404":"!ReferenceError|n7","405":"!ReferenceError|n7","406":"!ReferenceError|btrue","407":"!ReferenceError|saz"};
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
// a-stmt
const early_388 = attempt(use_388);
const v388 = [10, 20, 30];
function use_388(): any { return (() => { const q = v388[0]; return q; })(); }
check(388, [early_388, attempt(use_388)]);
// a-oob
const early_389 = attempt(use_389);
const v389 = [10, 20, 30];
function use_389(): any { return v389[5]; }
check(389, [early_389, attempt(use_389)]);
// a-one
const early_390 = attempt(use_390);
const v390 = [10];
function use_390(): any { return v390[0]; }
check(390, [early_390, attempt(use_390)]);
// a-neg
const early_391 = attempt(use_391);
const v391 = [10, -20];
function use_391(): any { return v391[1]! * 2; }
check(391, [early_391, attempt(use_391)]);
// a-in-call
const early_392 = attempt(use_392);
const v392 = [10, 20];
function use_392(): any { return id(v392[0]); }
check(392, [early_392, attempt(use_392)]);
// a-map-var
const early_393 = attempt(use_393);
const v393 = [10, 20, 30];
function use_393(): any { return pair.map((_, i) => v393[i]).join(); }
check(393, [early_393, attempt(use_393)]);
// a-frozen
const early_394 = attempt(use_394);
const v394 = Object.freeze([10, 20]);
function use_394(): any { return v394[0]; }
check(394, [early_394, attempt(use_394)]);
// a-asconst
const early_395 = attempt(use_395);
const v395 = [10, 20] as const;
function use_395(): any { return v395[0]; }
check(395, [early_395, attempt(use_395)]);
// a-destruct-param
const early_396 = attempt(use_396);
const v396 = [10, 20];
function use_396(): any { return (([p]: number[]) => p)(v396); }
check(396, [early_396, attempt(use_396)]);
// c-stmt
const early_397 = attempt(use_397);
const v397 = named;
function use_397(): any { return (() => { v397(3, 4); return 1; })(); }
check(397, [early_397, attempt(use_397)]);
// c-nested
const early_398 = attempt(use_398);
const v398 = named;
function use_398(): any { return v398(v398(1, 2), 3); }
check(398, [early_398, attempt(use_398)]);
// c-if
const early_399 = attempt(use_399);
const v399 = named;
function use_399(): any { return (() => { if (v399(1, 2)) return 1; return 2; })(); }
check(399, [early_399, attempt(use_399)]);
// c-arg
const early_400 = attempt(use_400);
const v400 = named;
function use_400(): any { return id(v400(3, 4)); }
check(400, [early_400, attempt(use_400)]);
// c-arrow-in
const early_401 = attempt(use_401);
const v401 = named;
function use_401(): any { return [1].map((x) => v401(x, 1))[0]; }
check(401, [early_401, attempt(use_401)]);
// c-noargs
const early_402 = attempt(use_402);
const v402 = counting;
function use_402(): any { return v402(); }
check(402, [early_402, attempt(use_402)]);
// c-void
const early_403 = attempt(use_403);
const v403 = empty;
function use_403(): any { return v403(1); }
check(403, [early_403, attempt(use_403)]);
// c-let
const early_404 = attempt(use_404);
let v404 = named;
function use_404(): any { return v404(3, 4); }
check(404, [early_404, attempt(use_404)]);
// c-paramtype
const early_405 = attempt(use_405);
const v405 = typedAdd;
function use_405(): any { return v405(3, 4); }
check(405, [early_405, attempt(use_405)]);
// c-typed-bool
const early_406 = attempt(use_406);
const v406 = typedLess;
function use_406(): any { return v406(3, 4); }
check(406, [early_406, attempt(use_406)]);
// c-typed-str
const early_407 = attempt(use_407);
const v407 = typedStr;
function use_407(): any { return v407("a"); }
check(407, [early_407, attempt(use_407)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
