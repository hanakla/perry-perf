import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError","82":"!ReferenceError|n6|!ReferenceError","83":"!ReferenceError|n3|!ReferenceError","84":"!ReferenceError|n1|!ReferenceError","85":"!ReferenceError|n8|!ReferenceError","86":"!ReferenceError|btrue|!ReferenceError","87":"!ReferenceError|bfalse|!ReferenceError","88":"!ReferenceError|btrue|!ReferenceError","89":"!ReferenceError|n-3|!ReferenceError","90":"!ReferenceError|n-4|!ReferenceError","91":"!ReferenceError|sn3|!ReferenceError","92":"!ReferenceError|n1|!ReferenceError","93":"!ReferenceError|n1|!ReferenceError","94":"!ReferenceError|btrue|!ReferenceError","95":"!ReferenceError|n0|!ReferenceError","96":"!ReferenceError|n0|!ReferenceError","97":"!ReferenceError|n3.5|!ReferenceError","98":"!ReferenceError|n4|!ReferenceError","99":"!ReferenceError|n5|!ReferenceError","100":"!ReferenceError|n1|!ReferenceError"};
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
// num-add
function* ge_81(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v81 = 3;
      yield v81 + 1;
      return;
    default:
      yield v81 + 1;
  }
}
function gr_81(at: number): any { const g = ge_81(at); g.next(); return g.next().value; }
check(81, [attempt(() => gr_81(1)), attempt(() => gr_81(0)), attempt(() => gr_81(1))]);
// num-mul
function* ge_82(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v82 = 3;
      yield v82 * 2;
      return;
    default:
      yield v82 * 2;
  }
}
function gr_82(at: number): any { const g = ge_82(at); g.next(); return g.next().value; }
check(82, [attempt(() => gr_82(1)), attempt(() => gr_82(0)), attempt(() => gr_82(1))]);
// num-or0
function* ge_83(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v83 = 3;
      yield v83 | 0;
      return;
    default:
      yield v83 | 0;
  }
}
function gr_83(at: number): any { const g = ge_83(at); g.next(); return g.next().value; }
check(83, [attempt(() => gr_83(1)), attempt(() => gr_83(0)), attempt(() => gr_83(1))]);
// num-and
function* ge_84(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v84 = 3;
      yield v84 & 1;
      return;
    default:
      yield v84 & 1;
  }
}
function gr_84(at: number): any { const g = ge_84(at); g.next(); return g.next().value; }
check(84, [attempt(() => gr_84(1)), attempt(() => gr_84(0)), attempt(() => gr_84(1))]);
// num-shift
function* ge_85(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v85 = 3;
      yield 1 << v85;
      return;
    default:
      yield 1 << v85;
  }
}
function gr_85(at: number): any { const g = ge_85(at); g.next(); return g.next().value; }
check(85, [attempt(() => gr_85(1)), attempt(() => gr_85(0)), attempt(() => gr_85(1))]);
// num-eq
function* ge_86(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v86 = 3;
      yield v86 === 3;
      return;
    default:
      yield v86 === 3;
  }
}
function gr_86(at: number): any { const g = ge_86(at); g.next(); return g.next().value; }
check(86, [attempt(() => gr_86(1)), attempt(() => gr_86(0)), attempt(() => gr_86(1))]);
// num-ne
function* ge_87(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v87 = 3;
      yield v87 !== 3;
      return;
    default:
      yield v87 !== 3;
  }
}
function gr_87(at: number): any { const g = ge_87(at); g.next(); return g.next().value; }
check(87, [attempt(() => gr_87(1)), attempt(() => gr_87(0)), attempt(() => gr_87(1))]);
// num-lt
function* ge_88(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v88 = 3;
      yield v88 < 4;
      return;
    default:
      yield v88 < 4;
  }
}
function gr_88(at: number): any { const g = ge_88(at); g.next(); return g.next().value; }
check(88, [attempt(() => gr_88(1)), attempt(() => gr_88(0)), attempt(() => gr_88(1))]);
// num-neg
function* ge_89(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v89 = 3;
      yield -v89;
      return;
    default:
      yield -v89;
  }
}
function gr_89(at: number): any { const g = ge_89(at); g.next(); return g.next().value; }
check(89, [attempt(() => gr_89(1)), attempt(() => gr_89(0)), attempt(() => gr_89(1))]);
// num-not
function* ge_90(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v90 = 3;
      yield ~v90;
      return;
    default:
      yield ~v90;
  }
}
function gr_90(at: number): any { const g = ge_90(at); g.next(); return g.next().value; }
check(90, [attempt(() => gr_90(1)), attempt(() => gr_90(0)), attempt(() => gr_90(1))]);
// num-tpl
function* ge_91(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v91 = 3;
      yield `n${v91}`;
      return;
    default:
      yield `n${v91}`;
  }
}
function gr_91(at: number): any { const g = ge_91(at); g.next(); return g.next().value; }
check(91, [attempt(() => gr_91(1)), attempt(() => gr_91(0)), attempt(() => gr_91(1))]);
// num-if
function* ge_92(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v92 = 3;
      yield (() => { if (v92) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v92) return 1; return 2; })();
  }
}
function gr_92(at: number): any { const g = ge_92(at); g.next(); return g.next().value; }
check(92, [attempt(() => gr_92(1)), attempt(() => gr_92(0)), attempt(() => gr_92(1))]);
// num-ifcmp
function* ge_93(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v93 = 3;
      yield (() => { if (v93 === 3) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v93 === 3) return 1; return 2; })();
  }
}
function gr_93(at: number): any { const g = ge_93(at); g.next(); return g.next().value; }
check(93, [attempt(() => gr_93(1)), attempt(() => gr_93(0)), attempt(() => gr_93(1))]);
// num-self
function* ge_94(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v94 = 3;
      yield v94 === v94;
      return;
    default:
      yield v94 === v94;
  }
}
function gr_94(at: number): any { const g = ge_94(at); g.next(); return g.next().value; }
check(94, [attempt(() => gr_94(1)), attempt(() => gr_94(0)), attempt(() => gr_94(1))]);
// num-sub-self
function* ge_95(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v95 = 3;
      yield v95 - v95;
      return;
    default:
      yield v95 - v95;
  }
}
function gr_95(at: number): any { const g = ge_95(at); g.next(); return g.next().value; }
check(95, [attempt(() => gr_95(1)), attempt(() => gr_95(0)), attempt(() => gr_95(1))]);
// num-mul0
function* ge_96(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v96 = 3;
      yield v96 * 0;
      return;
    default:
      yield v96 * 0;
  }
}
function gr_96(at: number): any { const g = ge_96(at); g.next(); return g.next().value; }
check(96, [attempt(() => gr_96(1)), attempt(() => gr_96(0)), attempt(() => gr_96(1))]);
// num-float
function* ge_97(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v97 = 2.5;
      yield v97 + 1;
      return;
    default:
      yield v97 + 1;
  }
}
function gr_97(at: number): any { const g = ge_97(at); g.next(); return g.next().value; }
check(97, [attempt(() => gr_97(1)), attempt(() => gr_97(0)), attempt(() => gr_97(1))]);
// num-index
function* ge_98(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v98 = 1;
      yield pair[v98];
      return;
    default:
      yield pair[v98];
  }
}
function gr_98(at: number): any { const g = ge_98(at); g.next(); return g.next().value; }
check(98, [attempt(() => gr_98(1)), attempt(() => gr_98(0)), attempt(() => gr_98(1))]);
// num-index-set
function* ge_99(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v99 = 1;
      yield (scratch[v99] = 5);
      return;
    default:
      yield (scratch[v99] = 5);
  }
}
function gr_99(at: number): any { const g = ge_99(at); g.next(); return g.next().value; }
check(99, [attempt(() => gr_99(1)), attempt(() => gr_99(0)), attempt(() => gr_99(1))]);
// num-mod
function* ge_100(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v100 = 3;
      yield 7 % v100;
      return;
    default:
      yield 7 % v100;
  }
}
function gr_100(at: number): any { const g = ge_100(at); g.next(); return g.next().value; }
check(100, [attempt(() => gr_100(1)), attempt(() => gr_100(0)), attempt(() => gr_100(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
