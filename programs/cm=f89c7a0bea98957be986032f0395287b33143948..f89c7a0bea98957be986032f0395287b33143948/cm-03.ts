import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError|btrue","42":"!ReferenceError|btrue","43":"!ReferenceError|n2","44":"!ReferenceError|n1","45":"!ReferenceError|n2","46":"!ReferenceError|n5","47":"!ReferenceError|n2","48":"!ReferenceError|n1","49":"!ReferenceError|n1","50":"!ReferenceError|n9","51":"!ReferenceError|n7","52":"!ReferenceError|n7","53":"!ReferenceError|n1","54":"!ReferenceError|n3","55":"!ReferenceError|n9","56":"!ReferenceError|n2","57":"!ReferenceError|uundefined","58":"!ReferenceError|n1","59":"!ReferenceError|btrue","60":"!ReferenceError|n1"};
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
function cm_41(): string[] {
  class Early { m(): any { return point instanceof v41; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v41 = Point;
  return [early, attempt(() => e.m())];
}
check(41, cm_41());
// instanceof-left
function cm_42(): string[] {
  class Early { m(): any { return v42 instanceof Point; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v42 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(42, cm_42());
// extends
function cm_43(): string[] {
  class Early { m(): any { return new (class extends v43 {})(2).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v43 = Point;
  return [early, attempt(() => e.m())];
}
check(43, cm_43());
// reflect-construct
function cm_44(): string[] {
  class Early { m(): any { return Reflect.construct(v44, one).x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v44 = Point;
  return [early, attempt(() => e.m())];
}
check(44, cm_44());
// inst-method
function cm_45(): string[] {
  class Early { m(): any { return v45.get(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v45 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(45, cm_45());
// inst-pure-method
function cm_46(): string[] {
  class Early { m(): any { return v46.five(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v46 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(46, cm_46());
// inst-field
function cm_47(): string[] {
  class Early { m(): any { return v47.x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v47 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(47, cm_47());
// inst-empty-method
function cm_48(): string[] {
  class Early { m(): any { return (v48.nothing(), 1); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v48 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(48, cm_48());
// inst-getter
function cm_49(): string[] {
  class Early { m(): any { return v49.half; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v49 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(49, cm_49());
// inst-field-set
function cm_50(): string[] {
  class Early { m(): any { return (v50.x = 9); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v50 = new Point(2);
  return [early, attempt(() => e.m())];
}
check(50, cm_50());
// obj-method
function cm_51(): string[] {
  class Early { m(): any { return v51.add(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v51 = { add(a: any, b: any) { return a + b; } };
  return [early, attempt(() => e.m())];
}
check(51, cm_51());
// obj-arrow
function cm_52(): string[] {
  class Early { m(): any { return v52.add(3, 4); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v52 = { add: (a: any, b: any) => a + b };
  return [early, attempt(() => e.m())];
}
check(52, cm_52());
// obj-prop
function cm_53(): string[] {
  class Early { m(): any { return v53.x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v53 = { x: 1, y: 2 };
  return [early, attempt(() => e.m())];
}
check(53, cm_53());
// obj-prop2
function cm_54(): string[] {
  class Early { m(): any { return v54.x + v54.y; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v54 = { x: 1, y: 2 };
  return [early, attempt(() => e.m())];
}
check(54, cm_54());
// obj-set
function cm_55(): string[] {
  class Early { m(): any { return (v55.x = 9); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v55 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(55, cm_55());
// obj-nested
function cm_56(): string[] {
  class Early { m(): any { return v56.x.y; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v56 = { x: { y: 2 } };
  return [early, attempt(() => e.m())];
}
check(56, cm_56());
// obj-miss
function cm_57(): string[] {
  class Early { m(): any { return v57.zz; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v57 = { x: 1 } as any;
  return [early, attempt(() => e.m())];
}
check(57, cm_57());
// obj-update
function cm_58(): string[] {
  class Early { m(): any { return v58.x++; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v58 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(58, cm_58());
// obj-delete
function cm_59(): string[] {
  class Early { m(): any { return delete v59.x; } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v59 = { x: 1 } as any;
  return [early, attempt(() => e.m())];
}
check(59, cm_59());
// obj-destruct
function cm_60(): string[] {
  class Early { m(): any { return (() => { const { x } = v60; return x; })(); } }
  const e = new Early();
  const early = attempt(() => e.m());
  const v60 = { x: 1 };
  return [early, attempt(() => e.m())];
}
check(60, cm_60());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
