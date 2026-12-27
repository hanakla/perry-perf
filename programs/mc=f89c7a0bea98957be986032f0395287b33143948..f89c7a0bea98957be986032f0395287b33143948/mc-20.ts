import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|!ReferenceError|sb|sb","382":"!ReferenceError|!ReferenceError|btrue|btrue","383":"!ReferenceError|!ReferenceError|n10|n10","384":"!ReferenceError|!ReferenceError|n1|n1","385":"!ReferenceError|!ReferenceError|n60|n60","386":"!ReferenceError|!ReferenceError|n100|n100","387":"!ReferenceError|!ReferenceError|n1|n1","388":"!ReferenceError|!ReferenceError|n10|n10","389":"!ReferenceError|!ReferenceError|uundefined|uundefined","390":"!ReferenceError|!ReferenceError|n10|n10","391":"!ReferenceError|!ReferenceError|n-40|n-40","392":"!ReferenceError|!ReferenceError|n10|n10","393":"!ReferenceError|!ReferenceError|s10,20|s10,20","394":"!ReferenceError|!ReferenceError|n10|n10","395":"!ReferenceError|!ReferenceError|n10|n10","396":"!ReferenceError|!ReferenceError|n10|n10","397":"!ReferenceError|!ReferenceError|n1|n1","398":"!ReferenceError|!ReferenceError|n6|n6","399":"!ReferenceError|!ReferenceError|n1|n1","400":"!ReferenceError|!ReferenceError|n7|n7"};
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
class Mc_381 { m(): any { return v381[one[0]]; } static s(): any { return v381[one[0]]; } }
const mc_381 = new Mc_381();
const mearly_381 = [attempt(() => mc_381.m()), attempt(() => Mc_381.s())];
const v381 = ["a", "b"];
check(381, [...mearly_381, attempt(() => mc_381.m()), attempt(() => Mc_381.s())]);
// a-bool
class Mc_382 { m(): any { return v382[0]; } static s(): any { return v382[0]; } }
const mc_382 = new Mc_382();
const mearly_382 = [attempt(() => mc_382.m()), attempt(() => Mc_382.s())];
const v382 = [true, false];
check(382, [...mearly_382, attempt(() => mc_382.m()), attempt(() => Mc_382.s())]);
// a-at
class Mc_383 { m(): any { return v383.at(0); } static s(): any { return v383.at(0); } }
const mc_383 = new Mc_383();
const mearly_383 = [attempt(() => mc_383.m()), attempt(() => Mc_383.s())];
const v383 = [10, 20, 30];
check(383, [...mearly_383, attempt(() => mc_383.m()), attempt(() => Mc_383.s())]);
// a-indexof
class Mc_384 { m(): any { return v384.indexOf(20); } static s(): any { return v384.indexOf(20); } }
const mc_384 = new Mc_384();
const mearly_384 = [attempt(() => mc_384.m()), attempt(() => Mc_384.s())];
const v384 = [10, 20, 30];
check(384, [...mearly_384, attempt(() => mc_384.m()), attempt(() => Mc_384.s())]);
// a-loop3
class Mc_385 { m(): any { return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })(); } static s(): any { return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })(); } }
const mc_385 = new Mc_385();
const mearly_385 = [attempt(() => mc_385.m()), attempt(() => Mc_385.s())];
const v385 = [10, 20, 30];
check(385, [...mearly_385, attempt(() => mc_385.m()), attempt(() => Mc_385.s())]);
// a-mask
class Mc_386 { m(): any { return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })(); } static s(): any { return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })(); } }
const mc_386 = new Mc_386();
const mearly_386 = [attempt(() => mc_386.m()), attempt(() => Mc_386.s())];
const v386 = [10, 20, 30, 40];
check(386, [...mearly_386, attempt(() => mc_386.m()), attempt(() => Mc_386.s())]);
// a-if
class Mc_387 { m(): any { return (() => { if (v387[0] === 10) return 1; return 2; })(); } static s(): any { return (() => { if (v387[0] === 10) return 1; return 2; })(); } }
const mc_387 = new Mc_387();
const mearly_387 = [attempt(() => mc_387.m()), attempt(() => Mc_387.s())];
const v387 = [10, 20, 30];
check(387, [...mearly_387, attempt(() => mc_387.m()), attempt(() => Mc_387.s())]);
// a-stmt
class Mc_388 { m(): any { return (() => { const q = v388[0]; return q; })(); } static s(): any { return (() => { const q = v388[0]; return q; })(); } }
const mc_388 = new Mc_388();
const mearly_388 = [attempt(() => mc_388.m()), attempt(() => Mc_388.s())];
const v388 = [10, 20, 30];
check(388, [...mearly_388, attempt(() => mc_388.m()), attempt(() => Mc_388.s())]);
// a-oob
class Mc_389 { m(): any { return v389[5]; } static s(): any { return v389[5]; } }
const mc_389 = new Mc_389();
const mearly_389 = [attempt(() => mc_389.m()), attempt(() => Mc_389.s())];
const v389 = [10, 20, 30];
check(389, [...mearly_389, attempt(() => mc_389.m()), attempt(() => Mc_389.s())]);
// a-one
class Mc_390 { m(): any { return v390[0]; } static s(): any { return v390[0]; } }
const mc_390 = new Mc_390();
const mearly_390 = [attempt(() => mc_390.m()), attempt(() => Mc_390.s())];
const v390 = [10];
check(390, [...mearly_390, attempt(() => mc_390.m()), attempt(() => Mc_390.s())]);
// a-neg
class Mc_391 { m(): any { return v391[1]! * 2; } static s(): any { return v391[1]! * 2; } }
const mc_391 = new Mc_391();
const mearly_391 = [attempt(() => mc_391.m()), attempt(() => Mc_391.s())];
const v391 = [10, -20];
check(391, [...mearly_391, attempt(() => mc_391.m()), attempt(() => Mc_391.s())]);
// a-in-call
class Mc_392 { m(): any { return id(v392[0]); } static s(): any { return id(v392[0]); } }
const mc_392 = new Mc_392();
const mearly_392 = [attempt(() => mc_392.m()), attempt(() => Mc_392.s())];
const v392 = [10, 20];
check(392, [...mearly_392, attempt(() => mc_392.m()), attempt(() => Mc_392.s())]);
// a-map-var
class Mc_393 { m(): any { return pair.map((_, i) => v393[i]).join(); } static s(): any { return pair.map((_, i) => v393[i]).join(); } }
const mc_393 = new Mc_393();
const mearly_393 = [attempt(() => mc_393.m()), attempt(() => Mc_393.s())];
const v393 = [10, 20, 30];
check(393, [...mearly_393, attempt(() => mc_393.m()), attempt(() => Mc_393.s())]);
// a-frozen
class Mc_394 { m(): any { return v394[0]; } static s(): any { return v394[0]; } }
const mc_394 = new Mc_394();
const mearly_394 = [attempt(() => mc_394.m()), attempt(() => Mc_394.s())];
const v394 = Object.freeze([10, 20]);
check(394, [...mearly_394, attempt(() => mc_394.m()), attempt(() => Mc_394.s())]);
// a-asconst
class Mc_395 { m(): any { return v395[0]; } static s(): any { return v395[0]; } }
const mc_395 = new Mc_395();
const mearly_395 = [attempt(() => mc_395.m()), attempt(() => Mc_395.s())];
const v395 = [10, 20] as const;
check(395, [...mearly_395, attempt(() => mc_395.m()), attempt(() => Mc_395.s())]);
// a-destruct-param
class Mc_396 { m(): any { return (([p]: number[]) => p)(v396); } static s(): any { return (([p]: number[]) => p)(v396); } }
const mc_396 = new Mc_396();
const mearly_396 = [attempt(() => mc_396.m()), attempt(() => Mc_396.s())];
const v396 = [10, 20];
check(396, [...mearly_396, attempt(() => mc_396.m()), attempt(() => Mc_396.s())]);
// c-stmt
class Mc_397 { m(): any { return (() => { v397(3, 4); return 1; })(); } static s(): any { return (() => { v397(3, 4); return 1; })(); } }
const mc_397 = new Mc_397();
const mearly_397 = [attempt(() => mc_397.m()), attempt(() => Mc_397.s())];
const v397 = named;
check(397, [...mearly_397, attempt(() => mc_397.m()), attempt(() => Mc_397.s())]);
// c-nested
class Mc_398 { m(): any { return v398(v398(1, 2), 3); } static s(): any { return v398(v398(1, 2), 3); } }
const mc_398 = new Mc_398();
const mearly_398 = [attempt(() => mc_398.m()), attempt(() => Mc_398.s())];
const v398 = named;
check(398, [...mearly_398, attempt(() => mc_398.m()), attempt(() => Mc_398.s())]);
// c-if
class Mc_399 { m(): any { return (() => { if (v399(1, 2)) return 1; return 2; })(); } static s(): any { return (() => { if (v399(1, 2)) return 1; return 2; })(); } }
const mc_399 = new Mc_399();
const mearly_399 = [attempt(() => mc_399.m()), attempt(() => Mc_399.s())];
const v399 = named;
check(399, [...mearly_399, attempt(() => mc_399.m()), attempt(() => Mc_399.s())]);
// c-arg
class Mc_400 { m(): any { return id(v400(3, 4)); } static s(): any { return id(v400(3, 4)); } }
const mc_400 = new Mc_400();
const mearly_400 = [attempt(() => mc_400.m()), attempt(() => Mc_400.s())];
const v400 = named;
check(400, [...mearly_400, attempt(() => mc_400.m()), attempt(() => Mc_400.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
