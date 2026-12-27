import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|n2","162":"!ReferenceError|n1","163":"!ReferenceError|btrue","164":"!ReferenceError|uundefined","165":"!ReferenceError|n10","166":"!ReferenceError|n30","167":"!ReferenceError|n3","168":"!ReferenceError|n5","169":"!ReferenceError|n4","170":"!ReferenceError|n30","171":"!ReferenceError|n3","172":"!ReferenceError|s11,21,31","173":"!ReferenceError|n60","174":"!ReferenceError|n60","175":"!ReferenceError|n60","176":"!ReferenceError|n30","177":"!ReferenceError|btrue","178":"!ReferenceError|n20","179":"!ReferenceError|n3","180":"!ReferenceError|btrue"};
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
// undef-if
function cm_161(): string[] {
  class Early { m(): any { return (() => { if (v161) return 1; return 2; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v161 = undefined;
  return [early, attempt(() => e.m())];
}
check(161, cm_161());
// undef-coal
function cm_162(): string[] {
  class Early { m(): any { return v162 ?? 1; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v162 = undefined;
  return [early, attempt(() => e.m())];
}
check(162, cm_162());
// undef-not
function cm_163(): string[] {
  class Early { m(): any { return !v163; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v163 = undefined;
  return [early, attempt(() => e.m())];
}
check(163, cm_163());
// null-opt
function cm_164(): string[] {
  class Early { m(): any { return v164?.x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v164 = null as any;
  return [early, attempt(() => e.m())];
}
check(164, cm_164());
// arr-0
function cm_165(): string[] {
  class Early { m(): any { return v165[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v165 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(165, cm_165());
// arr-2
function cm_166(): string[] {
  class Early { m(): any { return v166[2]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v166 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(166, cm_166());
// arr-length
function cm_167(): string[] {
  class Early { m(): any { return v167.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v167 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(167, cm_167());
// arr-set
function cm_168(): string[] {
  class Early { m(): any { return (v168[1] = 5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v168 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(168, cm_168());
// arr-push
function cm_169(): string[] {
  class Early { m(): any { return v169.push(4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v169 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(169, cm_169());
// arr-pop
function cm_170(): string[] {
  class Early { m(): any { return v170.pop(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v170 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(170, cm_170());
// arr-spread
function cm_171(): string[] {
  class Early { m(): any { return [...v171].length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v171 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(171, cm_171());
// arr-map
function cm_172(): string[] {
  class Early { m(): any { return v172.map((x) => x + 1).join(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v172 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(172, cm_172());
// arr-foreach
function cm_173(): string[] {
  class Early { m(): any { return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v173 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(173, cm_173());
// arr-forof
function cm_174(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (const x of v174) s += x; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v174 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(174, cm_174());
// arr-for
function cm_175(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v175 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(175, cm_175());
// arr-destruct
function cm_176(): string[] {
  class Early { m(): any { return (() => { const [a, b] = v176; return a + b; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v176 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(176, cm_176());
// arr-includes
function cm_177(): string[] {
  class Early { m(): any { return v177.includes(20); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v177 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(177, cm_177());
// arr-var-index
function cm_178(): string[] {
  class Early { m(): any { return v178[one[0]]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v178 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(178, cm_178());
// arr-2d
function cm_179(): string[] {
  class Early { m(): any { return v179[1][0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v179 = [[1, 2], [3, 4]];
  return [early, attempt(() => e.m())];
}
check(179, cm_179());
// arr-isarray
function cm_180(): string[] {
  class Early { m(): any { return Array.isArray(v180); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v180 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(180, cm_180());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
