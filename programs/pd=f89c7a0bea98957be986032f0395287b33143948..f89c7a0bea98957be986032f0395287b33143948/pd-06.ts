import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|n1","102":"!ReferenceError|n1","103":"!ReferenceError|n1","104":"!ReferenceError|n1","105":"!ReferenceError|n1","106":"!ReferenceError|n1","107":"!ReferenceError|n1","108":"!ReferenceError|n1","109":"!ReferenceError|n1","110":"!ReferenceError|n1","111":"!ReferenceError|n1","112":"!ReferenceError|n1","113":"!ReferenceError|n1","114":"!ReferenceError|n1","115":"!ReferenceError|n1","116":"!ReferenceError|n1","117":"!ReferenceError|n1","118":"!ReferenceError|n1","119":"!ReferenceError|n1","120":"!ReferenceError|n1"};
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
// num-imul
function pd_101(q: any = (Math.imul(v101, 5)), v101: any = 3): any { return q; }
check(101, [attempt(() => (pd_101 as any)()), attempt(() => (pd_101 as any)(1))]);
// num-math
function pd_102(q: any = (Math.max(v102, 1)), v102: any = 3): any { return q; }
check(102, [attempt(() => (pd_102 as any)()), attempt(() => (pd_102 as any)(1))]);
// num-floor
function pd_103(q: any = (Math.floor(v103)), v103: any = 3): any { return q; }
check(103, [attempt(() => (pd_103 as any)()), attempt(() => (pd_103 as any)(1))]);
// num-abs
function pd_104(q: any = (Math.abs(v104)), v104: any = 3): any { return q; }
check(104, [attempt(() => (pd_104 as any)()), attempt(() => (pd_104 as any)(1))]);
// num-tofixed
function pd_105(q: any = (v105.toFixed(1)), v105: any = 3): any { return q; }
check(105, [attempt(() => (pd_105 as any)()), attempt(() => (pd_105 as any)(1))]);
// num-number
function pd_106(q: any = (Number(v106)), v106: any = 3): any { return q; }
check(106, [attempt(() => (pd_106 as any)()), attempt(() => (pd_106 as any)(1))]);
// num-string
function pd_107(q: any = (String(v107)), v107: any = 3): any { return q; }
check(107, [attempt(() => (pd_107 as any)()), attempt(() => (pd_107 as any)(1))]);
// num-isint
function pd_108(q: any = (Number.isInteger(v108)), v108: any = 3): any { return q; }
check(108, [attempt(() => (pd_108 as any)()), attempt(() => (pd_108 as any)(1))]);
// num-loop
function pd_109(q: any = ((() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })()), v109: any = 3): any { return q; }
check(109, [attempt(() => (pd_109 as any)()), attempt(() => (pd_109 as any)(1))]);
// num-switch
function pd_110(q: any = ((() => { switch (3 as number) { case v110: return 1; default: return 2; } })()), v110: any = 3): any { return q; }
check(110, [attempt(() => (pd_110 as any)()), attempt(() => (pd_110 as any)(1))]);
// num-switch2
function pd_111(q: any = ((() => { switch (v111 as number) { case 3: return 1; default: return 2; } })()), v111: any = 3): any { return q; }
check(111, [attempt(() => (pd_111 as any)()), attempt(() => (pd_111 as any)(1))]);
// num-u8
function pd_112(q: any = (bytes[v112]), v112: any = 1): any { return q; }
check(112, [attempt(() => (pd_112 as any)()), attempt(() => (pd_112 as any)(1))]);
// num-u8set
function pd_113(q: any = ((bytes[v113] = 9)), v113: any = 1): any { return q; }
check(113, [attempt(() => (pd_113 as any)()), attempt(() => (pd_113 as any)(1))]);
// num-newarr
function pd_114(q: any = (new Array(v114).length), v114: any = 3): any { return q; }
check(114, [attempt(() => (pd_114 as any)()), attempt(() => (pd_114 as any)(1))]);
// num-newu8
function pd_115(q: any = (new Uint8Array(v115).length), v115: any = 3): any { return q; }
check(115, [attempt(() => (pd_115 as any)()), attempt(() => (pd_115 as any)(1))]);
// num-pow
function pd_116(q: any = (2 ** v116), v116: any = 3): any { return q; }
check(116, [attempt(() => (pd_116 as any)()), attempt(() => (pd_116 as any)(1))]);
// str-value
function pd_117(q: any = (v117), v117: any = "x"): any { return q; }
check(117, [attempt(() => (pd_117 as any)()), attempt(() => (pd_117 as any)(1))]);
// str-add
function pd_118(q: any = (v118 + "b"), v118: any = "x"): any { return q; }
check(118, [attempt(() => (pd_118 as any)()), attempt(() => (pd_118 as any)(1))]);
// str-addl
function pd_119(q: any = ("b" + v119), v119: any = "x"): any { return q; }
check(119, [attempt(() => (pd_119 as any)()), attempt(() => (pd_119 as any)(1))]);
// str-tpl
function pd_120(q: any = (`n${v120}`), v120: any = "x"): any { return q; }
check(120, [attempt(() => (pd_120 as any)()), attempt(() => (pd_120 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
