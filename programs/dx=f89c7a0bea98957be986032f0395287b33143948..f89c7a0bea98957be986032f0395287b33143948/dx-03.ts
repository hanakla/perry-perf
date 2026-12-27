import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError","42":"!ReferenceError","43":"!ReferenceError","44":"!ReferenceError","45":"!ReferenceError","46":"!ReferenceError","47":"!ReferenceError","48":"!ReferenceError","49":"!ReferenceError","50":"!ReferenceError","51":"!ReferenceError","52":"!ReferenceError","53":"!ReferenceError","54":"!ReferenceError","55":"!ReferenceError","56":"!ReferenceError","57":"!ReferenceError","58":"!ReferenceError","59":"!ReferenceError","60":"!ReferenceError"};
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
// instanceof-right
function dx_41(): string {
  let r: string;
  try { r = show(point instanceof v41); } catch (e) { r = "!" + (e as any)?.name; }
  const v41 = Point;
  return r;
}
check(41, [dx_41()]);
// instanceof-left
function dx_42(): string {
  let r: string;
  try { r = show(v42 instanceof Point); } catch (e) { r = "!" + (e as any)?.name; }
  const v42 = new Point(2);
  return r;
}
check(42, [dx_42()]);
// extends
function dx_43(): string {
  let r: string;
  try { r = show(new (class extends v43 {})(2).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v43 = Point;
  return r;
}
check(43, [dx_43()]);
// reflect-construct
function dx_44(): string {
  let r: string;
  try { r = show(Reflect.construct(v44, one).x); } catch (e) { r = "!" + (e as any)?.name; }
  const v44 = Point;
  return r;
}
check(44, [dx_44()]);
// inst-method
function dx_45(): string {
  let r: string;
  try { r = show(v45.get()); } catch (e) { r = "!" + (e as any)?.name; }
  const v45 = new Point(2);
  return r;
}
check(45, [dx_45()]);
// inst-pure-method
function dx_46(): string {
  let r: string;
  try { r = show(v46.five()); } catch (e) { r = "!" + (e as any)?.name; }
  const v46 = new Point(2);
  return r;
}
check(46, [dx_46()]);
// inst-field
function dx_47(): string {
  let r: string;
  try { r = show(v47.x); } catch (e) { r = "!" + (e as any)?.name; }
  const v47 = new Point(2);
  return r;
}
check(47, [dx_47()]);
// inst-empty-method
function dx_48(): string {
  let r: string;
  try { r = show((v48.nothing(), 1)); } catch (e) { r = "!" + (e as any)?.name; }
  const v48 = new Point(2);
  return r;
}
check(48, [dx_48()]);
// inst-getter
function dx_49(): string {
  let r: string;
  try { r = show(v49.half); } catch (e) { r = "!" + (e as any)?.name; }
  const v49 = new Point(2);
  return r;
}
check(49, [dx_49()]);
// inst-field-set
function dx_50(): string {
  let r: string;
  try { r = show((v50.x = 9)); } catch (e) { r = "!" + (e as any)?.name; }
  const v50 = new Point(2);
  return r;
}
check(50, [dx_50()]);
// obj-method
function dx_51(): string {
  let r: string;
  try { r = show(v51.add(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v51 = { add(a: any, b: any) { return a + b; } };
  return r;
}
check(51, [dx_51()]);
// obj-arrow
function dx_52(): string {
  let r: string;
  try { r = show(v52.add(3, 4)); } catch (e) { r = "!" + (e as any)?.name; }
  const v52 = { add: (a: any, b: any) => a + b };
  return r;
}
check(52, [dx_52()]);
// obj-prop
function dx_53(): string {
  let r: string;
  try { r = show(v53.x); } catch (e) { r = "!" + (e as any)?.name; }
  const v53 = { x: 1, y: 2 };
  return r;
}
check(53, [dx_53()]);
// obj-prop2
function dx_54(): string {
  let r: string;
  try { r = show(v54.x + v54.y); } catch (e) { r = "!" + (e as any)?.name; }
  const v54 = { x: 1, y: 2 };
  return r;
}
check(54, [dx_54()]);
// obj-set
function dx_55(): string {
  let r: string;
  try { r = show((v55.x = 9)); } catch (e) { r = "!" + (e as any)?.name; }
  const v55 = { x: 1 };
  return r;
}
check(55, [dx_55()]);
// obj-nested
function dx_56(): string {
  let r: string;
  try { r = show(v56.x.y); } catch (e) { r = "!" + (e as any)?.name; }
  const v56 = { x: { y: 2 } };
  return r;
}
check(56, [dx_56()]);
// obj-miss
function dx_57(): string {
  let r: string;
  try { r = show(v57.zz); } catch (e) { r = "!" + (e as any)?.name; }
  const v57 = { x: 1 } as any;
  return r;
}
check(57, [dx_57()]);
// obj-update
function dx_58(): string {
  let r: string;
  try { r = show(v58.x++); } catch (e) { r = "!" + (e as any)?.name; }
  const v58 = { x: 1 };
  return r;
}
check(58, [dx_58()]);
// obj-delete
function dx_59(): string {
  let r: string;
  try { r = show(delete v59.x); } catch (e) { r = "!" + (e as any)?.name; }
  const v59 = { x: 1 } as any;
  return r;
}
check(59, [dx_59()]);
// obj-destruct
function dx_60(): string {
  let r: string;
  try { r = show((() => { const { x } = v60; return x; })()); } catch (e) { r = "!" + (e as any)?.name; }
  const v60 = { x: 1 };
  return r;
}
check(60, [dx_60()]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
