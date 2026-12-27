import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|n4","82":"!ReferenceError|n6","83":"!ReferenceError|n3","84":"!ReferenceError|n1","85":"!ReferenceError|n8","86":"!ReferenceError|btrue","87":"!ReferenceError|bfalse","88":"!ReferenceError|btrue","89":"!ReferenceError|n-3","90":"!ReferenceError|n-4","91":"!ReferenceError|sn3","92":"!ReferenceError|n1","93":"!ReferenceError|n1","94":"!ReferenceError|btrue","95":"!ReferenceError|n0","96":"!ReferenceError|n0","97":"!ReferenceError|n3.5","98":"!ReferenceError|n4","99":"!ReferenceError|n5","100":"!ReferenceError|n1"};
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
function cm_81(): string[] {
  class Early { m(): any { return v81 + 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v81 = 3;
  return [early, attempt(() => e.m())];
}
check(81, cm_81());
// num-mul
function cm_82(): string[] {
  class Early { m(): any { return v82 * 2; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v82 = 3;
  return [early, attempt(() => e.m())];
}
check(82, cm_82());
// num-or0
function cm_83(): string[] {
  class Early { m(): any { return v83 | 0; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v83 = 3;
  return [early, attempt(() => e.m())];
}
check(83, cm_83());
// num-and
function cm_84(): string[] {
  class Early { m(): any { return v84 & 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v84 = 3;
  return [early, attempt(() => e.m())];
}
check(84, cm_84());
// num-shift
function cm_85(): string[] {
  class Early { m(): any { return 1 << v85; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v85 = 3;
  return [early, attempt(() => e.m())];
}
check(85, cm_85());
// num-eq
function cm_86(): string[] {
  class Early { m(): any { return v86 === 3; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v86 = 3;
  return [early, attempt(() => e.m())];
}
check(86, cm_86());
// num-ne
function cm_87(): string[] {
  class Early { m(): any { return v87 !== 3; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v87 = 3;
  return [early, attempt(() => e.m())];
}
check(87, cm_87());
// num-lt
function cm_88(): string[] {
  class Early { m(): any { return v88 < 4; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v88 = 3;
  return [early, attempt(() => e.m())];
}
check(88, cm_88());
// num-neg
function cm_89(): string[] {
  class Early { m(): any { return -v89; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v89 = 3;
  return [early, attempt(() => e.m())];
}
check(89, cm_89());
// num-not
function cm_90(): string[] {
  class Early { m(): any { return ~v90; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v90 = 3;
  return [early, attempt(() => e.m())];
}
check(90, cm_90());
// num-tpl
function cm_91(): string[] {
  class Early { m(): any { return `n${v91}`; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v91 = 3;
  return [early, attempt(() => e.m())];
}
check(91, cm_91());
// num-if
function cm_92(): string[] {
  class Early { m(): any { return (() => { if (v92) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v92 = 3;
  return [early, attempt(() => e.m())];
}
check(92, cm_92());
// num-ifcmp
function cm_93(): string[] {
  class Early { m(): any { return (() => { if (v93 === 3) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v93 = 3;
  return [early, attempt(() => e.m())];
}
check(93, cm_93());
// num-self
function cm_94(): string[] {
  class Early { m(): any { return v94 === v94; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v94 = 3;
  return [early, attempt(() => e.m())];
}
check(94, cm_94());
// num-sub-self
function cm_95(): string[] {
  class Early { m(): any { return v95 - v95; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v95 = 3;
  return [early, attempt(() => e.m())];
}
check(95, cm_95());
// num-mul0
function cm_96(): string[] {
  class Early { m(): any { return v96 * 0; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v96 = 3;
  return [early, attempt(() => e.m())];
}
check(96, cm_96());
// num-float
function cm_97(): string[] {
  class Early { m(): any { return v97 + 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v97 = 2.5;
  return [early, attempt(() => e.m())];
}
check(97, cm_97());
// num-index
function cm_98(): string[] {
  class Early { m(): any { return pair[v98]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v98 = 1;
  return [early, attempt(() => e.m())];
}
check(98, cm_98());
// num-index-set
function cm_99(): string[] {
  class Early { m(): any { return (scratch[v99] = 5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v99 = 1;
  return [early, attempt(() => e.m())];
}
check(99, cm_99());
// num-mod
function cm_100(): string[] {
  class Early { m(): any { return 7 % v100; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v100 = 3;
  return [early, attempt(() => e.m())];
}
check(100, cm_100());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
