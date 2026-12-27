import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|n7","22":"!ReferenceError|n7","23":"!ReferenceError|n7","24":"!ReferenceError|n7","25":"!ReferenceError|n2","26":"!ReferenceError|snamed","27":"!ReferenceError|s2,3","28":"!ReferenceError|s2,1","29":"!ReferenceError|n3","30":"!ReferenceError|n7","31":"!ReferenceError|n2","32":"!ReferenceError|n2","33":"!ReferenceError|n1","34":"!ReferenceError|n5","35":"!ReferenceError|n2","36":"!ReferenceError|n1","37":"!ReferenceError|n3","38":"!ReferenceError|n4","39":"!ReferenceError|n7","40":"!ReferenceError|sobject"};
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
function cm_21(): string[] {
  class Early { m(): any { return v21.bind(null, 3)(4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v21 = named;
  return [early, attempt(() => e.m())];
}
check(21, cm_21());
// arrow-dot-call
function cm_22(): string[] {
  class Early { m(): any { return v22.call(null, 3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v22 = (a: any, b: any) => a + b;
  return [early, attempt(() => e.m())];
}
check(22, cm_22());
// arrow-dot-apply
function cm_23(): string[] {
  class Early { m(): any { return v23.apply(null, pair as any); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v23 = (a: any, b: any) => a + b;
  return [early, attempt(() => e.m())];
}
check(23, cm_23());
// reflect-apply
function cm_24(): string[] {
  class Early { m(): any { return Reflect.apply(v24, null, pair); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v24 = named;
  return [early, attempt(() => e.m())];
}
check(24, cm_24());
// fn-length
function cm_25(): string[] {
  class Early { m(): any { return v25.length; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v25 = named;
  return [early, attempt(() => e.m())];
}
check(25, cm_25());
// fn-name
function cm_26(): string[] {
  class Early { m(): any { return v26.name; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v26 = named;
  return [early, attempt(() => e.m())];
}
check(26, cm_26());
// as-callback
function cm_27(): string[] {
  class Early { m(): any { return [1, 2].map(v27 as any).join(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v27 = named2;
  return [early, attempt(() => e.m())];
}
check(27, cm_27());
// sort-callback
function cm_28(): string[] {
  class Early { m(): any { return [1, 2].sort(v28).join(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v28 = (a: any, b: any) => b - a;
  return [early, attempt(() => e.m())];
}
check(28, cm_28());
// tag
function cm_29(): string[] {
  class Early { m(): any { return v29`a${1}b`; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v29 = tagger;
  return [early, attempt(() => e.m())];
}
check(29, cm_29());
// alias-of-alias
function cm_30(): string[] {
  class Early { m(): any { return v30(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v30 = aliasNamed;
  return [early, attempt(() => e.m())];
}
check(30, cm_30());
// new-class
function cm_31(): string[] {
  class Early { m(): any { return new (v31 as any)(2).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v31 = Point;
  return [early, attempt(() => e.m())];
}
check(31, cm_31());
// new-class-bare
function cm_32(): string[] {
  class Early { m(): any { return new v32(2).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v32 = Point;
  return [early, attempt(() => e.m())];
}
check(32, cm_32());
// new-class-spread
function cm_33(): string[] {
  class Early { m(): any { return new v33(...(one as [number])).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v33 = Point;
  return [early, attempt(() => e.m())];
}
check(33, cm_33());
// new-classexpr
function cm_34(): string[] {
  class Early { m(): any { return new v34().x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v34 = class { x = 5; };
  return [early, attempt(() => e.m())];
}
check(34, cm_34());
// new-fn
function cm_35(): string[] {
  class Early { m(): any { return new (v35 as any)(2).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v35 = OldPoint;
  return [early, attempt(() => e.m())];
}
check(35, cm_35());
// new-noargs
function cm_36(): string[] {
  class Early { m(): any { return (new (v36 as any), 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v36 = Point;
  return [early, attempt(() => e.m())];
}
check(36, cm_36());
// static-method
function cm_37(): string[] {
  class Early { m(): any { return v37.make(3).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v37 = Point;
  return [early, attempt(() => e.m())];
}
check(37, cm_37());
// static-field
function cm_38(): string[] {
  class Early { m(): any { return v38.count; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v38 = Point;
  return [early, attempt(() => e.m())];
}
check(38, cm_38());
// static-pure
function cm_39(): string[] {
  class Early { m(): any { return v39.seven(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v39 = Point;
  return [early, attempt(() => e.m())];
}
check(39, cm_39());
// proto
function cm_40(): string[] {
  class Early { m(): any { return typeof v40.prototype; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v40 = Point;
  return [early, attempt(() => e.m())];
}
check(40, cm_40());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
