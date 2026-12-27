import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|n1","82":"!ReferenceError|n1","83":"!ReferenceError|n1","84":"!ReferenceError|n1","85":"!ReferenceError|n1","86":"!ReferenceError|n1","87":"!ReferenceError|n1","88":"!ReferenceError|n1","89":"!ReferenceError|n1","90":"!ReferenceError|n1","91":"!ReferenceError|n1","92":"!ReferenceError|n1","93":"!ReferenceError|n1","94":"!ReferenceError|n1","95":"!ReferenceError|n1","96":"!ReferenceError|n1","97":"!ReferenceError|n1","98":"!ReferenceError|n1","99":"!ReferenceError|n1","100":"!ReferenceError|n1"};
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
function pd_81(q: any = (v81 + 1), v81: any = 3): any { return q; }
check(81, [attempt(() => (pd_81 as any)()), attempt(() => (pd_81 as any)(1))]);
// num-mul
function pd_82(q: any = (v82 * 2), v82: any = 3): any { return q; }
check(82, [attempt(() => (pd_82 as any)()), attempt(() => (pd_82 as any)(1))]);
// num-or0
function pd_83(q: any = (v83 | 0), v83: any = 3): any { return q; }
check(83, [attempt(() => (pd_83 as any)()), attempt(() => (pd_83 as any)(1))]);
// num-and
function pd_84(q: any = (v84 & 1), v84: any = 3): any { return q; }
check(84, [attempt(() => (pd_84 as any)()), attempt(() => (pd_84 as any)(1))]);
// num-shift
function pd_85(q: any = (1 << v85), v85: any = 3): any { return q; }
check(85, [attempt(() => (pd_85 as any)()), attempt(() => (pd_85 as any)(1))]);
// num-eq
function pd_86(q: any = (v86 === 3), v86: any = 3): any { return q; }
check(86, [attempt(() => (pd_86 as any)()), attempt(() => (pd_86 as any)(1))]);
// num-ne
function pd_87(q: any = (v87 !== 3), v87: any = 3): any { return q; }
check(87, [attempt(() => (pd_87 as any)()), attempt(() => (pd_87 as any)(1))]);
// num-lt
function pd_88(q: any = (v88 < 4), v88: any = 3): any { return q; }
check(88, [attempt(() => (pd_88 as any)()), attempt(() => (pd_88 as any)(1))]);
// num-neg
function pd_89(q: any = (-v89), v89: any = 3): any { return q; }
check(89, [attempt(() => (pd_89 as any)()), attempt(() => (pd_89 as any)(1))]);
// num-not
function pd_90(q: any = (~v90), v90: any = 3): any { return q; }
check(90, [attempt(() => (pd_90 as any)()), attempt(() => (pd_90 as any)(1))]);
// num-tpl
function pd_91(q: any = (`n${v91}`), v91: any = 3): any { return q; }
check(91, [attempt(() => (pd_91 as any)()), attempt(() => (pd_91 as any)(1))]);
// num-if
function pd_92(q: any = ((() => { if (v92) return 1; return 2; })()), v92: any = 3): any { return q; }
check(92, [attempt(() => (pd_92 as any)()), attempt(() => (pd_92 as any)(1))]);
// num-ifcmp
function pd_93(q: any = ((() => { if (v93 === 3) return 1; return 2; })()), v93: any = 3): any { return q; }
check(93, [attempt(() => (pd_93 as any)()), attempt(() => (pd_93 as any)(1))]);
// num-self
function pd_94(q: any = (v94 === v94), v94: any = 3): any { return q; }
check(94, [attempt(() => (pd_94 as any)()), attempt(() => (pd_94 as any)(1))]);
// num-sub-self
function pd_95(q: any = (v95 - v95), v95: any = 3): any { return q; }
check(95, [attempt(() => (pd_95 as any)()), attempt(() => (pd_95 as any)(1))]);
// num-mul0
function pd_96(q: any = (v96 * 0), v96: any = 3): any { return q; }
check(96, [attempt(() => (pd_96 as any)()), attempt(() => (pd_96 as any)(1))]);
// num-float
function pd_97(q: any = (v97 + 1), v97: any = 2.5): any { return q; }
check(97, [attempt(() => (pd_97 as any)()), attempt(() => (pd_97 as any)(1))]);
// num-index
function pd_98(q: any = (pair[v98]), v98: any = 1): any { return q; }
check(98, [attempt(() => (pd_98 as any)()), attempt(() => (pd_98 as any)(1))]);
// num-index-set
function pd_99(q: any = ((scratch[v99] = 5)), v99: any = 1): any { return q; }
check(99, [attempt(() => (pd_99 as any)()), attempt(() => (pd_99 as any)(1))]);
// num-mod
function pd_100(q: any = (7 % v100), v100: any = 3): any { return q; }
check(100, [attempt(() => (pd_100 as any)()), attempt(() => (pd_100 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
