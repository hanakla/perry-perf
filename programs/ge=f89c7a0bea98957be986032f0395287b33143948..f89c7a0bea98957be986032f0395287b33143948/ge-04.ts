import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError","62":"!ReferenceError|n1|!ReferenceError","63":"!ReferenceError|s{\"x\":1}|!ReferenceError","64":"!ReferenceError|n3|!ReferenceError","65":"!ReferenceError|btrue|!ReferenceError","66":"!ReferenceError|bfalse|!ReferenceError","67":"!ReferenceError|bfalse|!ReferenceError","68":"!ReferenceError|n1|!ReferenceError","69":"!ReferenceError|bfalse|!ReferenceError","70":"!ReferenceError|btrue|!ReferenceError","71":"!ReferenceError|snumber|!ReferenceError","72":"!ReferenceError|sstring|!ReferenceError","73":"!ReferenceError|sfunction|!ReferenceError","74":"!ReferenceError|sfunction|!ReferenceError","75":"!ReferenceError|sobject|!ReferenceError","76":"!ReferenceError|sfunction|!ReferenceError","77":"!ReferenceError|btrue|!ReferenceError","78":"!ReferenceError|btrue|!ReferenceError","79":"!ReferenceError|sundefined|!ReferenceError","80":"!ReferenceError|n3|!ReferenceError"};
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
// obj-spread
function* ge_61(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v61 = { x: 1 };
      yield ({ ...v61 }).x;
      return;
    default:
      yield ({ ...v61 }).x;
  }
}
function gr_61(at: number): any { const g = ge_61(at); g.next(); return g.next().value; }
check(61, [attempt(() => gr_61(1)), attempt(() => gr_61(0)), attempt(() => gr_61(1))]);
// obj-keys
function* ge_62(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v62 = { x: 1 };
      yield Object.keys(v62).length;
      return;
    default:
      yield Object.keys(v62).length;
  }
}
function gr_62(at: number): any { const g = ge_62(at); g.next(); return g.next().value; }
check(62, [attempt(() => gr_62(1)), attempt(() => gr_62(0)), attempt(() => gr_62(1))]);
// obj-json
function* ge_63(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v63 = { x: 1 };
      yield JSON.stringify(v63);
      return;
    default:
      yield JSON.stringify(v63);
  }
}
function gr_63(at: number): any { const g = ge_63(at); g.next(); return g.next().value; }
check(63, [attempt(() => gr_63(1)), attempt(() => gr_63(0)), attempt(() => gr_63(1))]);
// obj-class-field
function* ge_64(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v64 = { Inner: Point };
      yield new v64.Inner(3).x;
      return;
    default:
      yield new v64.Inner(3).x;
  }
}
function gr_64(at: number): any { const g = ge_64(at); g.next(); return g.next().value; }
check(64, [attempt(() => gr_64(1)), attempt(() => gr_64(0)), attempt(() => gr_64(1))]);
// obj-eq-self
function* ge_65(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v65 = { x: 1 };
      yield v65 === v65;
      return;
    default:
      yield v65 === v65;
  }
}
function gr_65(at: number): any { const g = ge_65(at); g.next(); return g.next().value; }
check(65, [attempt(() => gr_65(1)), attempt(() => gr_65(0)), attempt(() => gr_65(1))]);
// obj-eq
function* ge_66(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v66 = { x: 1 };
      yield (v66 as any) === table;
      return;
    default:
      yield (v66 as any) === table;
  }
}
function gr_66(at: number): any { const g = ge_66(at); g.next(); return g.next().value; }
check(66, [attempt(() => gr_66(1)), attempt(() => gr_66(0)), attempt(() => gr_66(1))]);
// obj-eq-null
function* ge_67(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v67 = { x: 1 };
      yield (v67 as any) === null;
      return;
    default:
      yield (v67 as any) === null;
  }
}
function gr_67(at: number): any { const g = ge_67(at); g.next(); return g.next().value; }
check(67, [attempt(() => gr_67(1)), attempt(() => gr_67(0)), attempt(() => gr_67(1))]);
// obj-truthy
function* ge_68(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v68 = { x: 1 };
      yield (v68 ? 1 : 2);
      return;
    default:
      yield (v68 ? 1 : 2);
  }
}
function gr_68(at: number): any { const g = ge_68(at); g.next(); return g.next().value; }
check(68, [attempt(() => gr_68(1)), attempt(() => gr_68(0)), attempt(() => gr_68(1))]);
// obj-not
function* ge_69(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v69 = { x: 1 };
      yield !v69;
      return;
    default:
      yield !v69;
  }
}
function gr_69(at: number): any { const g = ge_69(at); g.next(); return g.next().value; }
check(69, [attempt(() => gr_69(1)), attempt(() => gr_69(0)), attempt(() => gr_69(1))]);
// obj-in
function* ge_70(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v70 = { x: 1 };
      yield "x" in v70;
      return;
    default:
      yield "x" in v70;
  }
}
function gr_70(at: number): any { const g = ge_70(at); g.next(); return g.next().value; }
check(70, [attempt(() => gr_70(1)), attempt(() => gr_70(0)), attempt(() => gr_70(1))]);
// typeof-num
function* ge_71(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v71 = 3;
      yield typeof v71;
      return;
    default:
      yield typeof v71;
  }
}
function gr_71(at: number): any { const g = ge_71(at); g.next(); return g.next().value; }
check(71, [attempt(() => gr_71(1)), attempt(() => gr_71(0)), attempt(() => gr_71(1))]);
// typeof-str
function* ge_72(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v72 = "s";
      yield typeof v72;
      return;
    default:
      yield typeof v72;
  }
}
function gr_72(at: number): any { const g = ge_72(at); g.next(); return g.next().value; }
check(72, [attempt(() => gr_72(1)), attempt(() => gr_72(0)), attempt(() => gr_72(1))]);
// typeof-fn
function* ge_73(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v73 = named;
      yield typeof v73;
      return;
    default:
      yield typeof v73;
  }
}
function gr_73(at: number): any { const g = ge_73(at); g.next(); return g.next().value; }
check(73, [attempt(() => gr_73(1)), attempt(() => gr_73(0)), attempt(() => gr_73(1))]);
// typeof-arrow
function* ge_74(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v74 = () => 1;
      yield typeof v74;
      return;
    default:
      yield typeof v74;
  }
}
function gr_74(at: number): any { const g = ge_74(at); g.next(); return g.next().value; }
check(74, [attempt(() => gr_74(1)), attempt(() => gr_74(0)), attempt(() => gr_74(1))]);
// typeof-obj
function* ge_75(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v75 = { x: 1 };
      yield typeof v75;
      return;
    default:
      yield typeof v75;
  }
}
function gr_75(at: number): any { const g = ge_75(at); g.next(); return g.next().value; }
check(75, [attempt(() => gr_75(1)), attempt(() => gr_75(0)), attempt(() => gr_75(1))]);
// typeof-class
function* ge_76(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v76 = Point;
      yield typeof v76;
      return;
    default:
      yield typeof v76;
  }
}
function gr_76(at: number): any { const g = ge_76(at); g.next(); return g.next().value; }
check(76, [attempt(() => gr_76(1)), attempt(() => gr_76(0)), attempt(() => gr_76(1))]);
// typeof-eq
function* ge_77(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v77 = named;
      yield typeof v77 === "function";
      return;
    default:
      yield typeof v77 === "function";
  }
}
function gr_77(at: number): any { const g = ge_77(at); g.next(); return g.next().value; }
check(77, [attempt(() => gr_77(1)), attempt(() => gr_77(0)), attempt(() => gr_77(1))]);
// typeof-eq-num
function* ge_78(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v78 = 3;
      yield typeof v78 === "number";
      return;
    default:
      yield typeof v78 === "number";
  }
}
function gr_78(at: number): any { const g = ge_78(at); g.next(); return g.next().value; }
check(78, [attempt(() => gr_78(1)), attempt(() => gr_78(0)), attempt(() => gr_78(1))]);
// typeof-undef
function* ge_79(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v79 = undefined;
      yield typeof v79;
      return;
    default:
      yield typeof v79;
  }
}
function gr_79(at: number): any { const g = ge_79(at); g.next(); return g.next().value; }
check(79, [attempt(() => gr_79(1)), attempt(() => gr_79(0)), attempt(() => gr_79(1))]);
// num-value
function* ge_80(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v80 = 3;
      yield v80;
      return;
    default:
      yield v80;
  }
}
function gr_80(at: number): any { const g = ge_80(at); g.next(); return g.next().value; }
check(80, [attempt(() => gr_80(1)), attempt(() => gr_80(0)), attempt(() => gr_80(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
