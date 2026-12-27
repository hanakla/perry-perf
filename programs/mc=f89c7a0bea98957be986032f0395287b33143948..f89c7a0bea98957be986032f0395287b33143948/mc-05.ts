import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|!ReferenceError|n4|n4","82":"!ReferenceError|!ReferenceError|n6|n6","83":"!ReferenceError|!ReferenceError|n3|n3","84":"!ReferenceError|!ReferenceError|n1|n1","85":"!ReferenceError|!ReferenceError|n8|n8","86":"!ReferenceError|!ReferenceError|btrue|btrue","87":"!ReferenceError|!ReferenceError|bfalse|bfalse","88":"!ReferenceError|!ReferenceError|btrue|btrue","89":"!ReferenceError|!ReferenceError|n-3|n-3","90":"!ReferenceError|!ReferenceError|n-4|n-4","91":"!ReferenceError|!ReferenceError|sn3|sn3","92":"!ReferenceError|!ReferenceError|n1|n1","93":"!ReferenceError|!ReferenceError|n1|n1","94":"!ReferenceError|!ReferenceError|btrue|btrue","95":"!ReferenceError|!ReferenceError|n0|n0","96":"!ReferenceError|!ReferenceError|n0|n0","97":"!ReferenceError|!ReferenceError|n3.5|n3.5","98":"!ReferenceError|!ReferenceError|n4|n4","99":"!ReferenceError|!ReferenceError|n5|n5","100":"!ReferenceError|!ReferenceError|n1|n1"};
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
class Mc_81 { m(): any { return v81 + 1; } static s(): any { return v81 + 1; } }
const mc_81 = new Mc_81();
const mearly_81 = [attempt(() => mc_81.m()), attempt(() => Mc_81.s())];
const v81 = 3;
check(81, [...mearly_81, attempt(() => mc_81.m()), attempt(() => Mc_81.s())]);
// num-mul
class Mc_82 { m(): any { return v82 * 2; } static s(): any { return v82 * 2; } }
const mc_82 = new Mc_82();
const mearly_82 = [attempt(() => mc_82.m()), attempt(() => Mc_82.s())];
const v82 = 3;
check(82, [...mearly_82, attempt(() => mc_82.m()), attempt(() => Mc_82.s())]);
// num-or0
class Mc_83 { m(): any { return v83 | 0; } static s(): any { return v83 | 0; } }
const mc_83 = new Mc_83();
const mearly_83 = [attempt(() => mc_83.m()), attempt(() => Mc_83.s())];
const v83 = 3;
check(83, [...mearly_83, attempt(() => mc_83.m()), attempt(() => Mc_83.s())]);
// num-and
class Mc_84 { m(): any { return v84 & 1; } static s(): any { return v84 & 1; } }
const mc_84 = new Mc_84();
const mearly_84 = [attempt(() => mc_84.m()), attempt(() => Mc_84.s())];
const v84 = 3;
check(84, [...mearly_84, attempt(() => mc_84.m()), attempt(() => Mc_84.s())]);
// num-shift
class Mc_85 { m(): any { return 1 << v85; } static s(): any { return 1 << v85; } }
const mc_85 = new Mc_85();
const mearly_85 = [attempt(() => mc_85.m()), attempt(() => Mc_85.s())];
const v85 = 3;
check(85, [...mearly_85, attempt(() => mc_85.m()), attempt(() => Mc_85.s())]);
// num-eq
class Mc_86 { m(): any { return v86 === 3; } static s(): any { return v86 === 3; } }
const mc_86 = new Mc_86();
const mearly_86 = [attempt(() => mc_86.m()), attempt(() => Mc_86.s())];
const v86 = 3;
check(86, [...mearly_86, attempt(() => mc_86.m()), attempt(() => Mc_86.s())]);
// num-ne
class Mc_87 { m(): any { return v87 !== 3; } static s(): any { return v87 !== 3; } }
const mc_87 = new Mc_87();
const mearly_87 = [attempt(() => mc_87.m()), attempt(() => Mc_87.s())];
const v87 = 3;
check(87, [...mearly_87, attempt(() => mc_87.m()), attempt(() => Mc_87.s())]);
// num-lt
class Mc_88 { m(): any { return v88 < 4; } static s(): any { return v88 < 4; } }
const mc_88 = new Mc_88();
const mearly_88 = [attempt(() => mc_88.m()), attempt(() => Mc_88.s())];
const v88 = 3;
check(88, [...mearly_88, attempt(() => mc_88.m()), attempt(() => Mc_88.s())]);
// num-neg
class Mc_89 { m(): any { return -v89; } static s(): any { return -v89; } }
const mc_89 = new Mc_89();
const mearly_89 = [attempt(() => mc_89.m()), attempt(() => Mc_89.s())];
const v89 = 3;
check(89, [...mearly_89, attempt(() => mc_89.m()), attempt(() => Mc_89.s())]);
// num-not
class Mc_90 { m(): any { return ~v90; } static s(): any { return ~v90; } }
const mc_90 = new Mc_90();
const mearly_90 = [attempt(() => mc_90.m()), attempt(() => Mc_90.s())];
const v90 = 3;
check(90, [...mearly_90, attempt(() => mc_90.m()), attempt(() => Mc_90.s())]);
// num-tpl
class Mc_91 { m(): any { return `n${v91}`; } static s(): any { return `n${v91}`; } }
const mc_91 = new Mc_91();
const mearly_91 = [attempt(() => mc_91.m()), attempt(() => Mc_91.s())];
const v91 = 3;
check(91, [...mearly_91, attempt(() => mc_91.m()), attempt(() => Mc_91.s())]);
// num-if
class Mc_92 { m(): any { return (() => { if (v92) return 1; return 2; })(); } static s(): any { return (() => { if (v92) return 1; return 2; })(); } }
const mc_92 = new Mc_92();
const mearly_92 = [attempt(() => mc_92.m()), attempt(() => Mc_92.s())];
const v92 = 3;
check(92, [...mearly_92, attempt(() => mc_92.m()), attempt(() => Mc_92.s())]);
// num-ifcmp
class Mc_93 { m(): any { return (() => { if (v93 === 3) return 1; return 2; })(); } static s(): any { return (() => { if (v93 === 3) return 1; return 2; })(); } }
const mc_93 = new Mc_93();
const mearly_93 = [attempt(() => mc_93.m()), attempt(() => Mc_93.s())];
const v93 = 3;
check(93, [...mearly_93, attempt(() => mc_93.m()), attempt(() => Mc_93.s())]);
// num-self
class Mc_94 { m(): any { return v94 === v94; } static s(): any { return v94 === v94; } }
const mc_94 = new Mc_94();
const mearly_94 = [attempt(() => mc_94.m()), attempt(() => Mc_94.s())];
const v94 = 3;
check(94, [...mearly_94, attempt(() => mc_94.m()), attempt(() => Mc_94.s())]);
// num-sub-self
class Mc_95 { m(): any { return v95 - v95; } static s(): any { return v95 - v95; } }
const mc_95 = new Mc_95();
const mearly_95 = [attempt(() => mc_95.m()), attempt(() => Mc_95.s())];
const v95 = 3;
check(95, [...mearly_95, attempt(() => mc_95.m()), attempt(() => Mc_95.s())]);
// num-mul0
class Mc_96 { m(): any { return v96 * 0; } static s(): any { return v96 * 0; } }
const mc_96 = new Mc_96();
const mearly_96 = [attempt(() => mc_96.m()), attempt(() => Mc_96.s())];
const v96 = 3;
check(96, [...mearly_96, attempt(() => mc_96.m()), attempt(() => Mc_96.s())]);
// num-float
class Mc_97 { m(): any { return v97 + 1; } static s(): any { return v97 + 1; } }
const mc_97 = new Mc_97();
const mearly_97 = [attempt(() => mc_97.m()), attempt(() => Mc_97.s())];
const v97 = 2.5;
check(97, [...mearly_97, attempt(() => mc_97.m()), attempt(() => Mc_97.s())]);
// num-index
class Mc_98 { m(): any { return pair[v98]; } static s(): any { return pair[v98]; } }
const mc_98 = new Mc_98();
const mearly_98 = [attempt(() => mc_98.m()), attempt(() => Mc_98.s())];
const v98 = 1;
check(98, [...mearly_98, attempt(() => mc_98.m()), attempt(() => Mc_98.s())]);
// num-index-set
class Mc_99 { m(): any { return (scratch[v99] = 5); } static s(): any { return (scratch[v99] = 5); } }
const mc_99 = new Mc_99();
const mearly_99 = [attempt(() => mc_99.m()), attempt(() => Mc_99.s())];
const v99 = 1;
check(99, [...mearly_99, attempt(() => mc_99.m()), attempt(() => Mc_99.s())]);
// num-mod
class Mc_100 { m(): any { return 7 % v100; } static s(): any { return 7 % v100; } }
const mc_100 = new Mc_100();
const mearly_100 = [attempt(() => mc_100.m()), attempt(() => Mc_100.s())];
const v100 = 3;
check(100, [...mearly_100, attempt(() => mc_100.m()), attempt(() => Mc_100.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
