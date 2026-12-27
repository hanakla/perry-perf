import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|!ReferenceError|n15|n15","102":"!ReferenceError|!ReferenceError|n3|n3","103":"!ReferenceError|!ReferenceError|n3|n3","104":"!ReferenceError|!ReferenceError|n3|n3","105":"!ReferenceError|!ReferenceError|s3.0|s3.0","106":"!ReferenceError|!ReferenceError|n3|n3","107":"!ReferenceError|!ReferenceError|s3|s3","108":"!ReferenceError|!ReferenceError|btrue|btrue","109":"!ReferenceError|!ReferenceError|n3|n3","110":"!ReferenceError|!ReferenceError|n1|n1","111":"!ReferenceError|!ReferenceError|n1|n1","112":"!ReferenceError|!ReferenceError|n2|n2","113":"!ReferenceError|!ReferenceError|n9|n9","114":"!ReferenceError|!ReferenceError|n3|n3","115":"!ReferenceError|!ReferenceError|n3|n3","116":"!ReferenceError|!ReferenceError|n8|n8","117":"!ReferenceError|!ReferenceError|sx|sx","118":"!ReferenceError|!ReferenceError|sxb|sxb","119":"!ReferenceError|!ReferenceError|sbx|sbx","120":"!ReferenceError|!ReferenceError|snx|snx"};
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
class Mc_101 { m(): any { return Math.imul(v101, 5); } static s(): any { return Math.imul(v101, 5); } }
const mc_101 = new Mc_101();
const mearly_101 = [attempt(() => mc_101.m()), attempt(() => Mc_101.s())];
const v101 = 3;
check(101, [...mearly_101, attempt(() => mc_101.m()), attempt(() => Mc_101.s())]);
// num-math
class Mc_102 { m(): any { return Math.max(v102, 1); } static s(): any { return Math.max(v102, 1); } }
const mc_102 = new Mc_102();
const mearly_102 = [attempt(() => mc_102.m()), attempt(() => Mc_102.s())];
const v102 = 3;
check(102, [...mearly_102, attempt(() => mc_102.m()), attempt(() => Mc_102.s())]);
// num-floor
class Mc_103 { m(): any { return Math.floor(v103); } static s(): any { return Math.floor(v103); } }
const mc_103 = new Mc_103();
const mearly_103 = [attempt(() => mc_103.m()), attempt(() => Mc_103.s())];
const v103 = 3;
check(103, [...mearly_103, attempt(() => mc_103.m()), attempt(() => Mc_103.s())]);
// num-abs
class Mc_104 { m(): any { return Math.abs(v104); } static s(): any { return Math.abs(v104); } }
const mc_104 = new Mc_104();
const mearly_104 = [attempt(() => mc_104.m()), attempt(() => Mc_104.s())];
const v104 = 3;
check(104, [...mearly_104, attempt(() => mc_104.m()), attempt(() => Mc_104.s())]);
// num-tofixed
class Mc_105 { m(): any { return v105.toFixed(1); } static s(): any { return v105.toFixed(1); } }
const mc_105 = new Mc_105();
const mearly_105 = [attempt(() => mc_105.m()), attempt(() => Mc_105.s())];
const v105 = 3;
check(105, [...mearly_105, attempt(() => mc_105.m()), attempt(() => Mc_105.s())]);
// num-number
class Mc_106 { m(): any { return Number(v106); } static s(): any { return Number(v106); } }
const mc_106 = new Mc_106();
const mearly_106 = [attempt(() => mc_106.m()), attempt(() => Mc_106.s())];
const v106 = 3;
check(106, [...mearly_106, attempt(() => mc_106.m()), attempt(() => Mc_106.s())]);
// num-string
class Mc_107 { m(): any { return String(v107); } static s(): any { return String(v107); } }
const mc_107 = new Mc_107();
const mearly_107 = [attempt(() => mc_107.m()), attempt(() => Mc_107.s())];
const v107 = 3;
check(107, [...mearly_107, attempt(() => mc_107.m()), attempt(() => Mc_107.s())]);
// num-isint
class Mc_108 { m(): any { return Number.isInteger(v108); } static s(): any { return Number.isInteger(v108); } }
const mc_108 = new Mc_108();
const mearly_108 = [attempt(() => mc_108.m()), attempt(() => Mc_108.s())];
const v108 = 3;
check(108, [...mearly_108, attempt(() => mc_108.m()), attempt(() => Mc_108.s())]);
// num-loop
class Mc_109 { m(): any { return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })(); } static s(): any { return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })(); } }
const mc_109 = new Mc_109();
const mearly_109 = [attempt(() => mc_109.m()), attempt(() => Mc_109.s())];
const v109 = 3;
check(109, [...mearly_109, attempt(() => mc_109.m()), attempt(() => Mc_109.s())]);
// num-switch
class Mc_110 { m(): any { return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })(); } static s(): any { return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })(); } }
const mc_110 = new Mc_110();
const mearly_110 = [attempt(() => mc_110.m()), attempt(() => Mc_110.s())];
const v110 = 3;
check(110, [...mearly_110, attempt(() => mc_110.m()), attempt(() => Mc_110.s())]);
// num-switch2
class Mc_111 { m(): any { return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })(); } static s(): any { return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })(); } }
const mc_111 = new Mc_111();
const mearly_111 = [attempt(() => mc_111.m()), attempt(() => Mc_111.s())];
const v111 = 3;
check(111, [...mearly_111, attempt(() => mc_111.m()), attempt(() => Mc_111.s())]);
// num-u8
class Mc_112 { m(): any { return bytes[v112]; } static s(): any { return bytes[v112]; } }
const mc_112 = new Mc_112();
const mearly_112 = [attempt(() => mc_112.m()), attempt(() => Mc_112.s())];
const v112 = 1;
check(112, [...mearly_112, attempt(() => mc_112.m()), attempt(() => Mc_112.s())]);
// num-u8set
class Mc_113 { m(): any { return (bytes[v113] = 9); } static s(): any { return (bytes[v113] = 9); } }
const mc_113 = new Mc_113();
const mearly_113 = [attempt(() => mc_113.m()), attempt(() => Mc_113.s())];
const v113 = 1;
check(113, [...mearly_113, attempt(() => mc_113.m()), attempt(() => Mc_113.s())]);
// num-newarr
class Mc_114 { m(): any { return new Array(v114).length; } static s(): any { return new Array(v114).length; } }
const mc_114 = new Mc_114();
const mearly_114 = [attempt(() => mc_114.m()), attempt(() => Mc_114.s())];
const v114 = 3;
check(114, [...mearly_114, attempt(() => mc_114.m()), attempt(() => Mc_114.s())]);
// num-newu8
class Mc_115 { m(): any { return new Uint8Array(v115).length; } static s(): any { return new Uint8Array(v115).length; } }
const mc_115 = new Mc_115();
const mearly_115 = [attempt(() => mc_115.m()), attempt(() => Mc_115.s())];
const v115 = 3;
check(115, [...mearly_115, attempt(() => mc_115.m()), attempt(() => Mc_115.s())]);
// num-pow
class Mc_116 { m(): any { return 2 ** v116; } static s(): any { return 2 ** v116; } }
const mc_116 = new Mc_116();
const mearly_116 = [attempt(() => mc_116.m()), attempt(() => Mc_116.s())];
const v116 = 3;
check(116, [...mearly_116, attempt(() => mc_116.m()), attempt(() => Mc_116.s())]);
// str-value
class Mc_117 { m(): any { return v117; } static s(): any { return v117; } }
const mc_117 = new Mc_117();
const mearly_117 = [attempt(() => mc_117.m()), attempt(() => Mc_117.s())];
const v117 = "x";
check(117, [...mearly_117, attempt(() => mc_117.m()), attempt(() => Mc_117.s())]);
// str-add
class Mc_118 { m(): any { return v118 + "b"; } static s(): any { return v118 + "b"; } }
const mc_118 = new Mc_118();
const mearly_118 = [attempt(() => mc_118.m()), attempt(() => Mc_118.s())];
const v118 = "x";
check(118, [...mearly_118, attempt(() => mc_118.m()), attempt(() => Mc_118.s())]);
// str-addl
class Mc_119 { m(): any { return "b" + v119; } static s(): any { return "b" + v119; } }
const mc_119 = new Mc_119();
const mearly_119 = [attempt(() => mc_119.m()), attempt(() => Mc_119.s())];
const v119 = "x";
check(119, [...mearly_119, attempt(() => mc_119.m()), attempt(() => Mc_119.s())]);
// str-tpl
class Mc_120 { m(): any { return `n${v120}`; } static s(): any { return `n${v120}`; } }
const mc_120 = new Mc_120();
const mearly_120 = [attempt(() => mc_120.m()), attempt(() => Mc_120.s())];
const v120 = "x";
check(120, [...mearly_120, attempt(() => mc_120.m()), attempt(() => Mc_120.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
