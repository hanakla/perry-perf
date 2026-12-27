import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError","62":"!ReferenceError","63":"!ReferenceError","64":"!ReferenceError","65":"!ReferenceError","66":"!ReferenceError","67":"!ReferenceError","68":"!ReferenceError","69":"!ReferenceError","70":"!ReferenceError","71":"!ReferenceError","72":"!ReferenceError","73":"!ReferenceError","74":"!ReferenceError","75":"!ReferenceError","76":"!ReferenceError","77":"!ReferenceError","78":"!ReferenceError","79":"!ReferenceError","80":"!ReferenceError"};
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
// obj-spread
function dx_61(): string {
  let r: string;
  try { r = show(({ ...v61 }).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v61 = { x: 1 };
  return r;
}
check(61, [dx_61()]);
// obj-keys
function dx_62(): string {
  let r: string;
  try { r = show(Object.keys(v62).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v62 = { x: 1 };
  return r;
}
check(62, [dx_62()]);
// obj-json
function dx_63(): string {
  let r: string;
  try { r = show(JSON.stringify(v63)); } catch (e) { r = "!" + (e as any)?.name; }
  const v63 = { x: 1 };
  return r;
}
check(63, [dx_63()]);
// obj-class-field
function dx_64(): string {
  let r: string;
  try { r = show(new v64.Inner(3).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v64 = { Inner: Point };
  return r;
}
check(64, [dx_64()]);
// obj-eq-self
function dx_65(): string {
  let r: string;
  try { r = show(v65 === v65); } catch (e) { r = "!" + (e as any)?.name; }
  const v65 = { x: 1 };
  return r;
}
check(65, [dx_65()]);
// obj-eq
function dx_66(): string {
  let r: string;
  try { r = show((v66 as any) === table); } catch (e) { r = "!" + (e as any)?.name; }
  const v66 = { x: 1 };
  return r;
}
check(66, [dx_66()]);
// obj-eq-null
function dx_67(): string {
  let r: string;
  try { r = show((v67 as any) === null); } catch (e) { r = "!" + (e as any)?.name; }
  const v67 = { x: 1 };
  return r;
}
check(67, [dx_67()]);
// obj-truthy
function dx_68(): string {
  let r: string;
  try { r = show((v68 ? 1 : 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v68 = { x: 1 };
  return r;
}
check(68, [dx_68()]);
// obj-not
function dx_69(): string {
  let r: string;
  try { r = show(!v69); } catch (e) { r = "!" + (e as any)?.name; }
  const v69 = { x: 1 };
  return r;
}
check(69, [dx_69()]);
// obj-in
function dx_70(): string {
  let r: string;
  try { r = show("x" in v70); } catch (e) { r = "!" + (e as any)?.name; }
  const v70 = { x: 1 };
  return r;
}
check(70, [dx_70()]);
// typeof-num
function dx_71(): string {
  let r: string;
  try { r = show(typeof v71); } catch (e) { r = "!" + (e as any)?.name; }
  const v71 = 3;
  return r;
}
check(71, [dx_71()]);
// typeof-str
function dx_72(): string {
  let r: string;
  try { r = show(typeof v72); } catch (e) { r = "!" + (e as any)?.name; }
  const v72 = "s";
  return r;
}
check(72, [dx_72()]);
// typeof-fn
function dx_73(): string {
  let r: string;
  try { r = show(typeof v73); } catch (e) { r = "!" + (e as any)?.name; }
  const v73 = named;
  return r;
}
check(73, [dx_73()]);
// typeof-arrow
function dx_74(): string {
  let r: string;
  try { r = show(typeof v74); } catch (e) { r = "!" + (e as any)?.name; }
  const v74 = () => 1;
  return r;
}
check(74, [dx_74()]);
// typeof-obj
function dx_75(): string {
  let r: string;
  try { r = show(typeof v75); } catch (e) { r = "!" + (e as any)?.name; }
  const v75 = { x: 1 };
  return r;
}
check(75, [dx_75()]);
// typeof-class
function dx_76(): string {
  let r: string;
  try { r = show(typeof v76); } catch (e) { r = "!" + (e as any)?.name; }
  const v76 = Point;
  return r;
}
check(76, [dx_76()]);
// typeof-eq
function dx_77(): string {
  let r: string;
  try { r = show(typeof v77 === "function"); } catch (e) { r = "!" + (e as any)?.name; }
  const v77 = named;
  return r;
}
check(77, [dx_77()]);
// typeof-eq-num
function dx_78(): string {
  let r: string;
  try { r = show(typeof v78 === "number"); } catch (e) { r = "!" + (e as any)?.name; }
  const v78 = 3;
  return r;
}
check(78, [dx_78()]);
// typeof-undef
function dx_79(): string {
  let r: string;
  try { r = show(typeof v79); } catch (e) { r = "!" + (e as any)?.name; }
  const v79 = undefined;
  return r;
}
check(79, [dx_79()]);
// num-value
function dx_80(): string {
  let r: string;
  try { r = show(v80); } catch (e) { r = "!" + (e as any)?.name; }
  const v80 = 3;
  return r;
}
check(80, [dx_80()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
