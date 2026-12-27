import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError","102":"!ReferenceError|n3|!ReferenceError","103":"!ReferenceError|n3|!ReferenceError","104":"!ReferenceError|n3|!ReferenceError","105":"!ReferenceError|s3.0|!ReferenceError","106":"!ReferenceError|n3|!ReferenceError","107":"!ReferenceError|s3|!ReferenceError","108":"!ReferenceError|btrue|!ReferenceError","109":"!ReferenceError|n3|!ReferenceError","110":"!ReferenceError|n1|!ReferenceError","111":"!ReferenceError|n1|!ReferenceError","112":"!ReferenceError|n2|!ReferenceError","113":"!ReferenceError|n9|!ReferenceError","114":"!ReferenceError|n3|!ReferenceError","115":"!ReferenceError|n3|!ReferenceError","116":"!ReferenceError|n8|!ReferenceError","117":"!ReferenceError|sx|!ReferenceError","118":"!ReferenceError|sxb|!ReferenceError","119":"!ReferenceError|sbx|!ReferenceError","120":"!ReferenceError|snx|!ReferenceError"};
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
function* ge_101(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v101 = 3;
      yield Math.imul(v101, 5);
      return;
    default:
      yield Math.imul(v101, 5);
  }
}
function gr_101(at: number): any { const g = ge_101(at); g.next(); return g.next().value; }
check(101, [attempt(() => gr_101(1)), attempt(() => gr_101(0)), attempt(() => gr_101(1))]);
// num-math
function* ge_102(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v102 = 3;
      yield Math.max(v102, 1);
      return;
    default:
      yield Math.max(v102, 1);
  }
}
function gr_102(at: number): any { const g = ge_102(at); g.next(); return g.next().value; }
check(102, [attempt(() => gr_102(1)), attempt(() => gr_102(0)), attempt(() => gr_102(1))]);
// num-floor
function* ge_103(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v103 = 3;
      yield Math.floor(v103);
      return;
    default:
      yield Math.floor(v103);
  }
}
function gr_103(at: number): any { const g = ge_103(at); g.next(); return g.next().value; }
check(103, [attempt(() => gr_103(1)), attempt(() => gr_103(0)), attempt(() => gr_103(1))]);
// num-abs
function* ge_104(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v104 = 3;
      yield Math.abs(v104);
      return;
    default:
      yield Math.abs(v104);
  }
}
function gr_104(at: number): any { const g = ge_104(at); g.next(); return g.next().value; }
check(104, [attempt(() => gr_104(1)), attempt(() => gr_104(0)), attempt(() => gr_104(1))]);
// num-tofixed
function* ge_105(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v105 = 3;
      yield v105.toFixed(1);
      return;
    default:
      yield v105.toFixed(1);
  }
}
function gr_105(at: number): any { const g = ge_105(at); g.next(); return g.next().value; }
check(105, [attempt(() => gr_105(1)), attempt(() => gr_105(0)), attempt(() => gr_105(1))]);
// num-number
function* ge_106(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v106 = 3;
      yield Number(v106);
      return;
    default:
      yield Number(v106);
  }
}
function gr_106(at: number): any { const g = ge_106(at); g.next(); return g.next().value; }
check(106, [attempt(() => gr_106(1)), attempt(() => gr_106(0)), attempt(() => gr_106(1))]);
// num-string
function* ge_107(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v107 = 3;
      yield String(v107);
      return;
    default:
      yield String(v107);
  }
}
function gr_107(at: number): any { const g = ge_107(at); g.next(); return g.next().value; }
check(107, [attempt(() => gr_107(1)), attempt(() => gr_107(0)), attempt(() => gr_107(1))]);
// num-isint
function* ge_108(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v108 = 3;
      yield Number.isInteger(v108);
      return;
    default:
      yield Number.isInteger(v108);
  }
}
function gr_108(at: number): any { const g = ge_108(at); g.next(); return g.next().value; }
check(108, [attempt(() => gr_108(1)), attempt(() => gr_108(0)), attempt(() => gr_108(1))]);
// num-loop
function* ge_109(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v109 = 3;
      yield (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
  }
}
function gr_109(at: number): any { const g = ge_109(at); g.next(); return g.next().value; }
check(109, [attempt(() => gr_109(1)), attempt(() => gr_109(0)), attempt(() => gr_109(1))]);
// num-switch
function* ge_110(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v110 = 3;
      yield (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
      return;
    default:
      yield (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
  }
}
function gr_110(at: number): any { const g = ge_110(at); g.next(); return g.next().value; }
check(110, [attempt(() => gr_110(1)), attempt(() => gr_110(0)), attempt(() => gr_110(1))]);
// num-switch2
function* ge_111(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v111 = 3;
      yield (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
      return;
    default:
      yield (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
  }
}
function gr_111(at: number): any { const g = ge_111(at); g.next(); return g.next().value; }
check(111, [attempt(() => gr_111(1)), attempt(() => gr_111(0)), attempt(() => gr_111(1))]);
// num-u8
function* ge_112(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v112 = 1;
      yield bytes[v112];
      return;
    default:
      yield bytes[v112];
  }
}
function gr_112(at: number): any { const g = ge_112(at); g.next(); return g.next().value; }
check(112, [attempt(() => gr_112(1)), attempt(() => gr_112(0)), attempt(() => gr_112(1))]);
// num-u8set
function* ge_113(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v113 = 1;
      yield (bytes[v113] = 9);
      return;
    default:
      yield (bytes[v113] = 9);
  }
}
function gr_113(at: number): any { const g = ge_113(at); g.next(); return g.next().value; }
check(113, [attempt(() => gr_113(1)), attempt(() => gr_113(0)), attempt(() => gr_113(1))]);
// num-newarr
function* ge_114(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v114 = 3;
      yield new Array(v114).length;
      return;
    default:
      yield new Array(v114).length;
  }
}
function gr_114(at: number): any { const g = ge_114(at); g.next(); return g.next().value; }
check(114, [attempt(() => gr_114(1)), attempt(() => gr_114(0)), attempt(() => gr_114(1))]);
// num-newu8
function* ge_115(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v115 = 3;
      yield new Uint8Array(v115).length;
      return;
    default:
      yield new Uint8Array(v115).length;
  }
}
function gr_115(at: number): any { const g = ge_115(at); g.next(); return g.next().value; }
check(115, [attempt(() => gr_115(1)), attempt(() => gr_115(0)), attempt(() => gr_115(1))]);
// num-pow
function* ge_116(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v116 = 3;
      yield 2 ** v116;
      return;
    default:
      yield 2 ** v116;
  }
}
function gr_116(at: number): any { const g = ge_116(at); g.next(); return g.next().value; }
check(116, [attempt(() => gr_116(1)), attempt(() => gr_116(0)), attempt(() => gr_116(1))]);
// str-value
function* ge_117(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v117 = "x";
      yield v117;
      return;
    default:
      yield v117;
  }
}
function gr_117(at: number): any { const g = ge_117(at); g.next(); return g.next().value; }
check(117, [attempt(() => gr_117(1)), attempt(() => gr_117(0)), attempt(() => gr_117(1))]);
// str-add
function* ge_118(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v118 = "x";
      yield v118 + "b";
      return;
    default:
      yield v118 + "b";
  }
}
function gr_118(at: number): any { const g = ge_118(at); g.next(); return g.next().value; }
check(118, [attempt(() => gr_118(1)), attempt(() => gr_118(0)), attempt(() => gr_118(1))]);
// str-addl
function* ge_119(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v119 = "x";
      yield "b" + v119;
      return;
    default:
      yield "b" + v119;
  }
}
function gr_119(at: number): any { const g = ge_119(at); g.next(); return g.next().value; }
check(119, [attempt(() => gr_119(1)), attempt(() => gr_119(0)), attempt(() => gr_119(1))]);
// str-tpl
function* ge_120(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v120 = "x";
      yield `n${v120}`;
      return;
    default:
      yield `n${v120}`;
  }
}
function gr_120(at: number): any { const g = ge_120(at); g.next(); return g.next().value; }
check(120, [attempt(() => gr_120(1)), attempt(() => gr_120(0)), attempt(() => gr_120(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
