import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError|n1","202":"!ReferenceError|n1","203":"!ReferenceError|n1","204":"!ReferenceError|n1","205":"!ReferenceError|n1","206":"!ReferenceError|n1","207":"!ReferenceError|n1","208":"!ReferenceError|n1","209":"!ReferenceError|n1","210":"!ReferenceError|n1","211":"!ReferenceError|n1","212":"!ReferenceError|n1","213":"!ReferenceError|n1","214":"!ReferenceError|n1","215":"!ReferenceError|n1","216":"!ReferenceError|n1","217":"!ReferenceError|n1","218":"!ReferenceError|n1","219":"!ReferenceError|n1","220":"!ReferenceError|n1"};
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
function pd_201(q: any = (v201.size), v201: any = new Set([1])): any { return q; }
check(201, [attempt(() => (pd_201 as any)()), attempt(() => (pd_201 as any)(1))]);
// weakmap
function pd_202(q: any = (v202.has({})), v202: any = new WeakMap()): any { return q; }
check(202, [attempt(() => (pd_202 as any)()), attempt(() => (pd_202 as any)(1))]);
// big-add
function pd_203(q: any = (v203 + 1n), v203: any = 5n): any { return q; }
check(203, [attempt(() => (pd_203 as any)()), attempt(() => (pd_203 as any)(1))]);
// big-eq
function pd_204(q: any = (v204 === 5n), v204: any = 5n): any { return q; }
check(204, [attempt(() => (pd_204 as any)()), attempt(() => (pd_204 as any)(1))]);
// big-value
function pd_205(q: any = (v205), v205: any = 5n): any { return q; }
check(205, [attempt(() => (pd_205 as any)()), attempt(() => (pd_205 as any)(1))]);
// re-test
function pd_206(q: any = (v206.test("a")), v206: any = /a/): any { return q; }
check(206, [attempt(() => (pd_206 as any)()), attempt(() => (pd_206 as any)(1))]);
// re-exec
function pd_207(q: any = (v207.exec("a")!.length), v207: any = /a/): any { return q; }
check(207, [attempt(() => (pd_207 as any)()), attempt(() => (pd_207 as any)(1))]);
// re-replace
function pd_208(q: any = ("cat".replace(v208, "u")), v208: any = /a/): any { return q; }
check(208, [attempt(() => (pd_208 as any)()), attempt(() => (pd_208 as any)(1))]);
// re-source
function pd_209(q: any = (v209.source), v209: any = /a/): any { return q; }
check(209, [attempt(() => (pd_209 as any)()), attempt(() => (pd_209 as any)(1))]);
// date
function pd_210(q: any = (v210.getTime()), v210: any = new Date(5)): any { return q; }
check(210, [attempt(() => (pd_210 as any)()), attempt(() => (pd_210 as any)(1))]);
// err
function pd_211(q: any = (v211.message), v211: any = new Error("m")): any { return q; }
check(211, [attempt(() => (pd_211 as any)()), attempt(() => (pd_211 as any)(1))]);
// proxy
function pd_212(q: any = (v212.x), v212: any = new Proxy({ x: 1 }, {})): any { return q; }
check(212, [attempt(() => (pd_212 as any)()), attempt(() => (pd_212 as any)(1))]);
// weakref
function pd_213(q: any = (typeof v213.deref()), v213: any = new WeakRef(table)): any { return q; }
check(213, [attempt(() => (pd_213 as any)()), attempt(() => (pd_213 as any)(1))]);
// b-keys
function pd_214(q: any = (v214({ a: 1 }).length), v214: any = Object.keys): any { return q; }
check(214, [attempt(() => (pd_214 as any)()), attempt(() => (pd_214 as any)(1))]);
// b-hasown
function pd_215(q: any = (v215({ a: 1 }, "a")), v215: any = Object.hasOwn): any { return q; }
check(215, [attempt(() => (pd_215 as any)()), attempt(() => (pd_215 as any)(1))]);
// b-defprop
function pd_216(q: any = (typeof v216({}, "a", { value: 1 })), v216: any = Object.defineProperty): any { return q; }
check(216, [attempt(() => (pd_216 as any)()), attempt(() => (pd_216 as any)(1))]);
// b-freeze
function pd_217(q: any = (typeof v217({})), v217: any = Object.freeze): any { return q; }
check(217, [attempt(() => (pd_217 as any)()), attempt(() => (pd_217 as any)(1))]);
// b-assign
function pd_218(q: any = (typeof v218({}, {})), v218: any = Object.assign): any { return q; }
check(218, [attempt(() => (pd_218 as any)()), attempt(() => (pd_218 as any)(1))]);
// b-isarray
function pd_219(q: any = (v219([])), v219: any = Array.isArray): any { return q; }
check(219, [attempt(() => (pd_219 as any)()), attempt(() => (pd_219 as any)(1))]);
// b-arrayfrom
function pd_220(q: any = (v220([1, 2]).length), v220: any = Array.from): any { return q; }
check(220, [attempt(() => (pd_220 as any)()), attempt(() => (pd_220 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
