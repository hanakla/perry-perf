import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError","2":"!ReferenceError","3":"!ReferenceError","4":"!ReferenceError","5":"!ReferenceError","6":"!ReferenceError","7":"!ReferenceError","8":"!ReferenceError","9":"!ReferenceError","10":"!ReferenceError","11":"!ReferenceError","12":"!ReferenceError","13":"!ReferenceError","14":"!ReferenceError","15":"!ReferenceError","16":"!ReferenceError","17":"!ReferenceError","18":"!ReferenceError","19":"!ReferenceError","20":"!ReferenceError"};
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
// call-decl
function dx_1(): string {
  let r: string;
  try { r = show(v1(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v1 = named;
  return r;
}
check(1, [dx_1()]);
// call-decl-1
function dx_2(): string {
  let r: string;
  try { r = show(v2(3)); } catch (e) { r = "!" + (e as any)?.name; }
  const v2 = named;
  return r;
}
check(2, [dx_2()]);
// call-decl-3
function dx_3(): string {
  let r: string;
  try { r = show(v3(3, 4, 5)); } catch (e) { r = "!" + (e as any)?.name; }
  const v3 = named;
  return r;
}
check(3, [dx_3()]);
// call-args-first
function dx_4(): string {
  let r: string;
  try { r = show(v4(mark(), 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v4 = named;
  return r;
}
check(4, [dx_4()]);
// call-arrow
function dx_5(): string {
  let r: string;
  try { r = show(v5(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v5 = (a: any, b: any) => a + b;
  return r;
}
check(5, [dx_5()]);
// call-arrow-args
function dx_6(): string {
  let r: string;
  try { r = show(v6(mark(), 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v6 = (a: any, b: any) => a + b;
  return r;
}
check(6, [dx_6()]);
// call-block-arrow
function dx_7(): string {
  let r: string;
  try { r = show(v7(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
  return r;
}
check(7, [dx_7()]);
// call-fnexpr
function dx_8(): string {
  let r: string;
  try { r = show(v8(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v8 = function (a: any, b: any) { return a + b; };
  return r;
}
check(8, [dx_8()]);
// call-const-arrow
function dx_9(): string {
  let r: string;
  try { r = show(v9()); } catch (e) { r = "!" + (e as any)?.name; }
  const v9 = () => 7;
  return r;
}
check(9, [dx_9()]);
// call-method-value
function dx_10(): string {
  let r: string;
  try { r = show(v10(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v10 = table.add;
  return r;
}
check(10, [dx_10()]);
// call-opt
function dx_11(): string {
  let r: string;
  try { r = show(v11?.(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v11 = named;
  return r;
}
check(11, [dx_11()]);
// spread-decl
function dx_12(): string {
  let r: string;
  try { r = show(v12(...pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v12 = named;
  return r;
}
check(12, [dx_12()]);
// spread-arrow
function dx_13(): string {
  let r: string;
  try { r = show(v13(...pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v13 = (a: any, b: any) => a + b;
  return r;
}
check(13, [dx_13()]);
// spread-rest
function dx_14(): string {
  let r: string;
  try { r = show(v14(...pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v14 = restful;
  return r;
}
check(14, [dx_14()]);
// spread-mixed
function dx_15(): string {
  let r: string;
  try { r = show(v15(1, ...one)); } catch (e) { r = "!" + (e as any)?.name; }
  const v15 = named;
  return r;
}
check(15, [dx_15()]);
// call-rest
function dx_16(): string {
  let r: string;
  try { r = show(v16(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v16 = restful;
  return r;
}
check(16, [dx_16()]);
// call-default
function dx_17(): string {
  let r: string;
  try { r = show(v17(3)); } catch (e) { r = "!" + (e as any)?.name; }
  const v17 = defaulted;
  return r;
}
check(17, [dx_17()]);
// call-args-obj
function dx_18(): string {
  let r: string;
  try { r = show(v18(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v18 = counting;
  return r;
}
check(18, [dx_18()]);
// dot-call
function dx_19(): string {
  let r: string;
  try { r = show(v19.call(null, 3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v19 = named;
  return r;
}
check(19, [dx_19()]);
// dot-apply
function dx_20(): string {
  let r: string;
  try { r = show(v20.apply(null, pair as any)); } catch (e) { r = "!" + (e as any)?.name; }
  const v20 = named;
  return r;
}
check(20, [dx_20()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
