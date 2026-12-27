import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError","22":"!ReferenceError","23":"!ReferenceError","24":"!ReferenceError","25":"!ReferenceError","26":"!ReferenceError","27":"!ReferenceError","28":"!ReferenceError","29":"!ReferenceError","30":"!ReferenceError","31":"!ReferenceError","32":"!ReferenceError","33":"!ReferenceError","34":"!ReferenceError","35":"!ReferenceError","36":"!ReferenceError","37":"!ReferenceError","38":"!ReferenceError","39":"!ReferenceError","40":"!ReferenceError"};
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
// dot-bind
function dx_21(): string {
  let r: string;
  try { r = show(v21.bind(null, 3)(4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v21 = named;
  return r;
}
check(21, [dx_21()]);
// arrow-dot-call
function dx_22(): string {
  let r: string;
  try { r = show(v22.call(null, 3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v22 = (a: any, b: any) => a + b;
  return r;
}
check(22, [dx_22()]);
// arrow-dot-apply
function dx_23(): string {
  let r: string;
  try { r = show(v23.apply(null, pair as any)); } catch (e) { r = "!" + (e as any)?.name; }
  const v23 = (a: any, b: any) => a + b;
  return r;
}
check(23, [dx_23()]);
// reflect-apply
function dx_24(): string {
  let r: string;
  try { r = show(Reflect.apply(v24, null, pair)); } catch (e) { r = "!" + (e as any)?.name; }
  const v24 = named;
  return r;
}
check(24, [dx_24()]);
// fn-length
function dx_25(): string {
  let r: string;
  try { r = show(v25.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v25 = named;
  return r;
}
check(25, [dx_25()]);
// fn-name
function dx_26(): string {
  let r: string;
  try { r = show(v26.name); } catch (e) { r = "!" + (e as any)?.name; }
  const v26 = named;
  return r;
}
check(26, [dx_26()]);
// as-callback
function dx_27(): string {
  let r: string;
  try { r = show([1, 2].map(v27 as any).join()); } catch (e) { r = "!" + (e as any)?.name; }
  const v27 = named2;
  return r;
}
check(27, [dx_27()]);
// sort-callback
function dx_28(): string {
  let r: string;
  try { r = show([1, 2].sort(v28).join()); } catch (e) { r = "!" + (e as any)?.name; }
  const v28 = (a: any, b: any) => b - a;
  return r;
}
check(28, [dx_28()]);
// tag
function dx_29(): string {
  let r: string;
  try { r = show(v29`a${1}b`); } catch (e) { r = "!" + (e as any)?.name; }
  const v29 = tagger;
  return r;
}
check(29, [dx_29()]);
// alias-of-alias
function dx_30(): string {
  let r: string;
  try { r = show(v30(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v30 = aliasNamed;
  return r;
}
check(30, [dx_30()]);
// new-class
function dx_31(): string {
  let r: string;
  try { r = show(new (v31 as any)(2).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v31 = Point;
  return r;
}
check(31, [dx_31()]);
// new-class-bare
function dx_32(): string {
  let r: string;
  try { r = show(new v32(2).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v32 = Point;
  return r;
}
check(32, [dx_32()]);
// new-class-spread
function dx_33(): string {
  let r: string;
  try { r = show(new v33(...(one as [number])).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v33 = Point;
  return r;
}
check(33, [dx_33()]);
// new-classexpr
function dx_34(): string {
  let r: string;
  try { r = show(new v34().x); } catch (e) { r = "!" + (e as any)?.name; }
  const v34 = class { x = 5; };
  return r;
}
check(34, [dx_34()]);
// new-fn
function dx_35(): string {
  let r: string;
  try { r = show(new (v35 as any)(2).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v35 = OldPoint;
  return r;
}
check(35, [dx_35()]);
// new-noargs
function dx_36(): string {
  let r: string;
  try { r = show((new (v36 as any), 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v36 = Point;
  return r;
}
check(36, [dx_36()]);
// static-method
function dx_37(): string {
  let r: string;
  try { r = show(v37.make(3).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v37 = Point;
  return r;
}
check(37, [dx_37()]);
// static-field
function dx_38(): string {
  let r: string;
  try { r = show(v38.count); } catch (e) { r = "!" + (e as any)?.name; }
  const v38 = Point;
  return r;
}
check(38, [dx_38()]);
// static-pure
function dx_39(): string {
  let r: string;
  try { r = show(v39.seven()); } catch (e) { r = "!" + (e as any)?.name; }
  const v39 = Point;
  return r;
}
check(39, [dx_39()]);
// proto
function dx_40(): string {
  let r: string;
  try { r = show(typeof v40.prototype); } catch (e) { r = "!" + (e as any)?.name; }
  const v40 = Point;
  return r;
}
check(40, [dx_40()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
