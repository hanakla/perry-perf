import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError|sx1ax","142":"!ReferenceError|n1","143":"!ReferenceError|btrue","144":"!ReferenceError|n4","145":"!ReferenceError|n2","146":"!ReferenceError|n2","147":"!ReferenceError|n5","148":"!ReferenceError|ssymbol","149":"!ReferenceError|sfunction","150":"!ReferenceError|bfalse","151":"!ReferenceError|n1","152":"!ReferenceError|btrue","153":"!ReferenceError|n1","154":"!ReferenceError|btrue","155":"!ReferenceError|n2","156":"!ReferenceError|n2","157":"!ReferenceError|btrue","158":"!ReferenceError|n1","159":"!ReferenceError|btrue","160":"!ReferenceError|btrue"};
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
// str-concat-chain
function cm_141(): string[] {
  class Early { m(): any { return v141 + 1 + "a" + v141; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v141 = "x";
  return [early, attempt(() => e.m())];
}
check(141, cm_141());
// str-forin
function cm_142(): string[] {
  class Early { m(): any { return (() => { let n = 0; for (const c of v142) n++; return n; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v142 = "x";
  return [early, attempt(() => e.m())];
}
check(142, cm_142());
// str-cmp
function cm_143(): string[] {
  class Early { m(): any { return v143 < "y"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v143 = "x";
  return [early, attempt(() => e.m())];
}
check(143, cm_143());
// str-arrkey
function cm_144(): string[] {
  class Early { m(): any { return (pair as any)[v144]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v144 = "1";
  return [early, attempt(() => e.m())];
}
check(144, cm_144());
// str-classget
function cm_145(): string[] {
  class Early { m(): any { return (point as any)[v145]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v145 = "x";
  return [early, attempt(() => e.m())];
}
check(145, cm_145());
// str-classset
function cm_146(): string[] {
  class Early { m(): any { return ((point as any)[v146] = 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v146 = "x";
  return [early, attempt(() => e.m())];
}
check(146, cm_146());
// str-localset
function cm_147(): string[] {
  class Early { m(): any { return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v147 = "x";
  return [early, attempt(() => e.m())];
}
check(147, cm_147());
// sym-value
function cm_148(): string[] {
  class Early { m(): any { return typeof v148; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v148 = Symbol.iterator;
  return [early, attempt(() => e.m())];
}
check(148, cm_148());
// sym-key
function cm_149(): string[] {
  class Early { m(): any { return typeof (pair as any)[v149]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v149 = Symbol.iterator;
  return [early, attempt(() => e.m())];
}
check(149, cm_149());
// bool-not
function cm_150(): string[] {
  class Early { m(): any { return !v150; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v150 = true;
  return [early, attempt(() => e.m())];
}
check(150, cm_150());
// bool-and
function cm_151(): string[] {
  class Early { m(): any { return v151 && 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v151 = true;
  return [early, attempt(() => e.m())];
}
check(151, cm_151());
// bool-or
function cm_152(): string[] {
  class Early { m(): any { return v152 || 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v152 = true;
  return [early, attempt(() => e.m())];
}
check(152, cm_152());
// bool-tern
function cm_153(): string[] {
  class Early { m(): any { return (v153 ? 1 : 2); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v153 = true;
  return [early, attempt(() => e.m())];
}
check(153, cm_153());
// bool-eq
function cm_154(): string[] {
  class Early { m(): any { return v154 === true; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v154 = true;
  return [early, attempt(() => e.m())];
}
check(154, cm_154());
// bool-if
function cm_155(): string[] {
  class Early { m(): any { return (() => { if (v155) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v155 = false;
  return [early, attempt(() => e.m())];
}
check(155, cm_155());
// bool-while
function cm_156(): string[] {
  class Early { m(): any { return (() => { while (v156) {} return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v156 = false;
  return [early, attempt(() => e.m())];
}
check(156, cm_156());
// null-eq
function cm_157(): string[] {
  class Early { m(): any { return v157 === null; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v157 = null;
  return [early, attempt(() => e.m())];
}
check(157, cm_157());
// null-coal
function cm_158(): string[] {
  class Early { m(): any { return v158 ?? 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v158 = null;
  return [early, attempt(() => e.m())];
}
check(158, cm_158());
// null-loose
function cm_159(): string[] {
  class Early { m(): any { return v159 == undefined; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v159 = null;
  return [early, attempt(() => e.m())];
}
check(159, cm_159());
// undef-eq
function cm_160(): string[] {
  class Early { m(): any { return v160 === undefined; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v160 = undefined;
  return [early, attempt(() => e.m())];
}
check(160, cm_160());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
