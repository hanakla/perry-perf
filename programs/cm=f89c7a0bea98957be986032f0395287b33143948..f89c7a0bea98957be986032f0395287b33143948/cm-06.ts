import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|n15","102":"!ReferenceError|n3","103":"!ReferenceError|n3","104":"!ReferenceError|n3","105":"!ReferenceError|s3.0","106":"!ReferenceError|n3","107":"!ReferenceError|s3","108":"!ReferenceError|btrue","109":"!ReferenceError|n3","110":"!ReferenceError|n1","111":"!ReferenceError|n1","112":"!ReferenceError|n2","113":"!ReferenceError|n9","114":"!ReferenceError|n3","115":"!ReferenceError|n3","116":"!ReferenceError|n8","117":"!ReferenceError|sx","118":"!ReferenceError|sxb","119":"!ReferenceError|sbx","120":"!ReferenceError|snx"};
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
function cm_101(): string[] {
  class Early { m(): any { return Math.imul(v101, 5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v101 = 3;
  return [early, attempt(() => e.m())];
}
check(101, cm_101());
// num-math
function cm_102(): string[] {
  class Early { m(): any { return Math.max(v102, 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v102 = 3;
  return [early, attempt(() => e.m())];
}
check(102, cm_102());
// num-floor
function cm_103(): string[] {
  class Early { m(): any { return Math.floor(v103); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v103 = 3;
  return [early, attempt(() => e.m())];
}
check(103, cm_103());
// num-abs
function cm_104(): string[] {
  class Early { m(): any { return Math.abs(v104); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v104 = 3;
  return [early, attempt(() => e.m())];
}
check(104, cm_104());
// num-tofixed
function cm_105(): string[] {
  class Early { m(): any { return v105.toFixed(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v105 = 3;
  return [early, attempt(() => e.m())];
}
check(105, cm_105());
// num-number
function cm_106(): string[] {
  class Early { m(): any { return Number(v106); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v106 = 3;
  return [early, attempt(() => e.m())];
}
check(106, cm_106());
// num-string
function cm_107(): string[] {
  class Early { m(): any { return String(v107); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v107 = 3;
  return [early, attempt(() => e.m())];
}
check(107, cm_107());
// num-isint
function cm_108(): string[] {
  class Early { m(): any { return Number.isInteger(v108); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v108 = 3;
  return [early, attempt(() => e.m())];
}
check(108, cm_108());
// num-loop
function cm_109(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v109 = 3;
  return [early, attempt(() => e.m())];
}
check(109, cm_109());
// num-switch
function cm_110(): string[] {
  class Early { m(): any { return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v110 = 3;
  return [early, attempt(() => e.m())];
}
check(110, cm_110());
// num-switch2
function cm_111(): string[] {
  class Early { m(): any { return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v111 = 3;
  return [early, attempt(() => e.m())];
}
check(111, cm_111());
// num-u8
function cm_112(): string[] {
  class Early { m(): any { return bytes[v112]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v112 = 1;
  return [early, attempt(() => e.m())];
}
check(112, cm_112());
// num-u8set
function cm_113(): string[] {
  class Early { m(): any { return (bytes[v113] = 9); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v113 = 1;
  return [early, attempt(() => e.m())];
}
check(113, cm_113());
// num-newarr
function cm_114(): string[] {
  class Early { m(): any { return new Array(v114).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v114 = 3;
  return [early, attempt(() => e.m())];
}
check(114, cm_114());
// num-newu8
function cm_115(): string[] {
  class Early { m(): any { return new Uint8Array(v115).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v115 = 3;
  return [early, attempt(() => e.m())];
}
check(115, cm_115());
// num-pow
function cm_116(): string[] {
  class Early { m(): any { return 2 ** v116; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v116 = 3;
  return [early, attempt(() => e.m())];
}
check(116, cm_116());
// str-value
function cm_117(): string[] {
  class Early { m(): any { return v117; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v117 = "x";
  return [early, attempt(() => e.m())];
}
check(117, cm_117());
// str-add
function cm_118(): string[] {
  class Early { m(): any { return v118 + "b"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v118 = "x";
  return [early, attempt(() => e.m())];
}
check(118, cm_118());
// str-addl
function cm_119(): string[] {
  class Early { m(): any { return "b" + v119; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v119 = "x";
  return [early, attempt(() => e.m())];
}
check(119, cm_119());
// str-tpl
function cm_120(): string[] {
  class Early { m(): any { return `n${v120}`; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v120 = "x";
  return [early, attempt(() => e.m())];
}
check(120, cm_120());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
