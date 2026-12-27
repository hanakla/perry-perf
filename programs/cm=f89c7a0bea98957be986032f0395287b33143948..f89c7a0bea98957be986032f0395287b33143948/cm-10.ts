import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30","182":"!ReferenceError|n30","183":"!ReferenceError|n7","184":"!ReferenceError|n2","185":"!ReferenceError|n0","186":"!ReferenceError|sb","187":"!ReferenceError|n1","188":"!ReferenceError|n2","189":"!ReferenceError|n7","190":"!ReferenceError|n2","191":"!ReferenceError|n0","192":"!ReferenceError|n2","193":"!ReferenceError|n2","194":"!ReferenceError|n1","195":"!ReferenceError|btrue","196":"!ReferenceError|n3","197":"!ReferenceError|n3","198":"!ReferenceError|n1","199":"!ReferenceError|btrue","200":"!ReferenceError|n2"};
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
// arr-join
function cm_181(): string[] {
  class Early { m(): any { return v181.join("-"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v181 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(181, cm_181());
// arr-mathmax
function cm_182(): string[] {
  class Early { m(): any { return Math.max(...v182); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v182 = [10, 20, 30];
  return [early, attempt(() => e.m())];
}
check(182, cm_182());
// arr-callspread
function cm_183(): string[] {
  class Early { m(): any { return named(...(v183 as [number, number])); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v183 = [3, 4];
  return [early, attempt(() => e.m())];
}
check(183, cm_183());
// arr-pushspread
function cm_184(): string[] {
  class Early { m(): any { return (() => { const q: number[] = []; q.push(...v184); return q.length; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v184 = [3, 4];
  return [early, attempt(() => e.m())];
}
check(184, cm_184());
// arr-empty
function cm_185(): string[] {
  class Early { m(): any { return v185.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v185 = [] as any[];
  return [early, attempt(() => e.m())];
}
check(185, cm_185());
// arr-strings
function cm_186(): string[] {
  class Early { m(): any { return v186[1]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v186 = ["a", "b"];
  return [early, attempt(() => e.m())];
}
check(186, cm_186());
// u8-0
function cm_187(): string[] {
  class Early { m(): any { return v187[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v187 = new Uint8Array([1, 2]);
  return [early, attempt(() => e.m())];
}
check(187, cm_187());
// u8-length
function cm_188(): string[] {
  class Early { m(): any { return v188.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v188 = new Uint8Array([1, 2]);
  return [early, attempt(() => e.m())];
}
check(188, cm_188());
// u8-set
function cm_189(): string[] {
  class Early { m(): any { return (v189[0] = 7); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v189 = new Uint8Array([1, 2]);
  return [early, attempt(() => e.m())];
}
check(189, cm_189());
// u8-bytelen
function cm_190(): string[] {
  class Early { m(): any { return v190.byteLength; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v190 = new Uint8Array([1, 2]);
  return [early, attempt(() => e.m())];
}
check(190, cm_190());
// f64-0
function cm_191(): string[] {
  class Early { m(): any { return v191[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v191 = new Float64Array(2);
  return [early, attempt(() => e.m())];
}
check(191, cm_191());
// map-get
function cm_192(): string[] {
  class Early { m(): any { return v192.get(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v192 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(192, cm_192());
// map-set
function cm_193(): string[] {
  class Early { m(): any { return v193.set(3, 4).size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v193 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(193, cm_193());
// map-size
function cm_194(): string[] {
  class Early { m(): any { return v194.size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v194 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(194, cm_194());
// map-has
function cm_195(): string[] {
  class Early { m(): any { return v195.has(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v195 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(195, cm_195());
// map-forof
function cm_196(): string[] {
  class Early { m(): any { return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v196 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(196, cm_196());
// map-foreach
function cm_197(): string[] {
  class Early { m(): any { return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v197 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(197, cm_197());
// map-clear
function cm_198(): string[] {
  class Early { m(): any { return (v198.clear(), 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v198 = new Map([[1, 2]]);
  return [early, attempt(() => e.m())];
}
check(198, cm_198());
// set-has
function cm_199(): string[] {
  class Early { m(): any { return v199.has(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v199 = new Set([1]);
  return [early, attempt(() => e.m())];
}
check(199, cm_199());
// set-add
function cm_200(): string[] {
  class Early { m(): any { return v200.add(2).size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v200 = new Set([1]);
  return [early, attempt(() => e.m())];
}
check(200, cm_200());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
