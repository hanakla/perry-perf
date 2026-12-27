const want: Record<number, string> = {"61":"!ReferenceError|n1","62":"!ReferenceError|n1","63":"!ReferenceError|s{\"x\":1}","64":"!ReferenceError|n3","65":"!ReferenceError|btrue","66":"!ReferenceError|bfalse","67":"!ReferenceError|bfalse","68":"!ReferenceError|n1","69":"!ReferenceError|bfalse","70":"!ReferenceError|btrue","71":"!ReferenceError|snumber","72":"!ReferenceError|sstring","73":"!ReferenceError|sfunction","74":"!ReferenceError|sfunction","75":"!ReferenceError|sobject","76":"!ReferenceError|sfunction","77":"!ReferenceError|btrue","78":"!ReferenceError|btrue","79":"!ReferenceError|sundefined","80":"!ReferenceError|n3"};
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
// obj-spread
const early_61 = attempt(use_61);
const v61 = { x: 1 };
function use_61(): any { return ({ ...v61 }).x; }
check(61, [early_61, attempt(use_61)]);
// obj-keys
const early_62 = attempt(use_62);
const v62 = { x: 1 };
function use_62(): any { return Object.keys(v62).length; }
check(62, [early_62, attempt(use_62)]);
// obj-json
const early_63 = attempt(use_63);
const v63 = { x: 1 };
function use_63(): any { return JSON.stringify(v63); }
check(63, [early_63, attempt(use_63)]);
// obj-class-field
const early_64 = attempt(use_64);
const v64 = { Inner: Point };
function use_64(): any { return new v64.Inner(3).x; }
check(64, [early_64, attempt(use_64)]);
// obj-eq-self
const early_65 = attempt(use_65);
const v65 = { x: 1 };
function use_65(): any { return v65 === v65; }
check(65, [early_65, attempt(use_65)]);
// obj-eq
const early_66 = attempt(use_66);
const v66 = { x: 1 };
function use_66(): any { return (v66 as any) === table; }
check(66, [early_66, attempt(use_66)]);
// obj-eq-null
const early_67 = attempt(use_67);
const v67 = { x: 1 };
function use_67(): any { return (v67 as any) === null; }
check(67, [early_67, attempt(use_67)]);
// obj-truthy
const early_68 = attempt(use_68);
const v68 = { x: 1 };
function use_68(): any { return (v68 ? 1 : 2); }
check(68, [early_68, attempt(use_68)]);
// obj-not
const early_69 = attempt(use_69);
const v69 = { x: 1 };
function use_69(): any { return !v69; }
check(69, [early_69, attempt(use_69)]);
// obj-in
const early_70 = attempt(use_70);
const v70 = { x: 1 };
function use_70(): any { return "x" in v70; }
check(70, [early_70, attempt(use_70)]);
// typeof-num
const early_71 = attempt(use_71);
const v71 = 3;
function use_71(): any { return typeof v71; }
check(71, [early_71, attempt(use_71)]);
// typeof-str
const early_72 = attempt(use_72);
const v72 = "s";
function use_72(): any { return typeof v72; }
check(72, [early_72, attempt(use_72)]);
// typeof-fn
const early_73 = attempt(use_73);
const v73 = named;
function use_73(): any { return typeof v73; }
check(73, [early_73, attempt(use_73)]);
// typeof-arrow
const early_74 = attempt(use_74);
const v74 = () => 1;
function use_74(): any { return typeof v74; }
check(74, [early_74, attempt(use_74)]);
// typeof-obj
const early_75 = attempt(use_75);
const v75 = { x: 1 };
function use_75(): any { return typeof v75; }
check(75, [early_75, attempt(use_75)]);
// typeof-class
const early_76 = attempt(use_76);
const v76 = Point;
function use_76(): any { return typeof v76; }
check(76, [early_76, attempt(use_76)]);
// typeof-eq
const early_77 = attempt(use_77);
const v77 = named;
function use_77(): any { return typeof v77 === "function"; }
check(77, [early_77, attempt(use_77)]);
// typeof-eq-num
const early_78 = attempt(use_78);
const v78 = 3;
function use_78(): any { return typeof v78 === "number"; }
check(78, [early_78, attempt(use_78)]);
// typeof-undef
const early_79 = attempt(use_79);
const v79 = undefined;
function use_79(): any { return typeof v79; }
check(79, [early_79, attempt(use_79)]);
// num-value
const early_80 = attempt(use_80);
const v80 = 3;
function use_80(): any { return v80; }
check(80, [early_80, attempt(use_80)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
