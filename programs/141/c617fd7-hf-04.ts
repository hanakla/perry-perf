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
function hf_61(): string[] {
  const early = attempt(use);
  const v61 = { x: 1 };
  function use(): any { return ({ ...v61 }).x; }
  return [early, attempt(use)];
}
check(61, hf_61());
// obj-keys
function hf_62(): string[] {
  const early = attempt(use);
  const v62 = { x: 1 };
  function use(): any { return Object.keys(v62).length; }
  return [early, attempt(use)];
}
check(62, hf_62());
// obj-json
function hf_63(): string[] {
  const early = attempt(use);
  const v63 = { x: 1 };
  function use(): any { return JSON.stringify(v63); }
  return [early, attempt(use)];
}
check(63, hf_63());
// obj-class-field
function hf_64(): string[] {
  const early = attempt(use);
  const v64 = { Inner: Point };
  function use(): any { return new v64.Inner(3).x; }
  return [early, attempt(use)];
}
check(64, hf_64());
// obj-eq-self
function hf_65(): string[] {
  const early = attempt(use);
  const v65 = { x: 1 };
  function use(): any { return v65 === v65; }
  return [early, attempt(use)];
}
check(65, hf_65());
// obj-eq
function hf_66(): string[] {
  const early = attempt(use);
  const v66 = { x: 1 };
  function use(): any { return (v66 as any) === table; }
  return [early, attempt(use)];
}
check(66, hf_66());
// obj-eq-null
function hf_67(): string[] {
  const early = attempt(use);
  const v67 = { x: 1 };
  function use(): any { return (v67 as any) === null; }
  return [early, attempt(use)];
}
check(67, hf_67());
// obj-truthy
function hf_68(): string[] {
  const early = attempt(use);
  const v68 = { x: 1 };
  function use(): any { return (v68 ? 1 : 2); }
  return [early, attempt(use)];
}
check(68, hf_68());
// obj-not
function hf_69(): string[] {
  const early = attempt(use);
  const v69 = { x: 1 };
  function use(): any { return !v69; }
  return [early, attempt(use)];
}
check(69, hf_69());
// obj-in
function hf_70(): string[] {
  const early = attempt(use);
  const v70 = { x: 1 };
  function use(): any { return "x" in v70; }
  return [early, attempt(use)];
}
check(70, hf_70());
// typeof-num
function hf_71(): string[] {
  const early = attempt(use);
  const v71 = 3;
  function use(): any { return typeof v71; }
  return [early, attempt(use)];
}
check(71, hf_71());
// typeof-str
function hf_72(): string[] {
  const early = attempt(use);
  const v72 = "s";
  function use(): any { return typeof v72; }
  return [early, attempt(use)];
}
check(72, hf_72());
// typeof-fn
function hf_73(): string[] {
  const early = attempt(use);
  const v73 = named;
  function use(): any { return typeof v73; }
  return [early, attempt(use)];
}
check(73, hf_73());
// typeof-arrow
function hf_74(): string[] {
  const early = attempt(use);
  const v74 = () => 1;
  function use(): any { return typeof v74; }
  return [early, attempt(use)];
}
check(74, hf_74());
// typeof-obj
function hf_75(): string[] {
  const early = attempt(use);
  const v75 = { x: 1 };
  function use(): any { return typeof v75; }
  return [early, attempt(use)];
}
check(75, hf_75());
// typeof-class
function hf_76(): string[] {
  const early = attempt(use);
  const v76 = Point;
  function use(): any { return typeof v76; }
  return [early, attempt(use)];
}
check(76, hf_76());
// typeof-eq
function hf_77(): string[] {
  const early = attempt(use);
  const v77 = named;
  function use(): any { return typeof v77 === "function"; }
  return [early, attempt(use)];
}
check(77, hf_77());
// typeof-eq-num
function hf_78(): string[] {
  const early = attempt(use);
  const v78 = 3;
  function use(): any { return typeof v78 === "number"; }
  return [early, attempt(use)];
}
check(78, hf_78());
// typeof-undef
function hf_79(): string[] {
  const early = attempt(use);
  const v79 = undefined;
  function use(): any { return typeof v79; }
  return [early, attempt(use)];
}
check(79, hf_79());
// num-value
function hf_80(): string[] {
  const early = attempt(use);
  const v80 = 3;
  function use(): any { return v80; }
  return [early, attempt(use)];
}
check(80, hf_80());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
