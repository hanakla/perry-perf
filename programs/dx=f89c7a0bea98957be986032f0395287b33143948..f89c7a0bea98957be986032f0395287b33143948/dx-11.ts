import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"201":"!ReferenceError","202":"!ReferenceError","203":"!ReferenceError","204":"!ReferenceError","205":"!ReferenceError","206":"!ReferenceError","207":"!ReferenceError","208":"!ReferenceError","209":"!ReferenceError","210":"!ReferenceError","211":"!ReferenceError","212":"!ReferenceError","213":"!ReferenceError","214":"!ReferenceError","215":"!ReferenceError","216":"!ReferenceError","217":"!ReferenceError","218":"!ReferenceError","219":"!ReferenceError","220":"!ReferenceError"};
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
function dx_201(): string {
  let r: string;
  try { r = show(v201.size); } catch (e) { r = "!" + (e as any)?.name; }
  const v201 = new Set([1]);
  return r;
}
check(201, [dx_201()]);
// weakmap
function dx_202(): string {
  let r: string;
  try { r = show(v202.has({})); } catch (e) { r = "!" + (e as any)?.name; }
  const v202 = new WeakMap();
  return r;
}
check(202, [dx_202()]);
// big-add
function dx_203(): string {
  let r: string;
  try { r = show(v203 + 1n); } catch (e) { r = "!" + (e as any)?.name; }
  const v203 = 5n;
  return r;
}
check(203, [dx_203()]);
// big-eq
function dx_204(): string {
  let r: string;
  try { r = show(v204 === 5n); } catch (e) { r = "!" + (e as any)?.name; }
  const v204 = 5n;
  return r;
}
check(204, [dx_204()]);
// big-value
function dx_205(): string {
  let r: string;
  try { r = show(v205); } catch (e) { r = "!" + (e as any)?.name; }
  const v205 = 5n;
  return r;
}
check(205, [dx_205()]);
// re-test
function dx_206(): string {
  let r: string;
  try { r = show(v206.test("a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v206 = /a/;
  return r;
}
check(206, [dx_206()]);
// re-exec
function dx_207(): string {
  let r: string;
  try { r = show(v207.exec("a")!.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v207 = /a/;
  return r;
}
check(207, [dx_207()]);
// re-replace
function dx_208(): string {
  let r: string;
  try { r = show("cat".replace(v208, "u")); } catch (e) { r = "!" + (e as any)?.name; }
  const v208 = /a/;
  return r;
}
check(208, [dx_208()]);
// re-source
function dx_209(): string {
  let r: string;
  try { r = show(v209.source); } catch (e) { r = "!" + (e as any)?.name; }
  const v209 = /a/;
  return r;
}
check(209, [dx_209()]);
// date
function dx_210(): string {
  let r: string;
  try { r = show(v210.getTime()); } catch (e) { r = "!" + (e as any)?.name; }
  const v210 = new Date(5);
  return r;
}
check(210, [dx_210()]);
// err
function dx_211(): string {
  let r: string;
  try { r = show(v211.message); } catch (e) { r = "!" + (e as any)?.name; }
  const v211 = new Error("m");
  return r;
}
check(211, [dx_211()]);
// proxy
function dx_212(): string {
  let r: string;
  try { r = show(v212.x); } catch (e) { r = "!" + (e as any)?.name; }
  const v212 = new Proxy({ x: 1 }, {});
  return r;
}
check(212, [dx_212()]);
// weakref
function dx_213(): string {
  let r: string;
  try { r = show(typeof v213.deref()); } catch (e) { r = "!" + (e as any)?.name; }
  const v213 = new WeakRef(table);
  return r;
}
check(213, [dx_213()]);
// b-keys
function dx_214(): string {
  let r: string;
  try { r = show(v214({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v214 = Object.keys;
  return r;
}
check(214, [dx_214()]);
// b-hasown
function dx_215(): string {
  let r: string;
  try { r = show(v215({ a: 1 }, "a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v215 = Object.hasOwn;
  return r;
}
check(215, [dx_215()]);
// b-defprop
function dx_216(): string {
  let r: string;
  try { r = show(typeof v216({}, "a", { value: 1 })); } catch (e) { r = "!" + (e as any)?.name; }
  const v216 = Object.defineProperty;
  return r;
}
check(216, [dx_216()]);
// b-freeze
function dx_217(): string {
  let r: string;
  try { r = show(typeof v217({})); } catch (e) { r = "!" + (e as any)?.name; }
  const v217 = Object.freeze;
  return r;
}
check(217, [dx_217()]);
// b-assign
function dx_218(): string {
  let r: string;
  try { r = show(typeof v218({}, {})); } catch (e) { r = "!" + (e as any)?.name; }
  const v218 = Object.assign;
  return r;
}
check(218, [dx_218()]);
// b-isarray
function dx_219(): string {
  let r: string;
  try { r = show(v219([])); } catch (e) { r = "!" + (e as any)?.name; }
  const v219 = Array.isArray;
  return r;
}
check(219, [dx_219()]);
// b-arrayfrom
function dx_220(): string {
  let r: string;
  try { r = show(v220([1, 2]).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v220 = Array.from;
  return r;
}
check(220, [dx_220()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
