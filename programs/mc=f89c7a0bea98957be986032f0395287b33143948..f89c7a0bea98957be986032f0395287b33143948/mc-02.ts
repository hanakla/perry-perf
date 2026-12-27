import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"21":"!ReferenceError|!ReferenceError|n7|n7","22":"!ReferenceError|!ReferenceError|n7|n7","23":"!ReferenceError|!ReferenceError|n7|n7","24":"!ReferenceError|!ReferenceError|n7|n7","25":"!ReferenceError|!ReferenceError|n2|n2","26":"!ReferenceError|!ReferenceError|snamed|snamed","27":"!ReferenceError|!ReferenceError|s2,3|s2,3","28":"!ReferenceError|!ReferenceError|s2,1|s2,1","29":"!ReferenceError|!ReferenceError|n3|n3","30":"!ReferenceError|!ReferenceError|n7|n7","31":"!ReferenceError|!ReferenceError|n2|n2","32":"!ReferenceError|!ReferenceError|n2|n2","33":"!ReferenceError|!ReferenceError|n1|n1","34":"!ReferenceError|!ReferenceError|n5|n5","35":"!ReferenceError|!ReferenceError|n2|n2","36":"!ReferenceError|!ReferenceError|n1|n1","37":"!ReferenceError|!ReferenceError|n3|n3","38":"!ReferenceError|!ReferenceError|n4|n4","39":"!ReferenceError|!ReferenceError|n7|n7","40":"!ReferenceError|!ReferenceError|sobject|sobject"};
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
class Mc_21 { m(): any { return v21.bind(null, 3)(4); } static s(): any { return v21.bind(null, 3)(4); } }
const mc_21 = new Mc_21();
const mearly_21 = [attempt(() => mc_21.m()), attempt(() => Mc_21.s())];
const v21 = named;
check(21, [...mearly_21, attempt(() => mc_21.m()), attempt(() => Mc_21.s())]);
// arrow-dot-call
class Mc_22 { m(): any { return v22.call(null, 3, 4); } static s(): any { return v22.call(null, 3, 4); } }
const mc_22 = new Mc_22();
const mearly_22 = [attempt(() => mc_22.m()), attempt(() => Mc_22.s())];
const v22 = (a: any, b: any) => a + b;
check(22, [...mearly_22, attempt(() => mc_22.m()), attempt(() => Mc_22.s())]);
// arrow-dot-apply
class Mc_23 { m(): any { return v23.apply(null, pair as any); } static s(): any { return v23.apply(null, pair as any); } }
const mc_23 = new Mc_23();
const mearly_23 = [attempt(() => mc_23.m()), attempt(() => Mc_23.s())];
const v23 = (a: any, b: any) => a + b;
check(23, [...mearly_23, attempt(() => mc_23.m()), attempt(() => Mc_23.s())]);
// reflect-apply
class Mc_24 { m(): any { return Reflect.apply(v24, null, pair); } static s(): any { return Reflect.apply(v24, null, pair); } }
const mc_24 = new Mc_24();
const mearly_24 = [attempt(() => mc_24.m()), attempt(() => Mc_24.s())];
const v24 = named;
check(24, [...mearly_24, attempt(() => mc_24.m()), attempt(() => Mc_24.s())]);
// fn-length
class Mc_25 { m(): any { return v25.length; } static s(): any { return v25.length; } }
const mc_25 = new Mc_25();
const mearly_25 = [attempt(() => mc_25.m()), attempt(() => Mc_25.s())];
const v25 = named;
check(25, [...mearly_25, attempt(() => mc_25.m()), attempt(() => Mc_25.s())]);
// fn-name
class Mc_26 { m(): any { return v26.name; } static s(): any { return v26.name; } }
const mc_26 = new Mc_26();
const mearly_26 = [attempt(() => mc_26.m()), attempt(() => Mc_26.s())];
const v26 = named;
check(26, [...mearly_26, attempt(() => mc_26.m()), attempt(() => Mc_26.s())]);
// as-callback
class Mc_27 { m(): any { return [1, 2].map(v27 as any).join(); } static s(): any { return [1, 2].map(v27 as any).join(); } }
const mc_27 = new Mc_27();
const mearly_27 = [attempt(() => mc_27.m()), attempt(() => Mc_27.s())];
const v27 = named2;
check(27, [...mearly_27, attempt(() => mc_27.m()), attempt(() => Mc_27.s())]);
// sort-callback
class Mc_28 { m(): any { return [1, 2].sort(v28).join(); } static s(): any { return [1, 2].sort(v28).join(); } }
const mc_28 = new Mc_28();
const mearly_28 = [attempt(() => mc_28.m()), attempt(() => Mc_28.s())];
const v28 = (a: any, b: any) => b - a;
check(28, [...mearly_28, attempt(() => mc_28.m()), attempt(() => Mc_28.s())]);
// tag
class Mc_29 { m(): any { return v29`a${1}b`; } static s(): any { return v29`a${1}b`; } }
const mc_29 = new Mc_29();
const mearly_29 = [attempt(() => mc_29.m()), attempt(() => Mc_29.s())];
const v29 = tagger;
check(29, [...mearly_29, attempt(() => mc_29.m()), attempt(() => Mc_29.s())]);
// alias-of-alias
class Mc_30 { m(): any { return v30(3, 4); } static s(): any { return v30(3, 4); } }
const mc_30 = new Mc_30();
const mearly_30 = [attempt(() => mc_30.m()), attempt(() => Mc_30.s())];
const v30 = aliasNamed;
check(30, [...mearly_30, attempt(() => mc_30.m()), attempt(() => Mc_30.s())]);
// new-class
class Mc_31 { m(): any { return new (v31 as any)(2).x; } static s(): any { return new (v31 as any)(2).x; } }
const mc_31 = new Mc_31();
const mearly_31 = [attempt(() => mc_31.m()), attempt(() => Mc_31.s())];
const v31 = Point;
check(31, [...mearly_31, attempt(() => mc_31.m()), attempt(() => Mc_31.s())]);
// new-class-bare
class Mc_32 { m(): any { return new v32(2).x; } static s(): any { return new v32(2).x; } }
const mc_32 = new Mc_32();
const mearly_32 = [attempt(() => mc_32.m()), attempt(() => Mc_32.s())];
const v32 = Point;
check(32, [...mearly_32, attempt(() => mc_32.m()), attempt(() => Mc_32.s())]);
// new-class-spread
class Mc_33 { m(): any { return new v33(...(one as [number])).x; } static s(): any { return new v33(...(one as [number])).x; } }
const mc_33 = new Mc_33();
const mearly_33 = [attempt(() => mc_33.m()), attempt(() => Mc_33.s())];
const v33 = Point;
check(33, [...mearly_33, attempt(() => mc_33.m()), attempt(() => Mc_33.s())]);
// new-classexpr
class Mc_34 { m(): any { return new v34().x; } static s(): any { return new v34().x; } }
const mc_34 = new Mc_34();
const mearly_34 = [attempt(() => mc_34.m()), attempt(() => Mc_34.s())];
const v34 = class { x = 5; };
check(34, [...mearly_34, attempt(() => mc_34.m()), attempt(() => Mc_34.s())]);
// new-fn
class Mc_35 { m(): any { return new (v35 as any)(2).x; } static s(): any { return new (v35 as any)(2).x; } }
const mc_35 = new Mc_35();
const mearly_35 = [attempt(() => mc_35.m()), attempt(() => Mc_35.s())];
const v35 = OldPoint;
check(35, [...mearly_35, attempt(() => mc_35.m()), attempt(() => Mc_35.s())]);
// new-noargs
class Mc_36 { m(): any { return (new (v36 as any), 1); } static s(): any { return (new (v36 as any), 1); } }
const mc_36 = new Mc_36();
const mearly_36 = [attempt(() => mc_36.m()), attempt(() => Mc_36.s())];
const v36 = Point;
check(36, [...mearly_36, attempt(() => mc_36.m()), attempt(() => Mc_36.s())]);
// static-method
class Mc_37 { m(): any { return v37.make(3).x; } static s(): any { return v37.make(3).x; } }
const mc_37 = new Mc_37();
const mearly_37 = [attempt(() => mc_37.m()), attempt(() => Mc_37.s())];
const v37 = Point;
check(37, [...mearly_37, attempt(() => mc_37.m()), attempt(() => Mc_37.s())]);
// static-field
class Mc_38 { m(): any { return v38.count; } static s(): any { return v38.count; } }
const mc_38 = new Mc_38();
const mearly_38 = [attempt(() => mc_38.m()), attempt(() => Mc_38.s())];
const v38 = Point;
check(38, [...mearly_38, attempt(() => mc_38.m()), attempt(() => Mc_38.s())]);
// static-pure
class Mc_39 { m(): any { return v39.seven(); } static s(): any { return v39.seven(); } }
const mc_39 = new Mc_39();
const mearly_39 = [attempt(() => mc_39.m()), attempt(() => Mc_39.s())];
const v39 = Point;
check(39, [...mearly_39, attempt(() => mc_39.m()), attempt(() => Mc_39.s())]);
// proto
class Mc_40 { m(): any { return typeof v40.prototype; } static s(): any { return typeof v40.prototype; } }
const mc_40 = new Mc_40();
const mearly_40 = [attempt(() => mc_40.m()), attempt(() => Mc_40.s())];
const v40 = Point;
check(40, [...mearly_40, attempt(() => mc_40.m()), attempt(() => Mc_40.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
