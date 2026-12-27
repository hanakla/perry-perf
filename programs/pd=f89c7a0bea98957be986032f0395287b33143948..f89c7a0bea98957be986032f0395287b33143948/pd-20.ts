import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|n1","382":"!ReferenceError|n1","383":"!ReferenceError|n1","384":"!ReferenceError|n1","385":"!ReferenceError|n1","386":"!ReferenceError|n1","387":"!ReferenceError|n1","388":"!ReferenceError|n1","389":"!ReferenceError|n1","390":"!ReferenceError|n1","391":"!ReferenceError|n1","392":"!ReferenceError|n1","393":"!ReferenceError|n1","394":"!ReferenceError|n1","395":"!ReferenceError|n1","396":"!ReferenceError|n1","397":"!ReferenceError|n1","398":"!ReferenceError|n1","399":"!ReferenceError|n1","400":"!ReferenceError|n1"};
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
// a-strvar
function pd_381(q: any = (v381[one[0]]), v381: any = ["a", "b"]): any { return q; }
check(381, [attempt(() => (pd_381 as any)()), attempt(() => (pd_381 as any)(1))]);
// a-bool
function pd_382(q: any = (v382[0]), v382: any = [true, false]): any { return q; }
check(382, [attempt(() => (pd_382 as any)()), attempt(() => (pd_382 as any)(1))]);
// a-at
function pd_383(q: any = (v383.at(0)), v383: any = [10, 20, 30]): any { return q; }
check(383, [attempt(() => (pd_383 as any)()), attempt(() => (pd_383 as any)(1))]);
// a-indexof
function pd_384(q: any = (v384.indexOf(20)), v384: any = [10, 20, 30]): any { return q; }
check(384, [attempt(() => (pd_384 as any)()), attempt(() => (pd_384 as any)(1))]);
// a-loop3
function pd_385(q: any = ((() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })()), v385: any = [10, 20, 30]): any { return q; }
check(385, [attempt(() => (pd_385 as any)()), attempt(() => (pd_385 as any)(1))]);
// a-mask
function pd_386(q: any = ((() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })()), v386: any = [10, 20, 30, 40]): any { return q; }
check(386, [attempt(() => (pd_386 as any)()), attempt(() => (pd_386 as any)(1))]);
// a-if
function pd_387(q: any = ((() => { if (v387[0] === 10) return 1; return 2; })()), v387: any = [10, 20, 30]): any { return q; }
check(387, [attempt(() => (pd_387 as any)()), attempt(() => (pd_387 as any)(1))]);
// a-stmt
function pd_388(q: any = ((() => { const q = v388[0]; return q; })()), v388: any = [10, 20, 30]): any { return q; }
check(388, [attempt(() => (pd_388 as any)()), attempt(() => (pd_388 as any)(1))]);
// a-oob
function pd_389(q: any = (v389[5]), v389: any = [10, 20, 30]): any { return q; }
check(389, [attempt(() => (pd_389 as any)()), attempt(() => (pd_389 as any)(1))]);
// a-one
function pd_390(q: any = (v390[0]), v390: any = [10]): any { return q; }
check(390, [attempt(() => (pd_390 as any)()), attempt(() => (pd_390 as any)(1))]);
// a-neg
function pd_391(q: any = (v391[1]! * 2), v391: any = [10, -20]): any { return q; }
check(391, [attempt(() => (pd_391 as any)()), attempt(() => (pd_391 as any)(1))]);
// a-in-call
function pd_392(q: any = (id(v392[0])), v392: any = [10, 20]): any { return q; }
check(392, [attempt(() => (pd_392 as any)()), attempt(() => (pd_392 as any)(1))]);
// a-map-var
function pd_393(q: any = (pair.map((_, i) => v393[i]).join()), v393: any = [10, 20, 30]): any { return q; }
check(393, [attempt(() => (pd_393 as any)()), attempt(() => (pd_393 as any)(1))]);
// a-frozen
function pd_394(q: any = (v394[0]), v394: any = Object.freeze([10, 20])): any { return q; }
check(394, [attempt(() => (pd_394 as any)()), attempt(() => (pd_394 as any)(1))]);
// a-asconst
function pd_395(q: any = (v395[0]), v395: any = [10, 20] as const): any { return q; }
check(395, [attempt(() => (pd_395 as any)()), attempt(() => (pd_395 as any)(1))]);
// a-destruct-param
function pd_396(q: any = ((([p]: number[]) => p)(v396)), v396: any = [10, 20]): any { return q; }
check(396, [attempt(() => (pd_396 as any)()), attempt(() => (pd_396 as any)(1))]);
// c-stmt
function pd_397(q: any = ((() => { v397(3, 4); return 1; })()), v397: any = named): any { return q; }
check(397, [attempt(() => (pd_397 as any)()), attempt(() => (pd_397 as any)(1))]);
// c-nested
function pd_398(q: any = (v398(v398(1, 2), 3)), v398: any = named): any { return q; }
check(398, [attempt(() => (pd_398 as any)()), attempt(() => (pd_398 as any)(1))]);
// c-if
function pd_399(q: any = ((() => { if (v399(1, 2)) return 1; return 2; })()), v399: any = named): any { return q; }
check(399, [attempt(() => (pd_399 as any)()), attempt(() => (pd_399 as any)(1))]);
// c-arg
function pd_400(q: any = (id(v400(3, 4))), v400: any = named): any { return q; }
check(400, [attempt(() => (pd_400 as any)()), attempt(() => (pd_400 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
