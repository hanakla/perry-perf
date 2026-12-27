import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError","82":"!ReferenceError","83":"!ReferenceError","84":"!ReferenceError","85":"!ReferenceError","86":"!ReferenceError","87":"!ReferenceError","88":"!ReferenceError","89":"!ReferenceError","90":"!ReferenceError","91":"!ReferenceError","92":"!ReferenceError","93":"!ReferenceError","94":"!ReferenceError","95":"!ReferenceError","96":"!ReferenceError","97":"!ReferenceError","98":"!ReferenceError","99":"!ReferenceError","100":"!ReferenceError"};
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
// num-add
function dx_81(): string {
  let r: string;
  try { r = show(v81 + 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v81 = 3;
  return r;
}
check(81, [dx_81()]);
// num-mul
function dx_82(): string {
  let r: string;
  try { r = show(v82 * 2); } catch (e) { r = "!" + (e as any)?.name; }
  const v82 = 3;
  return r;
}
check(82, [dx_82()]);
// num-or0
function dx_83(): string {
  let r: string;
  try { r = show(v83 | 0); } catch (e) { r = "!" + (e as any)?.name; }
  const v83 = 3;
  return r;
}
check(83, [dx_83()]);
// num-and
function dx_84(): string {
  let r: string;
  try { r = show(v84 & 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v84 = 3;
  return r;
}
check(84, [dx_84()]);
// num-shift
function dx_85(): string {
  let r: string;
  try { r = show(1 << v85); } catch (e) { r = "!" + (e as any)?.name; }
  const v85 = 3;
  return r;
}
check(85, [dx_85()]);
// num-eq
function dx_86(): string {
  let r: string;
  try { r = show(v86 === 3); } catch (e) { r = "!" + (e as any)?.name; }
  const v86 = 3;
  return r;
}
check(86, [dx_86()]);
// num-ne
function dx_87(): string {
  let r: string;
  try { r = show(v87 !== 3); } catch (e) { r = "!" + (e as any)?.name; }
  const v87 = 3;
  return r;
}
check(87, [dx_87()]);
// num-lt
function dx_88(): string {
  let r: string;
  try { r = show(v88 < 4); } catch (e) { r = "!" + (e as any)?.name; }
  const v88 = 3;
  return r;
}
check(88, [dx_88()]);
// num-neg
function dx_89(): string {
  let r: string;
  try { r = show(-v89); } catch (e) { r = "!" + (e as any)?.name; }
  const v89 = 3;
  return r;
}
check(89, [dx_89()]);
// num-not
function dx_90(): string {
  let r: string;
  try { r = show(~v90); } catch (e) { r = "!" + (e as any)?.name; }
  const v90 = 3;
  return r;
}
check(90, [dx_90()]);
// num-tpl
function dx_91(): string {
  let r: string;
  try { r = show(`n${v91}`); } catch (e) { r = "!" + (e as any)?.name; }
  const v91 = 3;
  return r;
}
check(91, [dx_91()]);
// num-if
function dx_92(): string {
  let r: string;
  try { r = show((() => { if (v92) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v92 = 3;
  return r;
}
check(92, [dx_92()]);
// num-ifcmp
function dx_93(): string {
  let r: string;
  try { r = show((() => { if (v93 === 3) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v93 = 3;
  return r;
}
check(93, [dx_93()]);
// num-self
function dx_94(): string {
  let r: string;
  try { r = show(v94 === v94); } catch (e) { r = "!" + (e as any)?.name; }
  const v94 = 3;
  return r;
}
check(94, [dx_94()]);
// num-sub-self
function dx_95(): string {
  let r: string;
  try { r = show(v95 - v95); } catch (e) { r = "!" + (e as any)?.name; }
  const v95 = 3;
  return r;
}
check(95, [dx_95()]);
// num-mul0
function dx_96(): string {
  let r: string;
  try { r = show(v96 * 0); } catch (e) { r = "!" + (e as any)?.name; }
  const v96 = 3;
  return r;
}
check(96, [dx_96()]);
// num-float
function dx_97(): string {
  let r: string;
  try { r = show(v97 + 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v97 = 2.5;
  return r;
}
check(97, [dx_97()]);
// num-index
function dx_98(): string {
  let r: string;
  try { r = show(pair[v98]); } catch (e) { r = "!" + (e as any)?.name; }
  const v98 = 1;
  return r;
}
check(98, [dx_98()]);
// num-index-set
function dx_99(): string {
  let r: string;
  try { r = show((scratch[v99] = 5)); } catch (e) { r = "!" + (e as any)?.name; }
  const v99 = 1;
  return r;
}
check(99, [dx_99()]);
// num-mod
function dx_100(): string {
  let r: string;
  try { r = show(7 % v100); } catch (e) { r = "!" + (e as any)?.name; }
  const v100 = 3;
  return r;
}
check(100, [dx_100()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
