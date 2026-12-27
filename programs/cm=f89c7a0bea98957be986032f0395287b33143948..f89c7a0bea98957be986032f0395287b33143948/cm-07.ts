import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|n1","122":"!ReferenceError|btrue","123":"!ReferenceError|btrue","124":"!ReferenceError|n1","125":"!ReferenceError|n1","126":"!ReferenceError|n1","127":"!ReferenceError|n1","128":"!ReferenceError|n3","129":"!ReferenceError|btrue","130":"!ReferenceError|btrue","131":"!ReferenceError|n7","132":"!ReferenceError|n3","133":"!ReferenceError|s{\"x\":1}","134":"!ReferenceError|snumber","135":"!ReferenceError|n120","136":"!ReferenceError|sx","137":"!ReferenceError|sX","138":"!ReferenceError|n2","139":"!ReferenceError|btrue","140":"!ReferenceError|snumber"};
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
// str-length
function cm_121(): string[] {
  class Early { m(): any { return v121.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v121 = "x";
  return [early, attempt(() => e.m())];
}
check(121, cm_121());
// str-eq
function cm_122(): string[] {
  class Early { m(): any { return v122 === "x"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v122 = "x";
  return [early, attempt(() => e.m())];
}
check(122, cm_122());
// str-ne
function cm_123(): string[] {
  class Early { m(): any { return (v123 as string) !== "y"; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v123 = "x";
  return [early, attempt(() => e.m())];
}
check(123, cm_123());
// str-get
function cm_124(): string[] {
  class Early { m(): any { return (rec as any)[v124]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v124 = "x";
  return [early, attempt(() => e.m())];
}
check(124, cm_124());
// str-set
function cm_125(): string[] {
  class Early { m(): any { return ((rec as any)[v125] = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v125 = "x";
  return [early, attempt(() => e.m())];
}
check(125, cm_125());
// str-set-new
function cm_126(): string[] {
  class Early { m(): any { return (({} as any)[v126] = 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v126 = "w";
  return [early, attempt(() => e.m())];
}
check(126, cm_126());
// str-update
function cm_127(): string[] {
  class Early { m(): any { return (rec as any)[v127]++; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v127 = "x";
  return [early, attempt(() => e.m())];
}
check(127, cm_127());
// str-compound
function cm_128(): string[] {
  class Early { m(): any { return ((rec as any)[v128] += 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v128 = "x";
  return [early, attempt(() => e.m())];
}
check(128, cm_128());
// str-delete
function cm_129(): string[] {
  class Early { m(): any { return delete (rec as any)[v129]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v129 = "nope";
  return [early, attempt(() => e.m())];
}
check(129, cm_129());
// str-in
function cm_130(): string[] {
  class Early { m(): any { return v130 in rec; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v130 = "x";
  return [early, attempt(() => e.m())];
}
check(130, cm_130());
// str-callkey
function cm_131(): string[] {
  class Early { m(): any { return (table as any)[v131](3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v131 = "add";
  return [early, attempt(() => e.m())];
}
check(131, cm_131());
// str-optkey
function cm_132(): string[] {
  class Early { m(): any { return (rec as any)?.[v132]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v132 = "x";
  return [early, attempt(() => e.m())];
}
check(132, cm_132());
// str-literal-key
function cm_133(): string[] {
  class Early { m(): any { return JSON.stringify({ [v133]: 1 }); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v133 = "x";
  return [early, attempt(() => e.m())];
}
check(133, cm_133());
// str-pattern-key
function cm_134(): string[] {
  class Early { m(): any { return (() => { const { [v134]: q } = rec as any; return typeof q; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v134 = "x";
  return [early, attempt(() => e.m())];
}
check(134, cm_134());
// str-charcode
function cm_135(): string[] {
  class Early { m(): any { return v135.charCodeAt(0); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v135 = "x";
  return [early, attempt(() => e.m())];
}
check(135, cm_135());
// str-index
function cm_136(): string[] {
  class Early { m(): any { return v136[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v136 = "x";
  return [early, attempt(() => e.m())];
}
check(136, cm_136());
// str-upper
function cm_137(): string[] {
  class Early { m(): any { return v137.toUpperCase(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v137 = "x";
  return [early, attempt(() => e.m())];
}
check(137, cm_137());
// str-spread
function cm_138(): string[] {
  class Early { m(): any { return [...v138].length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v138 = "xy";
  return [early, attempt(() => e.m())];
}
check(138, cm_138());
// str-hasown
function cm_139(): string[] {
  class Early { m(): any { return Object.hasOwn(rec, v139); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v139 = "x";
  return [early, attempt(() => e.m())];
}
check(139, cm_139());
// str-reflect
function cm_140(): string[] {
  class Early { m(): any { return typeof Reflect.get(rec, v140); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v140 = "x";
  return [early, attempt(() => e.m())];
}
check(140, cm_140());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
