const want: Record<number, string> = {"21":"!ReferenceError|n7","22":"!ReferenceError|n7","23":"!ReferenceError|n7","24":"!ReferenceError|n7","25":"!ReferenceError|n2","26":"!ReferenceError|snamed","27":"!ReferenceError|s2,3","28":"!ReferenceError|s2,1","29":"!ReferenceError|n3","30":"!ReferenceError|n7","31":"!ReferenceError|n2","32":"!ReferenceError|n2","33":"!ReferenceError|n1","34":"!ReferenceError|n5","35":"!ReferenceError|n2","36":"!ReferenceError|n1","37":"!ReferenceError|n3","38":"!ReferenceError|n4","39":"!ReferenceError|n7","40":"!ReferenceError|sobject"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
const early_21 = attempt(use_21);
const v21 = named;
function use_21(): any { return v21.bind(null, 3)(4); }
check(21, [early_21, attempt(use_21)]);
// arrow-dot-call
const early_22 = attempt(use_22);
const v22 = (a: any, b: any) => a + b;
function use_22(): any { return v22.call(null, 3, 4); }
check(22, [early_22, attempt(use_22)]);
// arrow-dot-apply
const early_23 = attempt(use_23);
const v23 = (a: any, b: any) => a + b;
function use_23(): any { return v23.apply(null, pair as any); }
check(23, [early_23, attempt(use_23)]);
// reflect-apply
const early_24 = attempt(use_24);
const v24 = named;
function use_24(): any { return Reflect.apply(v24, null, pair); }
check(24, [early_24, attempt(use_24)]);
// fn-length
const early_25 = attempt(use_25);
const v25 = named;
function use_25(): any { return v25.length; }
check(25, [early_25, attempt(use_25)]);
// fn-name
const early_26 = attempt(use_26);
const v26 = named;
function use_26(): any { return v26.name; }
check(26, [early_26, attempt(use_26)]);
// as-callback
const early_27 = attempt(use_27);
const v27 = named2;
function use_27(): any { return [1, 2].map(v27 as any).join(); }
check(27, [early_27, attempt(use_27)]);
// sort-callback
const early_28 = attempt(use_28);
const v28 = (a: any, b: any) => b - a;
function use_28(): any { return [1, 2].sort(v28).join(); }
check(28, [early_28, attempt(use_28)]);
// tag
const early_29 = attempt(use_29);
const v29 = tagger;
function use_29(): any { return v29`a${1}b`; }
check(29, [early_29, attempt(use_29)]);
// alias-of-alias
const early_30 = attempt(use_30);
const v30 = aliasNamed;
function use_30(): any { return v30(3, 4); }
check(30, [early_30, attempt(use_30)]);
// new-class
const early_31 = attempt(use_31);
const v31 = Point;
function use_31(): any { return new (v31 as any)(2).x; }
check(31, [early_31, attempt(use_31)]);
// new-class-bare
const early_32 = attempt(use_32);
const v32 = Point;
function use_32(): any { return new v32(2).x; }
check(32, [early_32, attempt(use_32)]);
// new-class-spread
const early_33 = attempt(use_33);
const v33 = Point;
function use_33(): any { return new v33(...(one as [number])).x; }
check(33, [early_33, attempt(use_33)]);
// new-classexpr
const early_34 = attempt(use_34);
const v34 = class { x = 5; };
function use_34(): any { return new v34().x; }
check(34, [early_34, attempt(use_34)]);
// new-fn
const early_35 = attempt(use_35);
const v35 = OldPoint;
function use_35(): any { return new (v35 as any)(2).x; }
check(35, [early_35, attempt(use_35)]);
// new-noargs
const early_36 = attempt(use_36);
const v36 = Point;
function use_36(): any { return (new (v36 as any), 1); }
check(36, [early_36, attempt(use_36)]);
// static-method
const early_37 = attempt(use_37);
const v37 = Point;
function use_37(): any { return v37.make(3).x; }
check(37, [early_37, attempt(use_37)]);
// static-field
const early_38 = attempt(use_38);
const v38 = Point;
function use_38(): any { return v38.count; }
check(38, [early_38, attempt(use_38)]);
// static-pure
const early_39 = attempt(use_39);
const v39 = Point;
function use_39(): any { return v39.seven(); }
check(39, [early_39, attempt(use_39)]);
// proto
const early_40 = attempt(use_40);
const v40 = Point;
function use_40(): any { return typeof v40.prototype; }
check(40, [early_40, attempt(use_40)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
