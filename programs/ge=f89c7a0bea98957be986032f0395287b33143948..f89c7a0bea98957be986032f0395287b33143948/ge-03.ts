import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"41":"!ReferenceError|btrue|!ReferenceError","42":"!ReferenceError|btrue|!ReferenceError","43":"!ReferenceError|n2|!ReferenceError","44":"!ReferenceError|n1|!ReferenceError","45":"!ReferenceError|n2|!ReferenceError","46":"!ReferenceError|n5|!ReferenceError","47":"!ReferenceError|n2|!ReferenceError","48":"!ReferenceError|n1|!ReferenceError","49":"!ReferenceError|n1|!ReferenceError","50":"!ReferenceError|n9|!ReferenceError","51":"!ReferenceError|n7|!ReferenceError","52":"!ReferenceError|n7|!ReferenceError","53":"!ReferenceError|n1|!ReferenceError","54":"!ReferenceError|n3|!ReferenceError","55":"!ReferenceError|n9|!ReferenceError","56":"!ReferenceError|n2|!ReferenceError","57":"!ReferenceError|uundefined|!ReferenceError","58":"!ReferenceError|n1|!ReferenceError","59":"!ReferenceError|btrue|!ReferenceError","60":"!ReferenceError|n1|!ReferenceError"};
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
function* ge_41(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v41 = Point;
      yield point instanceof v41;
      return;
    default:
      yield point instanceof v41;
  }
}
function gr_41(at: number): any { const g = ge_41(at); g.next(); return g.next().value; }
check(41, [attempt(() => gr_41(1)), attempt(() => gr_41(0)), attempt(() => gr_41(1))]);
// instanceof-left
function* ge_42(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v42 = new Point(2);
      yield v42 instanceof Point;
      return;
    default:
      yield v42 instanceof Point;
  }
}
function gr_42(at: number): any { const g = ge_42(at); g.next(); return g.next().value; }
check(42, [attempt(() => gr_42(1)), attempt(() => gr_42(0)), attempt(() => gr_42(1))]);
// extends
function* ge_43(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v43 = Point;
      yield new (class extends v43 {})(2).x;
      return;
    default:
      yield new (class extends v43 {})(2).x;
  }
}
function gr_43(at: number): any { const g = ge_43(at); g.next(); return g.next().value; }
check(43, [attempt(() => gr_43(1)), attempt(() => gr_43(0)), attempt(() => gr_43(1))]);
// reflect-construct
function* ge_44(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v44 = Point;
      yield Reflect.construct(v44, one).x;
      return;
    default:
      yield Reflect.construct(v44, one).x;
  }
}
function gr_44(at: number): any { const g = ge_44(at); g.next(); return g.next().value; }
check(44, [attempt(() => gr_44(1)), attempt(() => gr_44(0)), attempt(() => gr_44(1))]);
// inst-method
function* ge_45(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v45 = new Point(2);
      yield v45.get();
      return;
    default:
      yield v45.get();
  }
}
function gr_45(at: number): any { const g = ge_45(at); g.next(); return g.next().value; }
check(45, [attempt(() => gr_45(1)), attempt(() => gr_45(0)), attempt(() => gr_45(1))]);
// inst-pure-method
function* ge_46(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v46 = new Point(2);
      yield v46.five();
      return;
    default:
      yield v46.five();
  }
}
function gr_46(at: number): any { const g = ge_46(at); g.next(); return g.next().value; }
check(46, [attempt(() => gr_46(1)), attempt(() => gr_46(0)), attempt(() => gr_46(1))]);
// inst-field
function* ge_47(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v47 = new Point(2);
      yield v47.x;
      return;
    default:
      yield v47.x;
  }
}
function gr_47(at: number): any { const g = ge_47(at); g.next(); return g.next().value; }
check(47, [attempt(() => gr_47(1)), attempt(() => gr_47(0)), attempt(() => gr_47(1))]);
// inst-empty-method
function* ge_48(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v48 = new Point(2);
      yield (v48.nothing(), 1);
      return;
    default:
      yield (v48.nothing(), 1);
  }
}
function gr_48(at: number): any { const g = ge_48(at); g.next(); return g.next().value; }
check(48, [attempt(() => gr_48(1)), attempt(() => gr_48(0)), attempt(() => gr_48(1))]);
// inst-getter
function* ge_49(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v49 = new Point(2);
      yield v49.half;
      return;
    default:
      yield v49.half;
  }
}
function gr_49(at: number): any { const g = ge_49(at); g.next(); return g.next().value; }
check(49, [attempt(() => gr_49(1)), attempt(() => gr_49(0)), attempt(() => gr_49(1))]);
// inst-field-set
function* ge_50(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v50 = new Point(2);
      yield (v50.x = 9);
      return;
    default:
      yield (v50.x = 9);
  }
}
function gr_50(at: number): any { const g = ge_50(at); g.next(); return g.next().value; }
check(50, [attempt(() => gr_50(1)), attempt(() => gr_50(0)), attempt(() => gr_50(1))]);
// obj-method
function* ge_51(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v51 = { add(a: any, b: any) { return a + b; } };
      yield v51.add(3, 4);
      return;
    default:
      yield v51.add(3, 4);
  }
}
function gr_51(at: number): any { const g = ge_51(at); g.next(); return g.next().value; }
check(51, [attempt(() => gr_51(1)), attempt(() => gr_51(0)), attempt(() => gr_51(1))]);
// obj-arrow
function* ge_52(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v52 = { add: (a: any, b: any) => a + b };
      yield v52.add(3, 4);
      return;
    default:
      yield v52.add(3, 4);
  }
}
function gr_52(at: number): any { const g = ge_52(at); g.next(); return g.next().value; }
check(52, [attempt(() => gr_52(1)), attempt(() => gr_52(0)), attempt(() => gr_52(1))]);
// obj-prop
function* ge_53(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v53 = { x: 1, y: 2 };
      yield v53.x;
      return;
    default:
      yield v53.x;
  }
}
function gr_53(at: number): any { const g = ge_53(at); g.next(); return g.next().value; }
check(53, [attempt(() => gr_53(1)), attempt(() => gr_53(0)), attempt(() => gr_53(1))]);
// obj-prop2
function* ge_54(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v54 = { x: 1, y: 2 };
      yield v54.x + v54.y;
      return;
    default:
      yield v54.x + v54.y;
  }
}
function gr_54(at: number): any { const g = ge_54(at); g.next(); return g.next().value; }
check(54, [attempt(() => gr_54(1)), attempt(() => gr_54(0)), attempt(() => gr_54(1))]);
// obj-set
function* ge_55(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v55 = { x: 1 };
      yield (v55.x = 9);
      return;
    default:
      yield (v55.x = 9);
  }
}
function gr_55(at: number): any { const g = ge_55(at); g.next(); return g.next().value; }
check(55, [attempt(() => gr_55(1)), attempt(() => gr_55(0)), attempt(() => gr_55(1))]);
// obj-nested
function* ge_56(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v56 = { x: { y: 2 } };
      yield v56.x.y;
      return;
    default:
      yield v56.x.y;
  }
}
function gr_56(at: number): any { const g = ge_56(at); g.next(); return g.next().value; }
check(56, [attempt(() => gr_56(1)), attempt(() => gr_56(0)), attempt(() => gr_56(1))]);
// obj-miss
function* ge_57(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v57 = { x: 1 } as any;
      yield v57.zz;
      return;
    default:
      yield v57.zz;
  }
}
function gr_57(at: number): any { const g = ge_57(at); g.next(); return g.next().value; }
check(57, [attempt(() => gr_57(1)), attempt(() => gr_57(0)), attempt(() => gr_57(1))]);
// obj-update
function* ge_58(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v58 = { x: 1 };
      yield v58.x++;
      return;
    default:
      yield v58.x++;
  }
}
function gr_58(at: number): any { const g = ge_58(at); g.next(); return g.next().value; }
check(58, [attempt(() => gr_58(1)), attempt(() => gr_58(0)), attempt(() => gr_58(1))]);
// obj-delete
function* ge_59(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v59 = { x: 1 } as any;
      yield delete v59.x;
      return;
    default:
      yield delete v59.x;
  }
}
function gr_59(at: number): any { const g = ge_59(at); g.next(); return g.next().value; }
check(59, [attempt(() => gr_59(1)), attempt(() => gr_59(0)), attempt(() => gr_59(1))]);
// obj-destruct
function* ge_60(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v60 = { x: 1 };
      yield (() => { const { x } = v60; return x; })();
      return;
    default:
      yield (() => { const { x } = v60; return x; })();
  }
}
function gr_60(at: number): any { const g = ge_60(at); g.next(); return g.next().value; }
check(60, [attempt(() => gr_60(1)), attempt(() => gr_60(0)), attempt(() => gr_60(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
