const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError","22":"!ReferenceError|n7|!ReferenceError","23":"!ReferenceError|n7|!ReferenceError","24":"!ReferenceError|n7|!ReferenceError","25":"!ReferenceError|n2|!ReferenceError","26":"!ReferenceError|snamed|!ReferenceError","27":"!ReferenceError|s2,3|!ReferenceError","28":"!ReferenceError|s2,1|!ReferenceError","29":"!ReferenceError|n3|!ReferenceError","30":"!ReferenceError|n7|!ReferenceError","31":"!ReferenceError|n2|!ReferenceError","32":"!ReferenceError|n2|!ReferenceError","33":"!ReferenceError|n1|!ReferenceError","34":"!ReferenceError|n5|!ReferenceError","35":"!ReferenceError|n2|!ReferenceError","36":"!ReferenceError|n1|!ReferenceError","37":"!ReferenceError|n3|!ReferenceError","38":"!ReferenceError|n4|!ReferenceError","39":"!ReferenceError|n7|!ReferenceError","40":"!ReferenceError|sobject|!ReferenceError"};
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
function sw_21(at: number): any {
  switch (at) {
    case 0:
      const v21 = named;
      return v21.bind(null, 3)(4);
    default:
      return v21.bind(null, 3)(4);
  }
}
check(21, [attempt(() => sw_21(1)), attempt(() => sw_21(0)), attempt(() => sw_21(1))]);
// arrow-dot-call
function sw_22(at: number): any {
  switch (at) {
    case 0:
      const v22 = (a: any, b: any) => a + b;
      return v22.call(null, 3, 4);
    default:
      return v22.call(null, 3, 4);
  }
}
check(22, [attempt(() => sw_22(1)), attempt(() => sw_22(0)), attempt(() => sw_22(1))]);
// arrow-dot-apply
function sw_23(at: number): any {
  switch (at) {
    case 0:
      const v23 = (a: any, b: any) => a + b;
      return v23.apply(null, pair as any);
    default:
      return v23.apply(null, pair as any);
  }
}
check(23, [attempt(() => sw_23(1)), attempt(() => sw_23(0)), attempt(() => sw_23(1))]);
// reflect-apply
function sw_24(at: number): any {
  switch (at) {
    case 0:
      const v24 = named;
      return Reflect.apply(v24, null, pair);
    default:
      return Reflect.apply(v24, null, pair);
  }
}
check(24, [attempt(() => sw_24(1)), attempt(() => sw_24(0)), attempt(() => sw_24(1))]);
// fn-length
function sw_25(at: number): any {
  switch (at) {
    case 0:
      const v25 = named;
      return v25.length;
    default:
      return v25.length;
  }
}
check(25, [attempt(() => sw_25(1)), attempt(() => sw_25(0)), attempt(() => sw_25(1))]);
// fn-name
function sw_26(at: number): any {
  switch (at) {
    case 0:
      const v26 = named;
      return v26.name;
    default:
      return v26.name;
  }
}
check(26, [attempt(() => sw_26(1)), attempt(() => sw_26(0)), attempt(() => sw_26(1))]);
// as-callback
function sw_27(at: number): any {
  switch (at) {
    case 0:
      const v27 = named2;
      return [1, 2].map(v27 as any).join();
    default:
      return [1, 2].map(v27 as any).join();
  }
}
check(27, [attempt(() => sw_27(1)), attempt(() => sw_27(0)), attempt(() => sw_27(1))]);
// sort-callback
function sw_28(at: number): any {
  switch (at) {
    case 0:
      const v28 = (a: any, b: any) => b - a;
      return [1, 2].sort(v28).join();
    default:
      return [1, 2].sort(v28).join();
  }
}
check(28, [attempt(() => sw_28(1)), attempt(() => sw_28(0)), attempt(() => sw_28(1))]);
// tag
function sw_29(at: number): any {
  switch (at) {
    case 0:
      const v29 = tagger;
      return v29`a${1}b`;
    default:
      return v29`a${1}b`;
  }
}
check(29, [attempt(() => sw_29(1)), attempt(() => sw_29(0)), attempt(() => sw_29(1))]);
// alias-of-alias
function sw_30(at: number): any {
  switch (at) {
    case 0:
      const v30 = aliasNamed;
      return v30(3, 4);
    default:
      return v30(3, 4);
  }
}
check(30, [attempt(() => sw_30(1)), attempt(() => sw_30(0)), attempt(() => sw_30(1))]);
// new-class
function sw_31(at: number): any {
  switch (at) {
    case 0:
      const v31 = Point;
      return new (v31 as any)(2).x;
    default:
      return new (v31 as any)(2).x;
  }
}
check(31, [attempt(() => sw_31(1)), attempt(() => sw_31(0)), attempt(() => sw_31(1))]);
// new-class-bare
function sw_32(at: number): any {
  switch (at) {
    case 0:
      const v32 = Point;
      return new v32(2).x;
    default:
      return new v32(2).x;
  }
}
check(32, [attempt(() => sw_32(1)), attempt(() => sw_32(0)), attempt(() => sw_32(1))]);
// new-class-spread
function sw_33(at: number): any {
  switch (at) {
    case 0:
      const v33 = Point;
      return new v33(...(one as [number])).x;
    default:
      return new v33(...(one as [number])).x;
  }
}
check(33, [attempt(() => sw_33(1)), attempt(() => sw_33(0)), attempt(() => sw_33(1))]);
// new-classexpr
function sw_34(at: number): any {
  switch (at) {
    case 0:
      const v34 = class { x = 5; };
      return new v34().x;
    default:
      return new v34().x;
  }
}
check(34, [attempt(() => sw_34(1)), attempt(() => sw_34(0)), attempt(() => sw_34(1))]);
// new-fn
function sw_35(at: number): any {
  switch (at) {
    case 0:
      const v35 = OldPoint;
      return new (v35 as any)(2).x;
    default:
      return new (v35 as any)(2).x;
  }
}
check(35, [attempt(() => sw_35(1)), attempt(() => sw_35(0)), attempt(() => sw_35(1))]);
// new-noargs
function sw_36(at: number): any {
  switch (at) {
    case 0:
      const v36 = Point;
      return (new (v36 as any), 1);
    default:
      return (new (v36 as any), 1);
  }
}
check(36, [attempt(() => sw_36(1)), attempt(() => sw_36(0)), attempt(() => sw_36(1))]);
// static-method
function sw_37(at: number): any {
  switch (at) {
    case 0:
      const v37 = Point;
      return v37.make(3).x;
    default:
      return v37.make(3).x;
  }
}
check(37, [attempt(() => sw_37(1)), attempt(() => sw_37(0)), attempt(() => sw_37(1))]);
// static-field
function sw_38(at: number): any {
  switch (at) {
    case 0:
      const v38 = Point;
      return v38.count;
    default:
      return v38.count;
  }
}
check(38, [attempt(() => sw_38(1)), attempt(() => sw_38(0)), attempt(() => sw_38(1))]);
// static-pure
function sw_39(at: number): any {
  switch (at) {
    case 0:
      const v39 = Point;
      return v39.seven();
    default:
      return v39.seven();
  }
}
check(39, [attempt(() => sw_39(1)), attempt(() => sw_39(0)), attempt(() => sw_39(1))]);
// proto
function sw_40(at: number): any {
  switch (at) {
    case 0:
      const v40 = Point;
      return typeof v40.prototype;
    default:
      return typeof v40.prototype;
  }
}
check(40, [attempt(() => sw_40(1)), attempt(() => sw_40(0)), attempt(() => sw_40(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
