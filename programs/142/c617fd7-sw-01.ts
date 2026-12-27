const want: Record<number, string> = {"1":"!ReferenceError|n7|!ReferenceError","2":"!ReferenceError|nNaN|!ReferenceError","3":"!ReferenceError|n7|!ReferenceError","4":"!ReferenceError|n7/1|!ReferenceError","5":"!ReferenceError|n7|!ReferenceError","6":"!ReferenceError|n7/1|!ReferenceError","7":"!ReferenceError|n10|!ReferenceError","8":"!ReferenceError|n7|!ReferenceError","9":"!ReferenceError|n7|!ReferenceError","10":"!ReferenceError|n7|!ReferenceError","11":"!ReferenceError|n7|!ReferenceError","12":"!ReferenceError|n7|!ReferenceError","13":"!ReferenceError|n7|!ReferenceError","14":"!ReferenceError|n2|!ReferenceError","15":"!ReferenceError|n2|!ReferenceError","16":"!ReferenceError|n2|!ReferenceError","17":"!ReferenceError|n13|!ReferenceError","18":"!ReferenceError|n2|!ReferenceError","19":"!ReferenceError|n7|!ReferenceError","20":"!ReferenceError|n7|!ReferenceError"};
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
// call-decl
function sw_1(at: number): any {
  switch (at) {
    case 0:
      const v1 = named;
      return v1(3, 4);
    default:
      return v1(3, 4);
  }
}
check(1, [attempt(() => sw_1(1)), attempt(() => sw_1(0)), attempt(() => sw_1(1))]);
// call-decl-1
function sw_2(at: number): any {
  switch (at) {
    case 0:
      const v2 = named;
      return v2(3);
    default:
      return v2(3);
  }
}
check(2, [attempt(() => sw_2(1)), attempt(() => sw_2(0)), attempt(() => sw_2(1))]);
// call-decl-3
function sw_3(at: number): any {
  switch (at) {
    case 0:
      const v3 = named;
      return v3(3, 4, 5);
    default:
      return v3(3, 4, 5);
  }
}
check(3, [attempt(() => sw_3(1)), attempt(() => sw_3(0)), attempt(() => sw_3(1))]);
// call-args-first
function sw_4(at: number): any {
  switch (at) {
    case 0:
      const v4 = named;
      return v4(mark(), 4);
    default:
      return v4(mark(), 4);
  }
}
check(4, [attempt(() => sw_4(1)), attempt(() => sw_4(0)), attempt(() => sw_4(1))]);
// call-arrow
function sw_5(at: number): any {
  switch (at) {
    case 0:
      const v5 = (a: any, b: any) => a + b;
      return v5(3, 4);
    default:
      return v5(3, 4);
  }
}
check(5, [attempt(() => sw_5(1)), attempt(() => sw_5(0)), attempt(() => sw_5(1))]);
// call-arrow-args
function sw_6(at: number): any {
  switch (at) {
    case 0:
      const v6 = (a: any, b: any) => a + b;
      return v6(mark(), 4);
    default:
      return v6(mark(), 4);
  }
}
check(6, [attempt(() => sw_6(1)), attempt(() => sw_6(0)), attempt(() => sw_6(1))]);
// call-block-arrow
function sw_7(at: number): any {
  switch (at) {
    case 0:
      const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
      return v7(3, 4);
    default:
      return v7(3, 4);
  }
}
check(7, [attempt(() => sw_7(1)), attempt(() => sw_7(0)), attempt(() => sw_7(1))]);
// call-fnexpr
function sw_8(at: number): any {
  switch (at) {
    case 0:
      const v8 = function (a: any, b: any) { return a + b; };
      return v8(3, 4);
    default:
      return v8(3, 4);
  }
}
check(8, [attempt(() => sw_8(1)), attempt(() => sw_8(0)), attempt(() => sw_8(1))]);
// call-const-arrow
function sw_9(at: number): any {
  switch (at) {
    case 0:
      const v9 = () => 7;
      return v9();
    default:
      return v9();
  }
}
check(9, [attempt(() => sw_9(1)), attempt(() => sw_9(0)), attempt(() => sw_9(1))]);
// call-method-value
function sw_10(at: number): any {
  switch (at) {
    case 0:
      const v10 = table.add;
      return v10(3, 4);
    default:
      return v10(3, 4);
  }
}
check(10, [attempt(() => sw_10(1)), attempt(() => sw_10(0)), attempt(() => sw_10(1))]);
// call-opt
function sw_11(at: number): any {
  switch (at) {
    case 0:
      const v11 = named;
      return v11?.(3, 4);
    default:
      return v11?.(3, 4);
  }
}
check(11, [attempt(() => sw_11(1)), attempt(() => sw_11(0)), attempt(() => sw_11(1))]);
// spread-decl
function sw_12(at: number): any {
  switch (at) {
    case 0:
      const v12 = named;
      return v12(...pair);
    default:
      return v12(...pair);
  }
}
check(12, [attempt(() => sw_12(1)), attempt(() => sw_12(0)), attempt(() => sw_12(1))]);
// spread-arrow
function sw_13(at: number): any {
  switch (at) {
    case 0:
      const v13 = (a: any, b: any) => a + b;
      return v13(...pair);
    default:
      return v13(...pair);
  }
}
check(13, [attempt(() => sw_13(1)), attempt(() => sw_13(0)), attempt(() => sw_13(1))]);
// spread-rest
function sw_14(at: number): any {
  switch (at) {
    case 0:
      const v14 = restful;
      return v14(...pair);
    default:
      return v14(...pair);
  }
}
check(14, [attempt(() => sw_14(1)), attempt(() => sw_14(0)), attempt(() => sw_14(1))]);
// spread-mixed
function sw_15(at: number): any {
  switch (at) {
    case 0:
      const v15 = named;
      return v15(1, ...one);
    default:
      return v15(1, ...one);
  }
}
check(15, [attempt(() => sw_15(1)), attempt(() => sw_15(0)), attempt(() => sw_15(1))]);
// call-rest
function sw_16(at: number): any {
  switch (at) {
    case 0:
      const v16 = restful;
      return v16(3, 4);
    default:
      return v16(3, 4);
  }
}
check(16, [attempt(() => sw_16(1)), attempt(() => sw_16(0)), attempt(() => sw_16(1))]);
// call-default
function sw_17(at: number): any {
  switch (at) {
    case 0:
      const v17 = defaulted;
      return v17(3);
    default:
      return v17(3);
  }
}
check(17, [attempt(() => sw_17(1)), attempt(() => sw_17(0)), attempt(() => sw_17(1))]);
// call-args-obj
function sw_18(at: number): any {
  switch (at) {
    case 0:
      const v18 = counting;
      return v18(3, 4);
    default:
      return v18(3, 4);
  }
}
check(18, [attempt(() => sw_18(1)), attempt(() => sw_18(0)), attempt(() => sw_18(1))]);
// dot-call
function sw_19(at: number): any {
  switch (at) {
    case 0:
      const v19 = named;
      return v19.call(null, 3, 4);
    default:
      return v19.call(null, 3, 4);
  }
}
check(19, [attempt(() => sw_19(1)), attempt(() => sw_19(0)), attempt(() => sw_19(1))]);
// dot-apply
function sw_20(at: number): any {
  switch (at) {
    case 0:
      const v20 = named;
      return v20.apply(null, pair as any);
    default:
      return v20.apply(null, pair as any);
  }
}
check(20, [attempt(() => sw_20(1)), attempt(() => sw_20(0)), attempt(() => sw_20(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
