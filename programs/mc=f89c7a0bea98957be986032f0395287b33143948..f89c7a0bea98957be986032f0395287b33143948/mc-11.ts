import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|!ReferenceError|n1|n1","202":"!ReferenceError|!ReferenceError|bfalse|bfalse","203":"!ReferenceError|!ReferenceError|n6|n6","204":"!ReferenceError|!ReferenceError|btrue|btrue","205":"!ReferenceError|!ReferenceError|n5|n5","206":"!ReferenceError|!ReferenceError|btrue|btrue","207":"!ReferenceError|!ReferenceError|n1|n1","208":"!ReferenceError|!ReferenceError|scut|scut","209":"!ReferenceError|!ReferenceError|sa|sa","210":"!ReferenceError|!ReferenceError|n5|n5","211":"!ReferenceError|!ReferenceError|sm|sm","212":"!ReferenceError|!ReferenceError|n1|n1","213":"!ReferenceError|!ReferenceError|sobject|sobject","214":"!ReferenceError|!ReferenceError|n1|n1","215":"!ReferenceError|!ReferenceError|btrue|btrue","216":"!ReferenceError|!ReferenceError|sobject|sobject","217":"!ReferenceError|!ReferenceError|sobject|sobject","218":"!ReferenceError|!ReferenceError|sobject|sobject","219":"!ReferenceError|!ReferenceError|btrue|btrue","220":"!ReferenceError|!ReferenceError|n2|n2"};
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
class Mc_201 { m(): any { return v201.size; } static s(): any { return v201.size; } }
const mc_201 = new Mc_201();
const mearly_201 = [attempt(() => mc_201.m()), attempt(() => Mc_201.s())];
const v201 = new Set([1]);
check(201, [...mearly_201, attempt(() => mc_201.m()), attempt(() => Mc_201.s())]);
// weakmap
class Mc_202 { m(): any { return v202.has({}); } static s(): any { return v202.has({}); } }
const mc_202 = new Mc_202();
const mearly_202 = [attempt(() => mc_202.m()), attempt(() => Mc_202.s())];
const v202 = new WeakMap();
check(202, [...mearly_202, attempt(() => mc_202.m()), attempt(() => Mc_202.s())]);
// big-add
class Mc_203 { m(): any { return v203 + 1n; } static s(): any { return v203 + 1n; } }
const mc_203 = new Mc_203();
const mearly_203 = [attempt(() => mc_203.m()), attempt(() => Mc_203.s())];
const v203 = 5n;
check(203, [...mearly_203, attempt(() => mc_203.m()), attempt(() => Mc_203.s())]);
// big-eq
class Mc_204 { m(): any { return v204 === 5n; } static s(): any { return v204 === 5n; } }
const mc_204 = new Mc_204();
const mearly_204 = [attempt(() => mc_204.m()), attempt(() => Mc_204.s())];
const v204 = 5n;
check(204, [...mearly_204, attempt(() => mc_204.m()), attempt(() => Mc_204.s())]);
// big-value
class Mc_205 { m(): any { return v205; } static s(): any { return v205; } }
const mc_205 = new Mc_205();
const mearly_205 = [attempt(() => mc_205.m()), attempt(() => Mc_205.s())];
const v205 = 5n;
check(205, [...mearly_205, attempt(() => mc_205.m()), attempt(() => Mc_205.s())]);
// re-test
class Mc_206 { m(): any { return v206.test("a"); } static s(): any { return v206.test("a"); } }
const mc_206 = new Mc_206();
const mearly_206 = [attempt(() => mc_206.m()), attempt(() => Mc_206.s())];
const v206 = /a/;
check(206, [...mearly_206, attempt(() => mc_206.m()), attempt(() => Mc_206.s())]);
// re-exec
class Mc_207 { m(): any { return v207.exec("a")!.length; } static s(): any { return v207.exec("a")!.length; } }
const mc_207 = new Mc_207();
const mearly_207 = [attempt(() => mc_207.m()), attempt(() => Mc_207.s())];
const v207 = /a/;
check(207, [...mearly_207, attempt(() => mc_207.m()), attempt(() => Mc_207.s())]);
// re-replace
class Mc_208 { m(): any { return "cat".replace(v208, "u"); } static s(): any { return "cat".replace(v208, "u"); } }
const mc_208 = new Mc_208();
const mearly_208 = [attempt(() => mc_208.m()), attempt(() => Mc_208.s())];
const v208 = /a/;
check(208, [...mearly_208, attempt(() => mc_208.m()), attempt(() => Mc_208.s())]);
// re-source
class Mc_209 { m(): any { return v209.source; } static s(): any { return v209.source; } }
const mc_209 = new Mc_209();
const mearly_209 = [attempt(() => mc_209.m()), attempt(() => Mc_209.s())];
const v209 = /a/;
check(209, [...mearly_209, attempt(() => mc_209.m()), attempt(() => Mc_209.s())]);
// date
class Mc_210 { m(): any { return v210.getTime(); } static s(): any { return v210.getTime(); } }
const mc_210 = new Mc_210();
const mearly_210 = [attempt(() => mc_210.m()), attempt(() => Mc_210.s())];
const v210 = new Date(5);
check(210, [...mearly_210, attempt(() => mc_210.m()), attempt(() => Mc_210.s())]);
// err
class Mc_211 { m(): any { return v211.message; } static s(): any { return v211.message; } }
const mc_211 = new Mc_211();
const mearly_211 = [attempt(() => mc_211.m()), attempt(() => Mc_211.s())];
const v211 = new Error("m");
check(211, [...mearly_211, attempt(() => mc_211.m()), attempt(() => Mc_211.s())]);
// proxy
class Mc_212 { m(): any { return v212.x; } static s(): any { return v212.x; } }
const mc_212 = new Mc_212();
const mearly_212 = [attempt(() => mc_212.m()), attempt(() => Mc_212.s())];
const v212 = new Proxy({ x: 1 }, {});
check(212, [...mearly_212, attempt(() => mc_212.m()), attempt(() => Mc_212.s())]);
// weakref
class Mc_213 { m(): any { return typeof v213.deref(); } static s(): any { return typeof v213.deref(); } }
const mc_213 = new Mc_213();
const mearly_213 = [attempt(() => mc_213.m()), attempt(() => Mc_213.s())];
const v213 = new WeakRef(table);
check(213, [...mearly_213, attempt(() => mc_213.m()), attempt(() => Mc_213.s())]);
// b-keys
class Mc_214 { m(): any { return v214({ a: 1 }).length; } static s(): any { return v214({ a: 1 }).length; } }
const mc_214 = new Mc_214();
const mearly_214 = [attempt(() => mc_214.m()), attempt(() => Mc_214.s())];
const v214 = Object.keys;
check(214, [...mearly_214, attempt(() => mc_214.m()), attempt(() => Mc_214.s())]);
// b-hasown
class Mc_215 { m(): any { return v215({ a: 1 }, "a"); } static s(): any { return v215({ a: 1 }, "a"); } }
const mc_215 = new Mc_215();
const mearly_215 = [attempt(() => mc_215.m()), attempt(() => Mc_215.s())];
const v215 = Object.hasOwn;
check(215, [...mearly_215, attempt(() => mc_215.m()), attempt(() => Mc_215.s())]);
// b-defprop
class Mc_216 { m(): any { return typeof v216({}, "a", { value: 1 }); } static s(): any { return typeof v216({}, "a", { value: 1 }); } }
const mc_216 = new Mc_216();
const mearly_216 = [attempt(() => mc_216.m()), attempt(() => Mc_216.s())];
const v216 = Object.defineProperty;
check(216, [...mearly_216, attempt(() => mc_216.m()), attempt(() => Mc_216.s())]);
// b-freeze
class Mc_217 { m(): any { return typeof v217({}); } static s(): any { return typeof v217({}); } }
const mc_217 = new Mc_217();
const mearly_217 = [attempt(() => mc_217.m()), attempt(() => Mc_217.s())];
const v217 = Object.freeze;
check(217, [...mearly_217, attempt(() => mc_217.m()), attempt(() => Mc_217.s())]);
// b-assign
class Mc_218 { m(): any { return typeof v218({}, {}); } static s(): any { return typeof v218({}, {}); } }
const mc_218 = new Mc_218();
const mearly_218 = [attempt(() => mc_218.m()), attempt(() => Mc_218.s())];
const v218 = Object.assign;
check(218, [...mearly_218, attempt(() => mc_218.m()), attempt(() => Mc_218.s())]);
// b-isarray
class Mc_219 { m(): any { return v219([]); } static s(): any { return v219([]); } }
const mc_219 = new Mc_219();
const mearly_219 = [attempt(() => mc_219.m()), attempt(() => Mc_219.s())];
const v219 = Array.isArray;
check(219, [...mearly_219, attempt(() => mc_219.m()), attempt(() => Mc_219.s())]);
// b-arrayfrom
class Mc_220 { m(): any { return v220([1, 2]).length; } static s(): any { return v220([1, 2]).length; } }
const mc_220 = new Mc_220();
const mearly_220 = [attempt(() => mc_220.m()), attempt(() => Mc_220.s())];
const v220 = Array.from;
check(220, [...mearly_220, attempt(() => mc_220.m()), attempt(() => Mc_220.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
