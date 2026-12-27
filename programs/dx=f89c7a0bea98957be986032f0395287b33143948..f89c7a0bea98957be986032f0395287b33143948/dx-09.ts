import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError","162":"!ReferenceError","163":"!ReferenceError","164":"!ReferenceError","165":"!ReferenceError","166":"!ReferenceError","167":"!ReferenceError","168":"!ReferenceError","169":"!ReferenceError","170":"!ReferenceError","171":"!ReferenceError","172":"!ReferenceError","173":"!ReferenceError","174":"!ReferenceError","175":"!ReferenceError","176":"!ReferenceError","177":"!ReferenceError","178":"!ReferenceError","179":"!ReferenceError","180":"!ReferenceError"};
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
// undef-if
function dx_161(): string {
  let r: string;
  try { r = show((() => { if (v161) return 1; return 2; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v161 = undefined;
  return r;
}
check(161, [dx_161()]);
// undef-coal
function dx_162(): string {
  let r: string;
  try { r = show(v162 ?? 1); } catch (e) { r = "!" + (e as any)?.name; }
  const v162 = undefined;
  return r;
}
check(162, [dx_162()]);
// undef-not
function dx_163(): string {
  let r: string;
  try { r = show(!v163); } catch (e) { r = "!" + (e as any)?.name; }
  const v163 = undefined;
  return r;
}
check(163, [dx_163()]);
// null-opt
function dx_164(): string {
  let r: string;
  try { r = show(v164?.x); } catch (e) { r = "!" + (e as any)?.name; }
  const v164 = null as any;
  return r;
}
check(164, [dx_164()]);
// arr-0
function dx_165(): string {
  let r: string;
  try { r = show(v165[0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v165 = [10, 20, 30];
  return r;
}
check(165, [dx_165()]);
// arr-2
function dx_166(): string {
  let r: string;
  try { r = show(v166[2]); } catch (e) { r = "!" + (e as any)?.name; }
  const v166 = [10, 20, 30];
  return r;
}
check(166, [dx_166()]);
// arr-length
function dx_167(): string {
  let r: string;
  try { r = show(v167.length); } catch (e) { r = "!" + (e as any)?.name; }
  const v167 = [10, 20, 30];
  return r;
}
check(167, [dx_167()]);
// arr-set
function dx_168(): string {
  let r: string;
  try { r = show((v168[1] = 5)); } catch (e) { r = "!" + (e as any)?.name; }
  const v168 = [10, 20, 30];
  return r;
}
check(168, [dx_168()]);
// arr-push
function dx_169(): string {
  let r: string;
  try { r = show(v169.push(4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v169 = [10, 20, 30];
  return r;
}
check(169, [dx_169()]);
// arr-pop
function dx_170(): string {
  let r: string;
  try { r = show(v170.pop()); } catch (e) { r = "!" + (e as any)?.name; }
  const v170 = [10, 20, 30];
  return r;
}
check(170, [dx_170()]);
// arr-spread
function dx_171(): string {
  let r: string;
  try { r = show([...v171].length); } catch (e) { r = "!" + (e as any)?.name; }
  const v171 = [10, 20, 30];
  return r;
}
check(171, [dx_171()]);
// arr-map
function dx_172(): string {
  let r: string;
  try { r = show(v172.map((x) => x + 1).join()); } catch (e) { r = "!" + (e as any)?.name; }
  const v172 = [10, 20, 30];
  return r;
}
check(172, [dx_172()]);
// arr-foreach
function dx_173(): string {
  let r: string;
  try { r = show((() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v173 = [10, 20, 30];
  return r;
}
check(173, [dx_173()]);
// arr-forof
function dx_174(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (const x of v174) s += x; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v174 = [10, 20, 30];
  return r;
}
check(174, [dx_174()]);
// arr-for
function dx_175(): string {
  let r: string;
  try { r = show((() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v175 = [10, 20, 30];
  return r;
}
check(175, [dx_175()]);
// arr-destruct
function dx_176(): string {
  let r: string;
  try { r = show((() => { const [a, b] = v176; return a + b; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v176 = [10, 20, 30];
  return r;
}
check(176, [dx_176()]);
// arr-includes
function dx_177(): string {
  let r: string;
  try { r = show(v177.includes(20)); } catch (e) { r = "!" + (e as any)?.name; }
  const v177 = [10, 20, 30];
  return r;
}
check(177, [dx_177()]);
// arr-var-index
function dx_178(): string {
  let r: string;
  try { r = show(v178[one[0]]); } catch (e) { r = "!" + (e as any)?.name; }
  const v178 = [10, 20, 30];
  return r;
}
check(178, [dx_178()]);
// arr-2d
function dx_179(): string {
  let r: string;
  try { r = show(v179[1][0]); } catch (e) { r = "!" + (e as any)?.name; }
  const v179 = [[1, 2], [3, 4]];
  return r;
}
check(179, [dx_179()]);
// arr-isarray
function dx_180(): string {
  let r: string;
  try { r = show(Array.isArray(v180)); } catch (e) { r = "!" + (e as any)?.name; }
  const v180 = [10, 20, 30];
  return r;
}
check(180, [dx_180()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
