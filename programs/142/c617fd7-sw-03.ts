const want: Record<number, string> = {"41":"!ReferenceError|btrue|!ReferenceError","42":"!ReferenceError|btrue|!ReferenceError","43":"!ReferenceError|n2|!ReferenceError","44":"!ReferenceError|n1|!ReferenceError","45":"!ReferenceError|n2|!ReferenceError","46":"!ReferenceError|n5|!ReferenceError","47":"!ReferenceError|n2|!ReferenceError","48":"!ReferenceError|n1|!ReferenceError","49":"!ReferenceError|n1|!ReferenceError","50":"!ReferenceError|n9|!ReferenceError","51":"!ReferenceError|n7|!ReferenceError","52":"!ReferenceError|n7|!ReferenceError","53":"!ReferenceError|n1|!ReferenceError","54":"!ReferenceError|n3|!ReferenceError","55":"!ReferenceError|n9|!ReferenceError","56":"!ReferenceError|n2|!ReferenceError","57":"!ReferenceError|uundefined|!ReferenceError","58":"!ReferenceError|n1|!ReferenceError","59":"!ReferenceError|btrue|!ReferenceError","60":"!ReferenceError|n1|!ReferenceError"};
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
function sw_41(at: number): any {
  switch (at) {
    case 0:
      const v41 = Point;
      return point instanceof v41;
    default:
      return point instanceof v41;
  }
}
check(41, [attempt(() => sw_41(1)), attempt(() => sw_41(0)), attempt(() => sw_41(1))]);
// instanceof-left
function sw_42(at: number): any {
  switch (at) {
    case 0:
      const v42 = new Point(2);
      return v42 instanceof Point;
    default:
      return v42 instanceof Point;
  }
}
check(42, [attempt(() => sw_42(1)), attempt(() => sw_42(0)), attempt(() => sw_42(1))]);
// extends
function sw_43(at: number): any {
  switch (at) {
    case 0:
      const v43 = Point;
      return new (class extends v43 {})(2).x;
    default:
      return new (class extends v43 {})(2).x;
  }
}
check(43, [attempt(() => sw_43(1)), attempt(() => sw_43(0)), attempt(() => sw_43(1))]);
// reflect-construct
function sw_44(at: number): any {
  switch (at) {
    case 0:
      const v44 = Point;
      return Reflect.construct(v44, one).x;
    default:
      return Reflect.construct(v44, one).x;
  }
}
check(44, [attempt(() => sw_44(1)), attempt(() => sw_44(0)), attempt(() => sw_44(1))]);
// inst-method
function sw_45(at: number): any {
  switch (at) {
    case 0:
      const v45 = new Point(2);
      return v45.get();
    default:
      return v45.get();
  }
}
check(45, [attempt(() => sw_45(1)), attempt(() => sw_45(0)), attempt(() => sw_45(1))]);
// inst-pure-method
function sw_46(at: number): any {
  switch (at) {
    case 0:
      const v46 = new Point(2);
      return v46.five();
    default:
      return v46.five();
  }
}
check(46, [attempt(() => sw_46(1)), attempt(() => sw_46(0)), attempt(() => sw_46(1))]);
// inst-field
function sw_47(at: number): any {
  switch (at) {
    case 0:
      const v47 = new Point(2);
      return v47.x;
    default:
      return v47.x;
  }
}
check(47, [attempt(() => sw_47(1)), attempt(() => sw_47(0)), attempt(() => sw_47(1))]);
// inst-empty-method
function sw_48(at: number): any {
  switch (at) {
    case 0:
      const v48 = new Point(2);
      return (v48.nothing(), 1);
    default:
      return (v48.nothing(), 1);
  }
}
check(48, [attempt(() => sw_48(1)), attempt(() => sw_48(0)), attempt(() => sw_48(1))]);
// inst-getter
function sw_49(at: number): any {
  switch (at) {
    case 0:
      const v49 = new Point(2);
      return v49.half;
    default:
      return v49.half;
  }
}
check(49, [attempt(() => sw_49(1)), attempt(() => sw_49(0)), attempt(() => sw_49(1))]);
// inst-field-set
function sw_50(at: number): any {
  switch (at) {
    case 0:
      const v50 = new Point(2);
      return (v50.x = 9);
    default:
      return (v50.x = 9);
  }
}
check(50, [attempt(() => sw_50(1)), attempt(() => sw_50(0)), attempt(() => sw_50(1))]);
// obj-method
function sw_51(at: number): any {
  switch (at) {
    case 0:
      const v51 = { add(a: any, b: any) { return a + b; } };
      return v51.add(3, 4);
    default:
      return v51.add(3, 4);
  }
}
check(51, [attempt(() => sw_51(1)), attempt(() => sw_51(0)), attempt(() => sw_51(1))]);
// obj-arrow
function sw_52(at: number): any {
  switch (at) {
    case 0:
      const v52 = { add: (a: any, b: any) => a + b };
      return v52.add(3, 4);
    default:
      return v52.add(3, 4);
  }
}
check(52, [attempt(() => sw_52(1)), attempt(() => sw_52(0)), attempt(() => sw_52(1))]);
// obj-prop
function sw_53(at: number): any {
  switch (at) {
    case 0:
      const v53 = { x: 1, y: 2 };
      return v53.x;
    default:
      return v53.x;
  }
}
check(53, [attempt(() => sw_53(1)), attempt(() => sw_53(0)), attempt(() => sw_53(1))]);
// obj-prop2
function sw_54(at: number): any {
  switch (at) {
    case 0:
      const v54 = { x: 1, y: 2 };
      return v54.x + v54.y;
    default:
      return v54.x + v54.y;
  }
}
check(54, [attempt(() => sw_54(1)), attempt(() => sw_54(0)), attempt(() => sw_54(1))]);
// obj-set
function sw_55(at: number): any {
  switch (at) {
    case 0:
      const v55 = { x: 1 };
      return (v55.x = 9);
    default:
      return (v55.x = 9);
  }
}
check(55, [attempt(() => sw_55(1)), attempt(() => sw_55(0)), attempt(() => sw_55(1))]);
// obj-nested
function sw_56(at: number): any {
  switch (at) {
    case 0:
      const v56 = { x: { y: 2 } };
      return v56.x.y;
    default:
      return v56.x.y;
  }
}
check(56, [attempt(() => sw_56(1)), attempt(() => sw_56(0)), attempt(() => sw_56(1))]);
// obj-miss
function sw_57(at: number): any {
  switch (at) {
    case 0:
      const v57 = { x: 1 } as any;
      return v57.zz;
    default:
      return v57.zz;
  }
}
check(57, [attempt(() => sw_57(1)), attempt(() => sw_57(0)), attempt(() => sw_57(1))]);
// obj-update
function sw_58(at: number): any {
  switch (at) {
    case 0:
      const v58 = { x: 1 };
      return v58.x++;
    default:
      return v58.x++;
  }
}
check(58, [attempt(() => sw_58(1)), attempt(() => sw_58(0)), attempt(() => sw_58(1))]);
// obj-delete
function sw_59(at: number): any {
  switch (at) {
    case 0:
      const v59 = { x: 1 } as any;
      return delete v59.x;
    default:
      return delete v59.x;
  }
}
check(59, [attempt(() => sw_59(1)), attempt(() => sw_59(0)), attempt(() => sw_59(1))]);
// obj-destruct
function sw_60(at: number): any {
  switch (at) {
    case 0:
      const v60 = { x: 1 };
      return (() => { const { x } = v60; return x; })();
    default:
      return (() => { const { x } = v60; return x; })();
  }
}
check(60, [attempt(() => sw_60(1)), attempt(() => sw_60(0)), attempt(() => sw_60(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
