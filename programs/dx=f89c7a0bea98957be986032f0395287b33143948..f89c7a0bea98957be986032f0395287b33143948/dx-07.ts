import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError","122":"!ReferenceError","123":"!ReferenceError","124":"!ReferenceError","125":"!ReferenceError","126":"!ReferenceError","127":"!ReferenceError","128":"!ReferenceError","129":"!ReferenceError","130":"!ReferenceError","131":"!ReferenceError","132":"!ReferenceError","133":"!ReferenceError","134":"!ReferenceError","135":"!ReferenceError","136":"!ReferenceError","137":"!ReferenceError","138":"!ReferenceError","139":"!ReferenceError","140":"!ReferenceError"};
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
// str-length
function dx_121(): string {
  let r: string;
  try { r = show(v121.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v121 = "x";
  return r;
}
check(121, [dx_121()]);
// str-eq
function dx_122(): string {
  let r: string;
  try { r = show(v122 === "x"); } catch (e) { r = "!" + (e as any)?.name; }
  const v122 = "x";
  return r;
}
check(122, [dx_122()]);
// str-ne
function dx_123(): string {
  let r: string;
  try { r = show((v123 as string) !== "y"); } catch (e) { r = "!" + (e as any)?.name; }
  const v123 = "x";
  return r;
}
check(123, [dx_123()]);
// str-get
function dx_124(): string {
  let r: string;
  try { r = show((rec as any)[v124]); } catch (e) { r = "!" + (e as any)?.name; }
  const v124 = "x";
  return r;
}
check(124, [dx_124()]);
// str-set
function dx_125(): string {
  let r: string;
  try { r = show(((rec as any)[v125] = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v125 = "x";
  return r;
}
check(125, [dx_125()]);
// str-set-new
function dx_126(): string {
  let r: string;
  try { r = show((({} as any)[v126] = 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v126 = "w";
  return r;
}
check(126, [dx_126()]);
// str-update
function dx_127(): string {
  let r: string;
  try { r = show((rec as any)[v127]++); } catch (e) { r = "!" + (e as any)?.name; }
  const v127 = "x";
  return r;
}
check(127, [dx_127()]);
// str-compound
function dx_128(): string {
  let r: string;
  try { r = show(((rec as any)[v128] += 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v128 = "x";
  return r;
}
check(128, [dx_128()]);
// str-delete
function dx_129(): string {
  let r: string;
  try { r = show(delete (rec as any)[v129]); } catch (e) { r = "!" + (e as any)?.name; }
  const v129 = "nope";
  return r;
}
check(129, [dx_129()]);
// str-in
function dx_130(): string {
  let r: string;
  try { r = show(v130 in rec); } catch (e) { r = "!" + (e as any)?.name; }
  const v130 = "x";
  return r;
}
check(130, [dx_130()]);
// str-callkey
function dx_131(): string {
  let r: string;
  try { r = show((table as any)[v131](3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v131 = "add";
  return r;
}
check(131, [dx_131()]);
// str-optkey
function dx_132(): string {
  let r: string;
  try { r = show((rec as any)?.[v132]); } catch (e) { r = "!" + (e as any)?.name; }
  const v132 = "x";
  return r;
}
check(132, [dx_132()]);
// str-literal-key
function dx_133(): string {
  let r: string;
  try { r = show(JSON.stringify({ [v133]: 1 })); } catch (e) { r = "!" + (e as any)?.name; }
  const v133 = "x";
  return r;
}
check(133, [dx_133()]);
// str-pattern-key
function dx_134(): string {
  let r: string;
  try { r = show((() => { const { [v134]: q } = rec as any; return typeof q; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v134 = "x";
  return r;
}
check(134, [dx_134()]);
// str-charcode
function dx_135(): string {
  let r: string;
  try { r = show(v135.charCodeAt(0)); } catch (e) { r = "!" + (e as any)?.name; }
  const v135 = "x";
  return r;
}
check(135, [dx_135()]);
// str-index
function dx_136(): string {
  let r: string;
  try { r = show(v136[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v136 = "x";
  return r;
}
check(136, [dx_136()]);
// str-upper
function dx_137(): string {
  let r: string;
  try { r = show(v137.toUpperCase()); } catch (e) { r = "!" + (e as any)?.name; }
  const v137 = "x";
  return r;
}
check(137, [dx_137()]);
// str-spread
function dx_138(): string {
  let r: string;
  try { r = show([...v138].length); } catch (e) { r = "!" + (e as any)?.name; }
  const v138 = "xy";
  return r;
}
check(138, [dx_138()]);
// str-hasown
function dx_139(): string {
  let r: string;
  try { r = show(Object.hasOwn(rec, v139)); } catch (e) { r = "!" + (e as any)?.name; }
  const v139 = "x";
  return r;
}
check(139, [dx_139()]);
// str-reflect
function dx_140(): string {
  let r: string;
  try { r = show(typeof Reflect.get(rec, v140)); } catch (e) { r = "!" + (e as any)?.name; }
  const v140 = "x";
  return r;
}
check(140, [dx_140()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
