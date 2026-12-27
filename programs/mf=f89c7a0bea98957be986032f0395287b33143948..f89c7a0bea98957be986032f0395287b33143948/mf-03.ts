const want: Record<number, string> = {"41":"!ReferenceError|btrue","42":"!ReferenceError|btrue","43":"!ReferenceError|n2","44":"!ReferenceError|n1","45":"!ReferenceError|n2","46":"!ReferenceError|n5","47":"!ReferenceError|n2","48":"!ReferenceError|n1","49":"!ReferenceError|n1","50":"!ReferenceError|n9","51":"!ReferenceError|n7","52":"!ReferenceError|n7","53":"!ReferenceError|n1","54":"!ReferenceError|n3","55":"!ReferenceError|n9","56":"!ReferenceError|n2","57":"!ReferenceError|uundefined","58":"!ReferenceError|n1","59":"!ReferenceError|btrue","60":"!ReferenceError|n1"};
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
// instanceof-right
const early_41 = attempt(use_41);
const v41 = Point;
function use_41(): any { return point instanceof v41; }
check(41, [early_41, attempt(use_41)]);
// instanceof-left
const early_42 = attempt(use_42);
const v42 = new Point(2);
function use_42(): any { return v42 instanceof Point; }
check(42, [early_42, attempt(use_42)]);
// extends
const early_43 = attempt(use_43);
const v43 = Point;
function use_43(): any { return new (class extends v43 {})(2).x; }
check(43, [early_43, attempt(use_43)]);
// reflect-construct
const early_44 = attempt(use_44);
const v44 = Point;
function use_44(): any { return Reflect.construct(v44, one).x; }
check(44, [early_44, attempt(use_44)]);
// inst-method
const early_45 = attempt(use_45);
const v45 = new Point(2);
function use_45(): any { return v45.get(); }
check(45, [early_45, attempt(use_45)]);
// inst-pure-method
const early_46 = attempt(use_46);
const v46 = new Point(2);
function use_46(): any { return v46.five(); }
check(46, [early_46, attempt(use_46)]);
// inst-field
const early_47 = attempt(use_47);
const v47 = new Point(2);
function use_47(): any { return v47.x; }
check(47, [early_47, attempt(use_47)]);
// inst-empty-method
const early_48 = attempt(use_48);
const v48 = new Point(2);
function use_48(): any { return (v48.nothing(), 1); }
check(48, [early_48, attempt(use_48)]);
// inst-getter
const early_49 = attempt(use_49);
const v49 = new Point(2);
function use_49(): any { return v49.half; }
check(49, [early_49, attempt(use_49)]);
// inst-field-set
const early_50 = attempt(use_50);
const v50 = new Point(2);
function use_50(): any { return (v50.x = 9); }
check(50, [early_50, attempt(use_50)]);
// obj-method
const early_51 = attempt(use_51);
const v51 = { add(a: any, b: any) { return a + b; } };
function use_51(): any { return v51.add(3, 4); }
check(51, [early_51, attempt(use_51)]);
// obj-arrow
const early_52 = attempt(use_52);
const v52 = { add: (a: any, b: any) => a + b };
function use_52(): any { return v52.add(3, 4); }
check(52, [early_52, attempt(use_52)]);
// obj-prop
const early_53 = attempt(use_53);
const v53 = { x: 1, y: 2 };
function use_53(): any { return v53.x; }
check(53, [early_53, attempt(use_53)]);
// obj-prop2
const early_54 = attempt(use_54);
const v54 = { x: 1, y: 2 };
function use_54(): any { return v54.x + v54.y; }
check(54, [early_54, attempt(use_54)]);
// obj-set
const early_55 = attempt(use_55);
const v55 = { x: 1 };
function use_55(): any { return (v55.x = 9); }
check(55, [early_55, attempt(use_55)]);
// obj-nested
const early_56 = attempt(use_56);
const v56 = { x: { y: 2 } };
function use_56(): any { return v56.x.y; }
check(56, [early_56, attempt(use_56)]);
// obj-miss
const early_57 = attempt(use_57);
const v57 = { x: 1 } as any;
function use_57(): any { return v57.zz; }
check(57, [early_57, attempt(use_57)]);
// obj-update
const early_58 = attempt(use_58);
const v58 = { x: 1 };
function use_58(): any { return v58.x++; }
check(58, [early_58, attempt(use_58)]);
// obj-delete
const early_59 = attempt(use_59);
const v59 = { x: 1 } as any;
function use_59(): any { return delete v59.x; }
check(59, [early_59, attempt(use_59)]);
// obj-destruct
const early_60 = attempt(use_60);
const v60 = { x: 1 };
function use_60(): any { return (() => { const { x } = v60; return x; })(); }
check(60, [early_60, attempt(use_60)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
