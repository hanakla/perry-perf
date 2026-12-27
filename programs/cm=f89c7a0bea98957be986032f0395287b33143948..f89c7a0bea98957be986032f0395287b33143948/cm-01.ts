import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"1":"!ReferenceError|n7","2":"!ReferenceError|nNaN","3":"!ReferenceError|n7","4":"!ReferenceError|n7/1","5":"!ReferenceError|n7","6":"!ReferenceError|n7/1","7":"!ReferenceError|n10","8":"!ReferenceError|n7","9":"!ReferenceError|n7","10":"!ReferenceError|n7","11":"!ReferenceError|n7","12":"!ReferenceError|n7","13":"!ReferenceError|n7","14":"!ReferenceError|n2","15":"!ReferenceError|n2","16":"!ReferenceError|n2","17":"!ReferenceError|n13","18":"!ReferenceError|n2","19":"!ReferenceError|n7","20":"!ReferenceError|n7"};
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
function cm_1(): string[] {
  class Early { m(): any { return v1(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v1 = named;
  return [early, attempt(() => e.m())];
}
check(1, cm_1());
// call-decl-1
function cm_2(): string[] {
  class Early { m(): any { return v2(3); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v2 = named;
  return [early, attempt(() => e.m())];
}
check(2, cm_2());
// call-decl-3
function cm_3(): string[] {
  class Early { m(): any { return v3(3, 4, 5); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v3 = named;
  return [early, attempt(() => e.m())];
}
check(3, cm_3());
// call-args-first
function cm_4(): string[] {
  class Early { m(): any { return v4(mark(), 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v4 = named;
  return [early, attempt(() => e.m())];
}
check(4, cm_4());
// call-arrow
function cm_5(): string[] {
  class Early { m(): any { return v5(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v5 = (a: any, b: any) => a + b;
  return [early, attempt(() => e.m())];
}
check(5, cm_5());
// call-arrow-args
function cm_6(): string[] {
  class Early { m(): any { return v6(mark(), 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v6 = (a: any, b: any) => a + b;
  return [early, attempt(() => e.m())];
}
check(6, cm_6());
// call-block-arrow
function cm_7(): string[] {
  class Early { m(): any { return v7(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
  return [early, attempt(() => e.m())];
}
check(7, cm_7());
// call-fnexpr
function cm_8(): string[] {
  class Early { m(): any { return v8(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v8 = function (a: any, b: any) { return a + b; };
  return [early, attempt(() => e.m())];
}
check(8, cm_8());
// call-const-arrow
function cm_9(): string[] {
  class Early { m(): any { return v9(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v9 = () => 7;
  return [early, attempt(() => e.m())];
}
check(9, cm_9());
// call-method-value
function cm_10(): string[] {
  class Early { m(): any { return v10(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v10 = table.add;
  return [early, attempt(() => e.m())];
}
check(10, cm_10());
// call-opt
function cm_11(): string[] {
  class Early { m(): any { return v11?.(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v11 = named;
  return [early, attempt(() => e.m())];
}
check(11, cm_11());
// spread-decl
function cm_12(): string[] {
  class Early { m(): any { return v12(...pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v12 = named;
  return [early, attempt(() => e.m())];
}
check(12, cm_12());
// spread-arrow
function cm_13(): string[] {
  class Early { m(): any { return v13(...pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v13 = (a: any, b: any) => a + b;
  return [early, attempt(() => e.m())];
}
check(13, cm_13());
// spread-rest
function cm_14(): string[] {
  class Early { m(): any { return v14(...pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v14 = restful;
  return [early, attempt(() => e.m())];
}
check(14, cm_14());
// spread-mixed
function cm_15(): string[] {
  class Early { m(): any { return v15(1, ...one); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v15 = named;
  return [early, attempt(() => e.m())];
}
check(15, cm_15());
// call-rest
function cm_16(): string[] {
  class Early { m(): any { return v16(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v16 = restful;
  return [early, attempt(() => e.m())];
}
check(16, cm_16());
// call-default
function cm_17(): string[] {
  class Early { m(): any { return v17(3); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v17 = defaulted;
  return [early, attempt(() => e.m())];
}
check(17, cm_17());
// call-args-obj
function cm_18(): string[] {
  class Early { m(): any { return v18(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v18 = counting;
  return [early, attempt(() => e.m())];
}
check(18, cm_18());
// dot-call
function cm_19(): string[] {
  class Early { m(): any { return v19.call(null, 3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v19 = named;
  return [early, attempt(() => e.m())];
}
check(19, cm_19());
// dot-apply
function cm_20(): string[] {
  class Early { m(): any { return v20.apply(null, pair as any); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v20 = named;
  return [early, attempt(() => e.m())];
}
check(20, cm_20());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
