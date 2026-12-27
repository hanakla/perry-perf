import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError|!ReferenceError|btrue|btrue","42":"!ReferenceError|!ReferenceError|btrue|btrue","43":"!ReferenceError|!ReferenceError|n2|n2","44":"!ReferenceError|!ReferenceError|n1|n1","45":"!ReferenceError|!ReferenceError|n2|n2","46":"!ReferenceError|!ReferenceError|n5|n5","47":"!ReferenceError|!ReferenceError|n2|n2","48":"!ReferenceError|!ReferenceError|n1|n1","49":"!ReferenceError|!ReferenceError|n1|n1","50":"!ReferenceError|!ReferenceError|n9|n9","51":"!ReferenceError|!ReferenceError|n7|n7","52":"!ReferenceError|!ReferenceError|n7|n7","53":"!ReferenceError|!ReferenceError|n1|n1","54":"!ReferenceError|!ReferenceError|n3|n3","55":"!ReferenceError|!ReferenceError|n9|n9","56":"!ReferenceError|!ReferenceError|n2|n2","57":"!ReferenceError|!ReferenceError|uundefined|uundefined","58":"!ReferenceError|!ReferenceError|n1|n2","59":"!ReferenceError|!ReferenceError|btrue|btrue","60":"!ReferenceError|!ReferenceError|n1|n1"};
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
class Mc_41 { m(): any { return point instanceof v41; } static s(): any { return point instanceof v41; } }
const mc_41 = new Mc_41();
const mearly_41 = [attempt(() => mc_41.m()), attempt(() => Mc_41.s())];
const v41 = Point;
check(41, [...mearly_41, attempt(() => mc_41.m()), attempt(() => Mc_41.s())]);
// instanceof-left
class Mc_42 { m(): any { return v42 instanceof Point; } static s(): any { return v42 instanceof Point; } }
const mc_42 = new Mc_42();
const mearly_42 = [attempt(() => mc_42.m()), attempt(() => Mc_42.s())];
const v42 = new Point(2);
check(42, [...mearly_42, attempt(() => mc_42.m()), attempt(() => Mc_42.s())]);
// extends
class Mc_43 { m(): any { return new (class extends v43 {})(2).x; } static s(): any { return new (class extends v43 {})(2).x; } }
const mc_43 = new Mc_43();
const mearly_43 = [attempt(() => mc_43.m()), attempt(() => Mc_43.s())];
const v43 = Point;
check(43, [...mearly_43, attempt(() => mc_43.m()), attempt(() => Mc_43.s())]);
// reflect-construct
class Mc_44 { m(): any { return Reflect.construct(v44, one).x; } static s(): any { return Reflect.construct(v44, one).x; } }
const mc_44 = new Mc_44();
const mearly_44 = [attempt(() => mc_44.m()), attempt(() => Mc_44.s())];
const v44 = Point;
check(44, [...mearly_44, attempt(() => mc_44.m()), attempt(() => Mc_44.s())]);
// inst-method
class Mc_45 { m(): any { return v45.get(); } static s(): any { return v45.get(); } }
const mc_45 = new Mc_45();
const mearly_45 = [attempt(() => mc_45.m()), attempt(() => Mc_45.s())];
const v45 = new Point(2);
check(45, [...mearly_45, attempt(() => mc_45.m()), attempt(() => Mc_45.s())]);
// inst-pure-method
class Mc_46 { m(): any { return v46.five(); } static s(): any { return v46.five(); } }
const mc_46 = new Mc_46();
const mearly_46 = [attempt(() => mc_46.m()), attempt(() => Mc_46.s())];
const v46 = new Point(2);
check(46, [...mearly_46, attempt(() => mc_46.m()), attempt(() => Mc_46.s())]);
// inst-field
class Mc_47 { m(): any { return v47.x; } static s(): any { return v47.x; } }
const mc_47 = new Mc_47();
const mearly_47 = [attempt(() => mc_47.m()), attempt(() => Mc_47.s())];
const v47 = new Point(2);
check(47, [...mearly_47, attempt(() => mc_47.m()), attempt(() => Mc_47.s())]);
// inst-empty-method
class Mc_48 { m(): any { return (v48.nothing(), 1); } static s(): any { return (v48.nothing(), 1); } }
const mc_48 = new Mc_48();
const mearly_48 = [attempt(() => mc_48.m()), attempt(() => Mc_48.s())];
const v48 = new Point(2);
check(48, [...mearly_48, attempt(() => mc_48.m()), attempt(() => Mc_48.s())]);
// inst-getter
class Mc_49 { m(): any { return v49.half; } static s(): any { return v49.half; } }
const mc_49 = new Mc_49();
const mearly_49 = [attempt(() => mc_49.m()), attempt(() => Mc_49.s())];
const v49 = new Point(2);
check(49, [...mearly_49, attempt(() => mc_49.m()), attempt(() => Mc_49.s())]);
// inst-field-set
class Mc_50 { m(): any { return (v50.x = 9); } static s(): any { return (v50.x = 9); } }
const mc_50 = new Mc_50();
const mearly_50 = [attempt(() => mc_50.m()), attempt(() => Mc_50.s())];
const v50 = new Point(2);
check(50, [...mearly_50, attempt(() => mc_50.m()), attempt(() => Mc_50.s())]);
// obj-method
class Mc_51 { m(): any { return v51.add(3, 4); } static s(): any { return v51.add(3, 4); } }
const mc_51 = new Mc_51();
const mearly_51 = [attempt(() => mc_51.m()), attempt(() => Mc_51.s())];
const v51 = { add(a: any, b: any) { return a + b; } };
check(51, [...mearly_51, attempt(() => mc_51.m()), attempt(() => Mc_51.s())]);
// obj-arrow
class Mc_52 { m(): any { return v52.add(3, 4); } static s(): any { return v52.add(3, 4); } }
const mc_52 = new Mc_52();
const mearly_52 = [attempt(() => mc_52.m()), attempt(() => Mc_52.s())];
const v52 = { add: (a: any, b: any) => a + b };
check(52, [...mearly_52, attempt(() => mc_52.m()), attempt(() => Mc_52.s())]);
// obj-prop
class Mc_53 { m(): any { return v53.x; } static s(): any { return v53.x; } }
const mc_53 = new Mc_53();
const mearly_53 = [attempt(() => mc_53.m()), attempt(() => Mc_53.s())];
const v53 = { x: 1, y: 2 };
check(53, [...mearly_53, attempt(() => mc_53.m()), attempt(() => Mc_53.s())]);
// obj-prop2
class Mc_54 { m(): any { return v54.x + v54.y; } static s(): any { return v54.x + v54.y; } }
const mc_54 = new Mc_54();
const mearly_54 = [attempt(() => mc_54.m()), attempt(() => Mc_54.s())];
const v54 = { x: 1, y: 2 };
check(54, [...mearly_54, attempt(() => mc_54.m()), attempt(() => Mc_54.s())]);
// obj-set
class Mc_55 { m(): any { return (v55.x = 9); } static s(): any { return (v55.x = 9); } }
const mc_55 = new Mc_55();
const mearly_55 = [attempt(() => mc_55.m()), attempt(() => Mc_55.s())];
const v55 = { x: 1 };
check(55, [...mearly_55, attempt(() => mc_55.m()), attempt(() => Mc_55.s())]);
// obj-nested
class Mc_56 { m(): any { return v56.x.y; } static s(): any { return v56.x.y; } }
const mc_56 = new Mc_56();
const mearly_56 = [attempt(() => mc_56.m()), attempt(() => Mc_56.s())];
const v56 = { x: { y: 2 } };
check(56, [...mearly_56, attempt(() => mc_56.m()), attempt(() => Mc_56.s())]);
// obj-miss
class Mc_57 { m(): any { return v57.zz; } static s(): any { return v57.zz; } }
const mc_57 = new Mc_57();
const mearly_57 = [attempt(() => mc_57.m()), attempt(() => Mc_57.s())];
const v57 = { x: 1 } as any;
check(57, [...mearly_57, attempt(() => mc_57.m()), attempt(() => Mc_57.s())]);
// obj-update
class Mc_58 { m(): any { return v58.x++; } static s(): any { return v58.x++; } }
const mc_58 = new Mc_58();
const mearly_58 = [attempt(() => mc_58.m()), attempt(() => Mc_58.s())];
const v58 = { x: 1 };
check(58, [...mearly_58, attempt(() => mc_58.m()), attempt(() => Mc_58.s())]);
// obj-delete
class Mc_59 { m(): any { return delete v59.x; } static s(): any { return delete v59.x; } }
const mc_59 = new Mc_59();
const mearly_59 = [attempt(() => mc_59.m()), attempt(() => Mc_59.s())];
const v59 = { x: 1 } as any;
check(59, [...mearly_59, attempt(() => mc_59.m()), attempt(() => Mc_59.s())]);
// obj-destruct
class Mc_60 { m(): any { return (() => { const { x } = v60; return x; })(); } static s(): any { return (() => { const { x } = v60; return x; })(); } }
const mc_60 = new Mc_60();
const mearly_60 = [attempt(() => mc_60.m()), attempt(() => Mc_60.s())];
const v60 = { x: 1 };
check(60, [...mearly_60, attempt(() => mc_60.m()), attempt(() => Mc_60.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
