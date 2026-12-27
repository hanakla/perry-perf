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
function cl_61(): string[] {
  const f = (): any => ({ ...v61 }).x;
  const early = attempt(f);
  const v61 = { x: 1 };
  return [early, attempt(f)];
}
check(61, cl_61());
// obj-keys
function cl_62(): string[] {
  const f = (): any => Object.keys(v62).length;
  const early = attempt(f);
  const v62 = { x: 1 };
  return [early, attempt(f)];
}
check(62, cl_62());
// obj-json
function cl_63(): string[] {
  const f = (): any => JSON.stringify(v63);
  const early = attempt(f);
  const v63 = { x: 1 };
  return [early, attempt(f)];
}
check(63, cl_63());
// obj-class-field
function cl_64(): string[] {
  const f = (): any => new v64.Inner(3).x;
  const early = attempt(f);
  const v64 = { Inner: Point };
  return [early, attempt(f)];
}
check(64, cl_64());
// obj-eq-self
function cl_65(): string[] {
  const f = (): any => v65 === v65;
  const early = attempt(f);
  const v65 = { x: 1 };
  return [early, attempt(f)];
}
check(65, cl_65());
// obj-eq
function cl_66(): string[] {
  const f = (): any => (v66 as any) === table;
  const early = attempt(f);
  const v66 = { x: 1 };
  return [early, attempt(f)];
}
check(66, cl_66());
// obj-eq-null
function cl_67(): string[] {
  const f = (): any => (v67 as any) === null;
  const early = attempt(f);
  const v67 = { x: 1 };
  return [early, attempt(f)];
}
check(67, cl_67());
// obj-truthy
function cl_68(): string[] {
  const f = (): any => (v68 ? 1 : 2);
  const early = attempt(f);
  const v68 = { x: 1 };
  return [early, attempt(f)];
}
check(68, cl_68());
// obj-not
function cl_69(): string[] {
  const f = (): any => !v69;
  const early = attempt(f);
  const v69 = { x: 1 };
  return [early, attempt(f)];
}
check(69, cl_69());
// obj-in
function cl_70(): string[] {
  const f = (): any => "x" in v70;
  const early = attempt(f);
  const v70 = { x: 1 };
  return [early, attempt(f)];
}
check(70, cl_70());
// typeof-num
function cl_71(): string[] {
  const f = (): any => typeof v71;
  const early = attempt(f);
  const v71 = 3;
  return [early, attempt(f)];
}
check(71, cl_71());
// typeof-str
function cl_72(): string[] {
  const f = (): any => typeof v72;
  const early = attempt(f);
  const v72 = "s";
  return [early, attempt(f)];
}
check(72, cl_72());
// typeof-fn
function cl_73(): string[] {
  const f = (): any => typeof v73;
  const early = attempt(f);
  const v73 = named;
  return [early, attempt(f)];
}
check(73, cl_73());
// typeof-arrow
function cl_74(): string[] {
  const f = (): any => typeof v74;
  const early = attempt(f);
  const v74 = () => 1;
  return [early, attempt(f)];
}
check(74, cl_74());
// typeof-obj
function cl_75(): string[] {
  const f = (): any => typeof v75;
  const early = attempt(f);
  const v75 = { x: 1 };
  return [early, attempt(f)];
}
check(75, cl_75());
// typeof-class
function cl_76(): string[] {
  const f = (): any => typeof v76;
  const early = attempt(f);
  const v76 = Point;
  return [early, attempt(f)];
}
check(76, cl_76());
// typeof-eq
function cl_77(): string[] {
  const f = (): any => typeof v77 === "function";
  const early = attempt(f);
  const v77 = named;
  return [early, attempt(f)];
}
check(77, cl_77());
// typeof-eq-num
function cl_78(): string[] {
  const f = (): any => typeof v78 === "number";
  const early = attempt(f);
  const v78 = 3;
  return [early, attempt(f)];
}
check(78, cl_78());
// typeof-undef
function cl_79(): string[] {
  const f = (): any => typeof v79;
  const early = attempt(f);
  const v79 = undefined;
  return [early, attempt(f)];
}
check(79, cl_79());
// num-value
function cl_80(): string[] {
  const f = (): any => v80;
  const early = attempt(f);
  const v80 = 3;
  return [early, attempt(f)];
}
check(80, cl_80());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
