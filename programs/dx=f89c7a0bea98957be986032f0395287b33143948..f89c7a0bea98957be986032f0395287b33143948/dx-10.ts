import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError","182":"!ReferenceError","183":"!ReferenceError","184":"!ReferenceError","185":"!ReferenceError","186":"!ReferenceError","187":"!ReferenceError","188":"!ReferenceError","189":"!ReferenceError","190":"!ReferenceError","191":"!ReferenceError","192":"!ReferenceError","193":"!ReferenceError","194":"!ReferenceError","195":"!ReferenceError","196":"!ReferenceError","197":"!ReferenceError","198":"!ReferenceError","199":"!ReferenceError","200":"!ReferenceError"};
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
function dx_181(): string {
  let r: string;
  try { r = show(v181.join("-")); } catch (e) { r = "!" + (e as any)?.name; }
  const v181 = [10, 20, 30];
  return r;
}
check(181, [dx_181()]);
// arr-mathmax
function dx_182(): string {
  let r: string;
  try { r = show(Math.max(...v182)); } catch (e) { r = "!" + (e as any)?.name; }
  const v182 = [10, 20, 30];
  return r;
}
check(182, [dx_182()]);
// arr-callspread
function dx_183(): string {
  let r: string;
  try { r = show(named(...(v183 as [number, number]))); } catch (e) { r = "!" + (e as any)?.name; }
  const v183 = [3, 4];
  return r;
}
check(183, [dx_183()]);
// arr-pushspread
function dx_184(): string {
  let r: string;
  try { r = show((() => { const q: number[] = []; q.push(...v184); return q.length; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v184 = [3, 4];
  return r;
}
check(184, [dx_184()]);
// arr-empty
function dx_185(): string {
  let r: string;
  try { r = show(v185.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v185 = [] as any[];
  return r;
}
check(185, [dx_185()]);
// arr-strings
function dx_186(): string {
  let r: string;
  try { r = show(v186[1]); } catch (e) { r = "!" + (e as any)?.name; }
  const v186 = ["a", "b"];
  return r;
}
check(186, [dx_186()]);
// u8-0
function dx_187(): string {
  let r: string;
  try { r = show(v187[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v187 = new Uint8Array([1, 2]);
  return r;
}
check(187, [dx_187()]);
// u8-length
function dx_188(): string {
  let r: string;
  try { r = show(v188.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v188 = new Uint8Array([1, 2]);
  return r;
}
check(188, [dx_188()]);
// u8-set
function dx_189(): string {
  let r: string;
  try { r = show((v189[0] = 7)); } catch (e) { r = "!" + (e as any)?.name; }
  const v189 = new Uint8Array([1, 2]);
  return r;
}
check(189, [dx_189()]);
// u8-bytelen
function dx_190(): string {
  let r: string;
  try { r = show(v190.byteLength); } catch (e) { r = "!" + (e as any)?.name; }
  const v190 = new Uint8Array([1, 2]);
  return r;
}
check(190, [dx_190()]);
// f64-0
function dx_191(): string {
  let r: string;
  try { r = show(v191[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v191 = new Float64Array(2);
  return r;
}
check(191, [dx_191()]);
// map-get
function dx_192(): string {
  let r: string;
  try { r = show(v192.get(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v192 = new Map([[1, 2]]);
  return r;
}
check(192, [dx_192()]);
// map-set
function dx_193(): string {
  let r: string;
  try { r = show(v193.set(3, 4).size); } catch (e) { r = "!" + (e as any)?.name; }
  const v193 = new Map([[1, 2]]);
  return r;
}
check(193, [dx_193()]);
// map-size
function dx_194(): string {
  let r: string;
  try { r = show(v194.size); } catch (e) { r = "!" + (e as any)?.name; }
  const v194 = new Map([[1, 2]]);
  return r;
}
check(194, [dx_194()]);
// map-has
function dx_195(): string {
  let r: string;
  try { r = show(v195.has(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v195 = new Map([[1, 2]]);
  return r;
}
check(195, [dx_195()]);
// map-forof
function dx_196(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v196 = new Map([[1, 2]]);
  return r;
}
check(196, [dx_196()]);
// map-foreach
function dx_197(): string {
  let r: string;
  try { r = show((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v197 = new Map([[1, 2]]);
  return r;
}
check(197, [dx_197()]);
// map-clear
function dx_198(): string {
  let r: string;
  try { r = show((v198.clear(), 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v198 = new Map([[1, 2]]);
  return r;
}
check(198, [dx_198()]);
// set-has
function dx_199(): string {
  let r: string;
  try { r = show(v199.has(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v199 = new Set([1]);
  return r;
}
check(199, [dx_199()]);
// set-add
function dx_200(): string {
  let r: string;
  try { r = show(v200.add(2).size); } catch (e) { r = "!" + (e as any)?.name; }
  const v200 = new Set([1]);
  return r;
}
check(200, [dx_200()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
