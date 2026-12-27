const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError","62":"!ReferenceError|n1|!ReferenceError","63":"!ReferenceError|s{\"x\":1}|!ReferenceError","64":"!ReferenceError|n3|!ReferenceError","65":"!ReferenceError|btrue|!ReferenceError","66":"!ReferenceError|bfalse|!ReferenceError","67":"!ReferenceError|bfalse|!ReferenceError","68":"!ReferenceError|n1|!ReferenceError","69":"!ReferenceError|bfalse|!ReferenceError","70":"!ReferenceError|btrue|!ReferenceError","71":"!ReferenceError|snumber|!ReferenceError","72":"!ReferenceError|sstring|!ReferenceError","73":"!ReferenceError|sfunction|!ReferenceError","74":"!ReferenceError|sfunction|!ReferenceError","75":"!ReferenceError|sobject|!ReferenceError","76":"!ReferenceError|sfunction|!ReferenceError","77":"!ReferenceError|btrue|!ReferenceError","78":"!ReferenceError|btrue|!ReferenceError","79":"!ReferenceError|sundefined|!ReferenceError","80":"!ReferenceError|n3|!ReferenceError"};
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
function sw_61(at: number): any {
  switch (at) {
    case 0:
      const v61 = { x: 1 };
      return ({ ...v61 }).x;
    default:
      return ({ ...v61 }).x;
  }
}
check(61, [attempt(() => sw_61(1)), attempt(() => sw_61(0)), attempt(() => sw_61(1))]);
// obj-keys
function sw_62(at: number): any {
  switch (at) {
    case 0:
      const v62 = { x: 1 };
      return Object.keys(v62).length;
    default:
      return Object.keys(v62).length;
  }
}
check(62, [attempt(() => sw_62(1)), attempt(() => sw_62(0)), attempt(() => sw_62(1))]);
// obj-json
function sw_63(at: number): any {
  switch (at) {
    case 0:
      const v63 = { x: 1 };
      return JSON.stringify(v63);
    default:
      return JSON.stringify(v63);
  }
}
check(63, [attempt(() => sw_63(1)), attempt(() => sw_63(0)), attempt(() => sw_63(1))]);
// obj-class-field
function sw_64(at: number): any {
  switch (at) {
    case 0:
      const v64 = { Inner: Point };
      return new v64.Inner(3).x;
    default:
      return new v64.Inner(3).x;
  }
}
check(64, [attempt(() => sw_64(1)), attempt(() => sw_64(0)), attempt(() => sw_64(1))]);
// obj-eq-self
function sw_65(at: number): any {
  switch (at) {
    case 0:
      const v65 = { x: 1 };
      return v65 === v65;
    default:
      return v65 === v65;
  }
}
check(65, [attempt(() => sw_65(1)), attempt(() => sw_65(0)), attempt(() => sw_65(1))]);
// obj-eq
function sw_66(at: number): any {
  switch (at) {
    case 0:
      const v66 = { x: 1 };
      return (v66 as any) === table;
    default:
      return (v66 as any) === table;
  }
}
check(66, [attempt(() => sw_66(1)), attempt(() => sw_66(0)), attempt(() => sw_66(1))]);
// obj-eq-null
function sw_67(at: number): any {
  switch (at) {
    case 0:
      const v67 = { x: 1 };
      return (v67 as any) === null;
    default:
      return (v67 as any) === null;
  }
}
check(67, [attempt(() => sw_67(1)), attempt(() => sw_67(0)), attempt(() => sw_67(1))]);
// obj-truthy
function sw_68(at: number): any {
  switch (at) {
    case 0:
      const v68 = { x: 1 };
      return (v68 ? 1 : 2);
    default:
      return (v68 ? 1 : 2);
  }
}
check(68, [attempt(() => sw_68(1)), attempt(() => sw_68(0)), attempt(() => sw_68(1))]);
// obj-not
function sw_69(at: number): any {
  switch (at) {
    case 0:
      const v69 = { x: 1 };
      return !v69;
    default:
      return !v69;
  }
}
check(69, [attempt(() => sw_69(1)), attempt(() => sw_69(0)), attempt(() => sw_69(1))]);
// obj-in
function sw_70(at: number): any {
  switch (at) {
    case 0:
      const v70 = { x: 1 };
      return "x" in v70;
    default:
      return "x" in v70;
  }
}
check(70, [attempt(() => sw_70(1)), attempt(() => sw_70(0)), attempt(() => sw_70(1))]);
// typeof-num
function sw_71(at: number): any {
  switch (at) {
    case 0:
      const v71 = 3;
      return typeof v71;
    default:
      return typeof v71;
  }
}
check(71, [attempt(() => sw_71(1)), attempt(() => sw_71(0)), attempt(() => sw_71(1))]);
// typeof-str
function sw_72(at: number): any {
  switch (at) {
    case 0:
      const v72 = "s";
      return typeof v72;
    default:
      return typeof v72;
  }
}
check(72, [attempt(() => sw_72(1)), attempt(() => sw_72(0)), attempt(() => sw_72(1))]);
// typeof-fn
function sw_73(at: number): any {
  switch (at) {
    case 0:
      const v73 = named;
      return typeof v73;
    default:
      return typeof v73;
  }
}
check(73, [attempt(() => sw_73(1)), attempt(() => sw_73(0)), attempt(() => sw_73(1))]);
// typeof-arrow
function sw_74(at: number): any {
  switch (at) {
    case 0:
      const v74 = () => 1;
      return typeof v74;
    default:
      return typeof v74;
  }
}
check(74, [attempt(() => sw_74(1)), attempt(() => sw_74(0)), attempt(() => sw_74(1))]);
// typeof-obj
function sw_75(at: number): any {
  switch (at) {
    case 0:
      const v75 = { x: 1 };
      return typeof v75;
    default:
      return typeof v75;
  }
}
check(75, [attempt(() => sw_75(1)), attempt(() => sw_75(0)), attempt(() => sw_75(1))]);
// typeof-class
function sw_76(at: number): any {
  switch (at) {
    case 0:
      const v76 = Point;
      return typeof v76;
    default:
      return typeof v76;
  }
}
check(76, [attempt(() => sw_76(1)), attempt(() => sw_76(0)), attempt(() => sw_76(1))]);
// typeof-eq
function sw_77(at: number): any {
  switch (at) {
    case 0:
      const v77 = named;
      return typeof v77 === "function";
    default:
      return typeof v77 === "function";
  }
}
check(77, [attempt(() => sw_77(1)), attempt(() => sw_77(0)), attempt(() => sw_77(1))]);
// typeof-eq-num
function sw_78(at: number): any {
  switch (at) {
    case 0:
      const v78 = 3;
      return typeof v78 === "number";
    default:
      return typeof v78 === "number";
  }
}
check(78, [attempt(() => sw_78(1)), attempt(() => sw_78(0)), attempt(() => sw_78(1))]);
// typeof-undef
function sw_79(at: number): any {
  switch (at) {
    case 0:
      const v79 = undefined;
      return typeof v79;
    default:
      return typeof v79;
  }
}
check(79, [attempt(() => sw_79(1)), attempt(() => sw_79(0)), attempt(() => sw_79(1))]);
// num-value
function sw_80(at: number): any {
  switch (at) {
    case 0:
      const v80 = 3;
      return v80;
    default:
      return v80;
  }
}
check(80, [attempt(() => sw_80(1)), attempt(() => sw_80(0)), attempt(() => sw_80(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
