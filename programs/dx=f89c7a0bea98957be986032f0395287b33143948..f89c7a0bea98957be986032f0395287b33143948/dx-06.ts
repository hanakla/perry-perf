import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError","102":"!ReferenceError","103":"!ReferenceError","104":"!ReferenceError","105":"!ReferenceError","106":"!ReferenceError","107":"!ReferenceError","108":"!ReferenceError","109":"!ReferenceError","110":"!ReferenceError","111":"!ReferenceError","112":"!ReferenceError","113":"!ReferenceError","114":"!ReferenceError","115":"!ReferenceError","116":"!ReferenceError","117":"!ReferenceError","118":"!ReferenceError","119":"!ReferenceError","120":"!ReferenceError"};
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
// num-imul
function dx_101(): string {
  let r: string;
  try { r = show(Math.imul(v101, 5)); } catch (e) { r = "!" + (e as any)?.name; }
  const v101 = 3;
  return r;
}
check(101, [dx_101()]);
// num-math
function dx_102(): string {
  let r: string;
  try { r = show(Math.max(v102, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v102 = 3;
  return r;
}
check(102, [dx_102()]);
// num-floor
function dx_103(): string {
  let r: string;
  try { r = show(Math.floor(v103)); } catch (e) { r = "!" + (e as any)?.name; }
  const v103 = 3;
  return r;
}
check(103, [dx_103()]);
// num-abs
function dx_104(): string {
  let r: string;
  try { r = show(Math.abs(v104)); } catch (e) { r = "!" + (e as any)?.name; }
  const v104 = 3;
  return r;
}
check(104, [dx_104()]);
// num-tofixed
function dx_105(): string {
  let r: string;
  try { r = show(v105.toFixed(1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v105 = 3;
  return r;
}
check(105, [dx_105()]);
// num-number
function dx_106(): string {
  let r: string;
  try { r = show(Number(v106)); } catch (e) { r = "!" + (e as any)?.name; }
  const v106 = 3;
  return r;
}
check(106, [dx_106()]);
// num-string
function dx_107(): string {
  let r: string;
  try { r = show(String(v107)); } catch (e) { r = "!" + (e as any)?.name; }
  const v107 = 3;
  return r;
}
check(107, [dx_107()]);
// num-isint
function dx_108(): string {
  let r: string;
  try { r = show(Number.isInteger(v108)); } catch (e) { r = "!" + (e as any)?.name; }
  const v108 = 3;
  return r;
}
check(108, [dx_108()]);
// num-loop
function dx_109(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v109 = 3;
  return r;
}
check(109, [dx_109()]);
// num-switch
function dx_110(): string {
  let r: string;
  try { r = show((() => { switch (3 as number) { case v110: return 1; default: return 2; } })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v110 = 3;
  return r;
}
check(110, [dx_110()]);
// num-switch2
function dx_111(): string {
  let r: string;
  try { r = show((() => { switch (v111 as number) { case 3: return 1; default: return 2; } })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v111 = 3;
  return r;
}
check(111, [dx_111()]);
// num-u8
function dx_112(): string {
  let r: string;
  try { r = show(bytes[v112]); } catch (e) { r = "!" + (e as any)?.name; }
  const v112 = 1;
  return r;
}
check(112, [dx_112()]);
// num-u8set
function dx_113(): string {
  let r: string;
  try { r = show((bytes[v113] = 9)); } catch (e) { r = "!" + (e as any)?.name; }
  const v113 = 1;
  return r;
}
check(113, [dx_113()]);
// num-newarr
function dx_114(): string {
  let r: string;
  try { r = show(new Array(v114).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v114 = 3;
  return r;
}
check(114, [dx_114()]);
// num-newu8
function dx_115(): string {
  let r: string;
  try { r = show(new Uint8Array(v115).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v115 = 3;
  return r;
}
check(115, [dx_115()]);
// num-pow
function dx_116(): string {
  let r: string;
  try { r = show(2 ** v116); } catch (e) { r = "!" + (e as any)?.name; }
  const v116 = 3;
  return r;
}
check(116, [dx_116()]);
// str-value
function dx_117(): string {
  let r: string;
  try { r = show(v117); } catch (e) { r = "!" + (e as any)?.name; }
  const v117 = "x";
  return r;
}
check(117, [dx_117()]);
// str-add
function dx_118(): string {
  let r: string;
  try { r = show(v118 + "b"); } catch (e) { r = "!" + (e as any)?.name; }
  const v118 = "x";
  return r;
}
check(118, [dx_118()]);
// str-addl
function dx_119(): string {
  let r: string;
  try { r = show("b" + v119); } catch (e) { r = "!" + (e as any)?.name; }
  const v119 = "x";
  return r;
}
check(119, [dx_119()]);
// str-tpl
function dx_120(): string {
  let r: string;
  try { r = show(`n${v120}`); } catch (e) { r = "!" + (e as any)?.name; }
  const v120 = "x";
  return r;
}
check(120, [dx_120()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
