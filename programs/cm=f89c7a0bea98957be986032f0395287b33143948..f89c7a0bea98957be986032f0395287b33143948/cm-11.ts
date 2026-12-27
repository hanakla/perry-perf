import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|n1","202":"!ReferenceError|bfalse","203":"!ReferenceError|n6","204":"!ReferenceError|btrue","205":"!ReferenceError|n5","206":"!ReferenceError|btrue","207":"!ReferenceError|n1","208":"!ReferenceError|scut","209":"!ReferenceError|sa","210":"!ReferenceError|n5","211":"!ReferenceError|sm","212":"!ReferenceError|n1","213":"!ReferenceError|sobject","214":"!ReferenceError|n1","215":"!ReferenceError|btrue","216":"!ReferenceError|sobject","217":"!ReferenceError|sobject","218":"!ReferenceError|sobject","219":"!ReferenceError|btrue","220":"!ReferenceError|n2"};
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
// set-size
function cm_201(): string[] {
  class Early { m(): any { return v201.size; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v201 = new Set([1]);
  return [early, attempt(() => e.m())];
}
check(201, cm_201());
// weakmap
function cm_202(): string[] {
  class Early { m(): any { return v202.has({}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v202 = new WeakMap();
  return [early, attempt(() => e.m())];
}
check(202, cm_202());
// big-add
function cm_203(): string[] {
  class Early { m(): any { return v203 + 1n; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v203 = 5n;
  return [early, attempt(() => e.m())];
}
check(203, cm_203());
// big-eq
function cm_204(): string[] {
  class Early { m(): any { return v204 === 5n; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v204 = 5n;
  return [early, attempt(() => e.m())];
}
check(204, cm_204());
// big-value
function cm_205(): string[] {
  class Early { m(): any { return v205; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v205 = 5n;
  return [early, attempt(() => e.m())];
}
check(205, cm_205());
// re-test
function cm_206(): string[] {
  class Early { m(): any { return v206.test("a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v206 = /a/;
  return [early, attempt(() => e.m())];
}
check(206, cm_206());
// re-exec
function cm_207(): string[] {
  class Early { m(): any { return v207.exec("a")!.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v207 = /a/;
  return [early, attempt(() => e.m())];
}
check(207, cm_207());
// re-replace
function cm_208(): string[] {
  class Early { m(): any { return "cat".replace(v208, "u"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v208 = /a/;
  return [early, attempt(() => e.m())];
}
check(208, cm_208());
// re-source
function cm_209(): string[] {
  class Early { m(): any { return v209.source; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v209 = /a/;
  return [early, attempt(() => e.m())];
}
check(209, cm_209());
// date
function cm_210(): string[] {
  class Early { m(): any { return v210.getTime(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v210 = new Date(5);
  return [early, attempt(() => e.m())];
}
check(210, cm_210());
// err
function cm_211(): string[] {
  class Early { m(): any { return v211.message; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v211 = new Error("m");
  return [early, attempt(() => e.m())];
}
check(211, cm_211());
// proxy
function cm_212(): string[] {
  class Early { m(): any { return v212.x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v212 = new Proxy({ x: 1 }, {});
  return [early, attempt(() => e.m())];
}
check(212, cm_212());
// weakref
function cm_213(): string[] {
  class Early { m(): any { return typeof v213.deref(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v213 = new WeakRef(table);
  return [early, attempt(() => e.m())];
}
check(213, cm_213());
// b-keys
function cm_214(): string[] {
  class Early { m(): any { return v214({ a: 1 }).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v214 = Object.keys;
  return [early, attempt(() => e.m())];
}
check(214, cm_214());
// b-hasown
function cm_215(): string[] {
  class Early { m(): any { return v215({ a: 1 }, "a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v215 = Object.hasOwn;
  return [early, attempt(() => e.m())];
}
check(215, cm_215());
// b-defprop
function cm_216(): string[] {
  class Early { m(): any { return typeof v216({}, "a", { value: 1 }); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v216 = Object.defineProperty;
  return [early, attempt(() => e.m())];
}
check(216, cm_216());
// b-freeze
function cm_217(): string[] {
  class Early { m(): any { return typeof v217({}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v217 = Object.freeze;
  return [early, attempt(() => e.m())];
}
check(217, cm_217());
// b-assign
function cm_218(): string[] {
  class Early { m(): any { return typeof v218({}, {}); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v218 = Object.assign;
  return [early, attempt(() => e.m())];
}
check(218, cm_218());
// b-isarray
function cm_219(): string[] {
  class Early { m(): any { return v219([]); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v219 = Array.isArray;
  return [early, attempt(() => e.m())];
}
check(219, cm_219());
// b-arrayfrom
function cm_220(): string[] {
  class Early { m(): any { return v220([1, 2]).length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v220 = Array.from;
  return [early, attempt(() => e.m())];
}
check(220, cm_220());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
