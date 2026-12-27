import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|sb|!ReferenceError","382":"!ReferenceError|btrue|!ReferenceError","383":"!ReferenceError|n10|!ReferenceError","384":"!ReferenceError|n1|!ReferenceError","385":"!ReferenceError|n60|!ReferenceError","386":"!ReferenceError|n100|!ReferenceError","387":"!ReferenceError|n1|!ReferenceError","388":"!ReferenceError|n10|!ReferenceError","389":"!ReferenceError|uundefined|!ReferenceError","390":"!ReferenceError|n10|!ReferenceError","391":"!ReferenceError|n-40|!ReferenceError","392":"!ReferenceError|n10|!ReferenceError","393":"!ReferenceError|s10,20|!ReferenceError","394":"!ReferenceError|n10|!ReferenceError","395":"!ReferenceError|n10|!ReferenceError","396":"!ReferenceError|n10|!ReferenceError","397":"!ReferenceError|n1|!ReferenceError","398":"!ReferenceError|n6|!ReferenceError","399":"!ReferenceError|n1|!ReferenceError","400":"!ReferenceError|n7|!ReferenceError"};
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
function* ge_381(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v381 = ["a", "b"];
      yield v381[one[0]];
      return;
    default:
      yield v381[one[0]];
  }
}
function gr_381(at: number): any { const g = ge_381(at); g.next(); return g.next().value; }
check(381, [attempt(() => gr_381(1)), attempt(() => gr_381(0)), attempt(() => gr_381(1))]);
// a-bool
function* ge_382(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v382 = [true, false];
      yield v382[0];
      return;
    default:
      yield v382[0];
  }
}
function gr_382(at: number): any { const g = ge_382(at); g.next(); return g.next().value; }
check(382, [attempt(() => gr_382(1)), attempt(() => gr_382(0)), attempt(() => gr_382(1))]);
// a-at
function* ge_383(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v383 = [10, 20, 30];
      yield v383.at(0);
      return;
    default:
      yield v383.at(0);
  }
}
function gr_383(at: number): any { const g = ge_383(at); g.next(); return g.next().value; }
check(383, [attempt(() => gr_383(1)), attempt(() => gr_383(0)), attempt(() => gr_383(1))]);
// a-indexof
function* ge_384(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v384 = [10, 20, 30];
      yield v384.indexOf(20);
      return;
    default:
      yield v384.indexOf(20);
  }
}
function gr_384(at: number): any { const g = ge_384(at); g.next(); return g.next().value; }
check(384, [attempt(() => gr_384(1)), attempt(() => gr_384(0)), attempt(() => gr_384(1))]);
// a-loop3
function* ge_385(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v385 = [10, 20, 30];
      yield (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
  }
}
function gr_385(at: number): any { const g = ge_385(at); g.next(); return g.next().value; }
check(385, [attempt(() => gr_385(1)), attempt(() => gr_385(0)), attempt(() => gr_385(1))]);
// a-mask
function* ge_386(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v386 = [10, 20, 30, 40];
      yield (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
  }
}
function gr_386(at: number): any { const g = ge_386(at); g.next(); return g.next().value; }
check(386, [attempt(() => gr_386(1)), attempt(() => gr_386(0)), attempt(() => gr_386(1))]);
// a-if
function* ge_387(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v387 = [10, 20, 30];
      yield (() => { if (v387[0] === 10) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v387[0] === 10) return 1; return 2; })();
  }
}
function gr_387(at: number): any { const g = ge_387(at); g.next(); return g.next().value; }
check(387, [attempt(() => gr_387(1)), attempt(() => gr_387(0)), attempt(() => gr_387(1))]);
// a-stmt
function* ge_388(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v388 = [10, 20, 30];
      yield (() => { const q = v388[0]; return q; })();
      return;
    default:
      yield (() => { const q = v388[0]; return q; })();
  }
}
function gr_388(at: number): any { const g = ge_388(at); g.next(); return g.next().value; }
check(388, [attempt(() => gr_388(1)), attempt(() => gr_388(0)), attempt(() => gr_388(1))]);
// a-oob
function* ge_389(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v389 = [10, 20, 30];
      yield v389[5];
      return;
    default:
      yield v389[5];
  }
}
function gr_389(at: number): any { const g = ge_389(at); g.next(); return g.next().value; }
check(389, [attempt(() => gr_389(1)), attempt(() => gr_389(0)), attempt(() => gr_389(1))]);
// a-one
function* ge_390(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v390 = [10];
      yield v390[0];
      return;
    default:
      yield v390[0];
  }
}
function gr_390(at: number): any { const g = ge_390(at); g.next(); return g.next().value; }
check(390, [attempt(() => gr_390(1)), attempt(() => gr_390(0)), attempt(() => gr_390(1))]);
// a-neg
function* ge_391(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v391 = [10, -20];
      yield v391[1]! * 2;
      return;
    default:
      yield v391[1]! * 2;
  }
}
function gr_391(at: number): any { const g = ge_391(at); g.next(); return g.next().value; }
check(391, [attempt(() => gr_391(1)), attempt(() => gr_391(0)), attempt(() => gr_391(1))]);
// a-in-call
function* ge_392(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v392 = [10, 20];
      yield id(v392[0]);
      return;
    default:
      yield id(v392[0]);
  }
}
function gr_392(at: number): any { const g = ge_392(at); g.next(); return g.next().value; }
check(392, [attempt(() => gr_392(1)), attempt(() => gr_392(0)), attempt(() => gr_392(1))]);
// a-map-var
function* ge_393(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v393 = [10, 20, 30];
      yield pair.map((_, i) => v393[i]).join();
      return;
    default:
      yield pair.map((_, i) => v393[i]).join();
  }
}
function gr_393(at: number): any { const g = ge_393(at); g.next(); return g.next().value; }
check(393, [attempt(() => gr_393(1)), attempt(() => gr_393(0)), attempt(() => gr_393(1))]);
// a-frozen
function* ge_394(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v394 = Object.freeze([10, 20]);
      yield v394[0];
      return;
    default:
      yield v394[0];
  }
}
function gr_394(at: number): any { const g = ge_394(at); g.next(); return g.next().value; }
check(394, [attempt(() => gr_394(1)), attempt(() => gr_394(0)), attempt(() => gr_394(1))]);
// a-asconst
function* ge_395(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v395 = [10, 20] as const;
      yield v395[0];
      return;
    default:
      yield v395[0];
  }
}
function gr_395(at: number): any { const g = ge_395(at); g.next(); return g.next().value; }
check(395, [attempt(() => gr_395(1)), attempt(() => gr_395(0)), attempt(() => gr_395(1))]);
// a-destruct-param
function* ge_396(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v396 = [10, 20];
      yield (([p]: number[]) => p)(v396);
      return;
    default:
      yield (([p]: number[]) => p)(v396);
  }
}
function gr_396(at: number): any { const g = ge_396(at); g.next(); return g.next().value; }
check(396, [attempt(() => gr_396(1)), attempt(() => gr_396(0)), attempt(() => gr_396(1))]);
// c-stmt
function* ge_397(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v397 = named;
      yield (() => { v397(3, 4); return 1; })();
      return;
    default:
      yield (() => { v397(3, 4); return 1; })();
  }
}
function gr_397(at: number): any { const g = ge_397(at); g.next(); return g.next().value; }
check(397, [attempt(() => gr_397(1)), attempt(() => gr_397(0)), attempt(() => gr_397(1))]);
// c-nested
function* ge_398(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v398 = named;
      yield v398(v398(1, 2), 3);
      return;
    default:
      yield v398(v398(1, 2), 3);
  }
}
function gr_398(at: number): any { const g = ge_398(at); g.next(); return g.next().value; }
check(398, [attempt(() => gr_398(1)), attempt(() => gr_398(0)), attempt(() => gr_398(1))]);
// c-if
function* ge_399(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v399 = named;
      yield (() => { if (v399(1, 2)) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v399(1, 2)) return 1; return 2; })();
  }
}
function gr_399(at: number): any { const g = ge_399(at); g.next(); return g.next().value; }
check(399, [attempt(() => gr_399(1)), attempt(() => gr_399(0)), attempt(() => gr_399(1))]);
// c-arg
function* ge_400(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v400 = named;
      yield id(v400(3, 4));
      return;
    default:
      yield id(v400(3, 4));
  }
}
function gr_400(at: number): any { const g = ge_400(at); g.next(); return g.next().value; }
check(400, [attempt(() => gr_400(1)), attempt(() => gr_400(0)), attempt(() => gr_400(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
