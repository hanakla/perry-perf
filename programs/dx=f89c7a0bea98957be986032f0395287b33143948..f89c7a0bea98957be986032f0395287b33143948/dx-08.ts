import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError","142":"!ReferenceError","143":"!ReferenceError","144":"!ReferenceError","145":"!ReferenceError","146":"!ReferenceError","147":"!ReferenceError","148":"!ReferenceError","149":"!ReferenceError","150":"!ReferenceError","151":"!ReferenceError","152":"!ReferenceError","153":"!ReferenceError","154":"!ReferenceError","155":"!ReferenceError","156":"!ReferenceError","157":"!ReferenceError","158":"!ReferenceError","159":"!ReferenceError","160":"!ReferenceError"};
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
// str-concat-chain
function dx_141(): string {
  let r: string;
  try { r = show(v141 + 1 + "a" + v141); } catch (e) { r = "!" + (e as any)?.name; }
  const v141 = "x";
  return r;
}
check(141, [dx_141()]);
// str-forin
function dx_142(): string {
  let r: string;
  try { r = show((() => { let n = 0; for (const c of v142) n++; return n; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v142 = "x";
  return r;
}
check(142, [dx_142()]);
// str-cmp
function dx_143(): string {
  let r: string;
  try { r = show(v143 < "y"); } catch (e) { r = "!" + (e as any)?.name; }
  const v143 = "x";
  return r;
}
check(143, [dx_143()]);
// str-arrkey
function dx_144(): string {
  let r: string;
  try { r = show((pair as any)[v144]); } catch (e) { r = "!" + (e as any)?.name; }
  const v144 = "1";
  return r;
}
check(144, [dx_144()]);
// str-classget
function dx_145(): string {
  let r: string;
  try { r = show((point as any)[v145]); } catch (e) { r = "!" + (e as any)?.name; }
  const v145 = "x";
  return r;
}
check(145, [dx_145()]);
// str-classset
function dx_146(): string {
  let r: string;
  try { r = show(((point as any)[v146] = 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v146 = "x";
  return r;
}
check(146, [dx_146()]);
// str-localset
function dx_147(): string {
  let r: string;
  try { r = show((() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v147 = "x";
  return r;
}
check(147, [dx_147()]);
// sym-value
function dx_148(): string {
  let r: string;
  try { r = show(typeof v148); } catch (e) { r = "!" + (e as any)?.name; }
  const v148 = Symbol.iterator;
  return r;
}
check(148, [dx_148()]);
// sym-key
function dx_149(): string {
  let r: string;
  try { r = show(typeof (pair as any)[v149]); } catch (e) { r = "!" + (e as any)?.name; }
  const v149 = Symbol.iterator;
  return r;
}
check(149, [dx_149()]);
// bool-not
function dx_150(): string {
  let r: string;
  try { r = show(!v150); } catch (e) { r = "!" + (e as any)?.name; }
  const v150 = true;
  return r;
}
check(150, [dx_150()]);
// bool-and
function dx_151(): string {
  let r: string;
  try { r = show(v151 && 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v151 = true;
  return r;
}
check(151, [dx_151()]);
// bool-or
function dx_152(): string {
  let r: string;
  try { r = show(v152 || 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v152 = true;
  return r;
}
check(152, [dx_152()]);
// bool-tern
function dx_153(): string {
  let r: string;
  try { r = show((v153 ? 1 : 2)); } catch (e) { r = "!" + (e as any)?.name; }
  const v153 = true;
  return r;
}
check(153, [dx_153()]);
// bool-eq
function dx_154(): string {
  let r: string;
  try { r = show(v154 === true); } catch (e) { r = "!" + (e as any)?.name; }
  const v154 = true;
  return r;
}
check(154, [dx_154()]);
// bool-if
function dx_155(): string {
  let r: string;
  try { r = show((() => { if (v155) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v155 = false;
  return r;
}
check(155, [dx_155()]);
// bool-while
function dx_156(): string {
  let r: string;
  try { r = show((() => { while (v156) {} return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v156 = false;
  return r;
}
check(156, [dx_156()]);
// null-eq
function dx_157(): string {
  let r: string;
  try { r = show(v157 === null); } catch (e) { r = "!" + (e as any)?.name; }
  const v157 = null;
  return r;
}
check(157, [dx_157()]);
// null-coal
function dx_158(): string {
  let r: string;
  try { r = show(v158 ?? 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v158 = null;
  return r;
}
check(158, [dx_158()]);
// null-loose
function dx_159(): string {
  let r: string;
  try { r = show(v159 == undefined); } catch (e) { r = "!" + (e as any)?.name; }
  const v159 = null;
  return r;
}
check(159, [dx_159()]);
// undef-eq
function dx_160(): string {
  let r: string;
  try { r = show(v160 === undefined); } catch (e) { r = "!" + (e as any)?.name; }
  const v160 = undefined;
  return r;
}
check(160, [dx_160()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
