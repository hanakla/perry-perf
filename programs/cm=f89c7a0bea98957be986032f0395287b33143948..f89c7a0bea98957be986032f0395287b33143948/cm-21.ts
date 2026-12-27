import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"401":"!ReferenceError|n2","402":"!ReferenceError|n0","403":"!ReferenceError|uundefined","404":"!ReferenceError|n7","405":"!ReferenceError|n7","406":"!ReferenceError|btrue","407":"!ReferenceError|saz","408":"!ReferenceError|sobject","409":"!ReferenceError|sobject","410":"!ReferenceError|n3","411":"!ReferenceError|sobject"};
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
// c-arrow-in
function cm_401(): string[] {
  class Early { m(): any { return [1].map((x) => v401(x, 1))[0]; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v401 = named;
  return [early, attempt(() => e.m())];
}
check(401, cm_401());
// c-noargs
function cm_402(): string[] {
  class Early { m(): any { return v402(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v402 = counting;
  return [early, attempt(() => e.m())];
}
check(402, cm_402());
// c-void
function cm_403(): string[] {
  class Early { m(): any { return v403(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v403 = empty;
  return [early, attempt(() => e.m())];
}
check(403, cm_403());
// c-let
function cm_404(): string[] {
  class Early { m(): any { return v404(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  let v404 = named;
  return [early, attempt(() => e.m())];
}
check(404, cm_404());
// c-paramtype
function cm_405(): string[] {
  class Early { m(): any { return v405(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v405 = typedAdd;
  return [early, attempt(() => e.m())];
}
check(405, cm_405());
// c-typed-bool
function cm_406(): string[] {
  class Early { m(): any { return v406(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v406 = typedLess;
  return [early, attempt(() => e.m())];
}
check(406, cm_406());
// c-typed-str
function cm_407(): string[] {
  class Early { m(): any { return v407("a"); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v407 = typedStr;
  return [early, attempt(() => e.m())];
}
check(407, cm_407());
// c-gen
function cm_408(): string[] {
  class Early { m(): any { return typeof v408(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v408 = genFn;
  return [early, attempt(() => e.m())];
}
check(408, cm_408());
// c-async
function cm_409(): string[] {
  class Early { m(): any { return typeof v409(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v409 = asyncFn;
  return [early, attempt(() => e.m())];
}
check(409, cm_409());
// c-tag-member
function cm_410(): string[] {
  class Early { m(): any { return v410.t`a${1}b`; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v410 = { t: tagger };
  return [early, attempt(() => e.m())];
}
check(410, cm_410());
// c-new-fn
function cm_411(): string[] {
  class Early { m(): any { return typeof new (v411 as any)(1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v411 = OldPoint;
  return [early, attempt(() => e.m())];
}
check(411, cm_411());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
