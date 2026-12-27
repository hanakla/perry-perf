const want: Record<number, string> = {"81":"!ReferenceError|n4","82":"!ReferenceError|n6","83":"!ReferenceError|n3","84":"!ReferenceError|n1","85":"!ReferenceError|n8","86":"!ReferenceError|btrue","87":"!ReferenceError|bfalse","88":"!ReferenceError|btrue","89":"!ReferenceError|n-3","90":"!ReferenceError|n-4","91":"!ReferenceError|sn3","92":"!ReferenceError|n1","93":"!ReferenceError|n1","94":"!ReferenceError|btrue","95":"!ReferenceError|n0","96":"!ReferenceError|n0","97":"!ReferenceError|n3.5","98":"!ReferenceError|n4","99":"!ReferenceError|n5","100":"!ReferenceError|n1"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
const early_81 = attempt(use_81);
const v81 = 3;
function use_81(): any { return v81 + 1; }
check(81, [early_81, attempt(use_81)]);
// num-mul
const early_82 = attempt(use_82);
const v82 = 3;
function use_82(): any { return v82 * 2; }
check(82, [early_82, attempt(use_82)]);
// num-or0
const early_83 = attempt(use_83);
const v83 = 3;
function use_83(): any { return v83 | 0; }
check(83, [early_83, attempt(use_83)]);
// num-and
const early_84 = attempt(use_84);
const v84 = 3;
function use_84(): any { return v84 & 1; }
check(84, [early_84, attempt(use_84)]);
// num-shift
const early_85 = attempt(use_85);
const v85 = 3;
function use_85(): any { return 1 << v85; }
check(85, [early_85, attempt(use_85)]);
// num-eq
const early_86 = attempt(use_86);
const v86 = 3;
function use_86(): any { return v86 === 3; }
check(86, [early_86, attempt(use_86)]);
// num-ne
const early_87 = attempt(use_87);
const v87 = 3;
function use_87(): any { return v87 !== 3; }
check(87, [early_87, attempt(use_87)]);
// num-lt
const early_88 = attempt(use_88);
const v88 = 3;
function use_88(): any { return v88 < 4; }
check(88, [early_88, attempt(use_88)]);
// num-neg
const early_89 = attempt(use_89);
const v89 = 3;
function use_89(): any { return -v89; }
check(89, [early_89, attempt(use_89)]);
// num-not
const early_90 = attempt(use_90);
const v90 = 3;
function use_90(): any { return ~v90; }
check(90, [early_90, attempt(use_90)]);
// num-tpl
const early_91 = attempt(use_91);
const v91 = 3;
function use_91(): any { return `n${v91}`; }
check(91, [early_91, attempt(use_91)]);
// num-if
const early_92 = attempt(use_92);
const v92 = 3;
function use_92(): any { return (() => { if (v92) return 1; return 2; })(); }
check(92, [early_92, attempt(use_92)]);
// num-ifcmp
const early_93 = attempt(use_93);
const v93 = 3;
function use_93(): any { return (() => { if (v93 === 3) return 1; return 2; })(); }
check(93, [early_93, attempt(use_93)]);
// num-self
const early_94 = attempt(use_94);
const v94 = 3;
function use_94(): any { return v94 === v94; }
check(94, [early_94, attempt(use_94)]);
// num-sub-self
const early_95 = attempt(use_95);
const v95 = 3;
function use_95(): any { return v95 - v95; }
check(95, [early_95, attempt(use_95)]);
// num-mul0
const early_96 = attempt(use_96);
const v96 = 3;
function use_96(): any { return v96 * 0; }
check(96, [early_96, attempt(use_96)]);
// num-float
const early_97 = attempt(use_97);
const v97 = 2.5;
function use_97(): any { return v97 + 1; }
check(97, [early_97, attempt(use_97)]);
// num-index
const early_98 = attempt(use_98);
const v98 = 1;
function use_98(): any { return pair[v98]; }
check(98, [early_98, attempt(use_98)]);
// num-index-set
const early_99 = attempt(use_99);
const v99 = 1;
function use_99(): any { return (scratch[v99] = 5); }
check(99, [early_99, attempt(use_99)]);
// num-mod
const early_100 = attempt(use_100);
const v100 = 3;
function use_100(): any { return 7 % v100; }
check(100, [early_100, attempt(use_100)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
