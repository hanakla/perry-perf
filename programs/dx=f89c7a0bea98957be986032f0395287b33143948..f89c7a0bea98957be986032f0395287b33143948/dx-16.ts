import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"301":"!ReferenceError","302":"!ReferenceError","303":"!ReferenceError","304":"!ReferenceError","305":"!ReferenceError","306":"!ReferenceError","307":"!ReferenceError","308":"!ReferenceError","309":"!ReferenceError","310":"!ReferenceError","311":"!ReferenceError","312":"!ReferenceError","313":"!ReferenceError","314":"!ReferenceError","315":"!ReferenceError","316":"!ReferenceError","317":"!ReferenceError","318":"!ReferenceError","319":"!ReferenceError","320":"!ReferenceError"};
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
// let-stradd
function dx_301(): string {
  let r: string;
  try { r = show((v301 += "y")); } catch (e) { r = "!" + (e as any)?.name; }
  let v301 = "x";
  return r;
}
check(301, [dx_301()]);
// let-nullish
function dx_302(): string {
  let r: string;
  try { r = show((v302 ??= 1)); } catch (e) { r = "!" + (e as any)?.name; }
  let v302 = 3;
  return r;
}
check(302, [dx_302()]);
// let-or
function dx_303(): string {
  let r: string;
  try { r = show((v303 ||= 1)); } catch (e) { r = "!" + (e as any)?.name; }
  let v303 = 0;
  return r;
}
check(303, [dx_303()]);
// let-inc-stmt
function dx_304(): string {
  let r: string;
  try { r = show((() => { v304++; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  let v304 = 3;
  return r;
}
check(304, [dx_304()]);
// let-noinit
function dx_305(): string {
  let r: string;
  try { r = show(v305 === undefined); } catch (e) { r = "!" + (e as any)?.name; }
  let v305 = undefined;
  return r;
}
check(305, [dx_305()]);
// let-call
function dx_306(): string {
  let r: string;
  try { r = show(v306(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  let v306 = named;
  return r;
}
check(306, [dx_306()]);
// let-destruct
function dx_307(): string {
  let r: string;
  try { r = show((() => { [v307] = [8]; return 1; })()); } catch (e) { r = "!" + (e as any)?.name; }
  let v307 = 3;
  return r;
}
check(307, [dx_307()]);
// o-entries
function dx_308(): string {
  let r: string;
  try { r = show(v308({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v308 = Object.entries;
  return r;
}
check(308, [dx_308()]);
// o-values
function dx_309(): string {
  let r: string;
  try { r = show(v309({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v309 = Object.values;
  return r;
}
check(309, [dx_309()]);
// o-create
function dx_310(): string {
  let r: string;
  try { r = show(typeof v310(null)); } catch (e) { r = "!" + (e as any)?.name; }
  const v310 = Object.create;
  return r;
}
check(310, [dx_310()]);
// o-proto
function dx_311(): string {
  let r: string;
  try { r = show(typeof v311({})); } catch (e) { r = "!" + (e as any)?.name; }
  const v311 = Object.getPrototypeOf;
  return r;
}
check(311, [dx_311()]);
// o-setproto
function dx_312(): string {
  let r: string;
  try { r = show(typeof v312({}, null)); } catch (e) { r = "!" + (e as any)?.name; }
  const v312 = Object.setPrototypeOf;
  return r;
}
check(312, [dx_312()]);
// o-names
function dx_313(): string {
  let r: string;
  try { r = show(v313({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v313 = Object.getOwnPropertyNames;
  return r;
}
check(313, [dx_313()]);
// o-desc
function dx_314(): string {
  let r: string;
  try { r = show(typeof v314({ a: 1 }, "a")); } catch (e) { r = "!" + (e as any)?.name; }
  const v314 = Object.getOwnPropertyDescriptor;
  return r;
}
check(314, [dx_314()]);
// o-from
function dx_315(): string {
  let r: string;
  try { r = show(typeof v315([])); } catch (e) { r = "!" + (e as any)?.name; }
  const v315 = Object.fromEntries;
  return r;
}
check(315, [dx_315()]);
// o-is
function dx_316(): string {
  let r: string;
  try { r = show(v316(1, 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v316 = Object.is;
  return r;
}
check(316, [dx_316()]);
// o-frozen
function dx_317(): string {
  let r: string;
  try { r = show(v317({})); } catch (e) { r = "!" + (e as any)?.name; }
  const v317 = Object.isFrozen;
  return r;
}
check(317, [dx_317()]);
// o-args
function dx_318(): string {
  let r: string;
  try { r = show(v318({ a: mark() }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v318 = Object.keys;
  return r;
}
check(318, [dx_318()]);
// o-spread
function dx_319(): string {
  let r: string;
  try { r = show(typeof v319(...([{}, {}] as [any, any]))); } catch (e) { r = "!" + (e as any)?.name; }
  const v319 = Object.assign;
  return r;
}
check(319, [dx_319()]);
// o-alias2
function dx_320(): string {
  let r: string;
  try { r = show(v320({ a: 1 }).length); } catch (e) { r = "!" + (e as any)?.name; }
  const v320 = aliasKeys;
  return r;
}
check(320, [dx_320()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
