const want: Record<number, string> = {"21":"!ReferenceError|n7","22":"!ReferenceError|n7","23":"!ReferenceError|n7","24":"!ReferenceError|n7","25":"!ReferenceError|n2","26":"!ReferenceError|snamed","27":"!ReferenceError|s2,3","28":"!ReferenceError|s2,1","29":"!ReferenceError|n3","30":"!ReferenceError|n7","31":"!ReferenceError|n2","32":"!ReferenceError|n2","33":"!ReferenceError|n1","34":"!ReferenceError|n5","35":"!ReferenceError|n2","36":"!ReferenceError|n1","37":"!ReferenceError|n3","38":"!ReferenceError|n4","39":"!ReferenceError|n7","40":"!ReferenceError|sobject"};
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
function cl_21(): string[] {
  const f = (): any => v21.bind(null, 3)(4);
  const early = attempt(f);
  const v21 = named;
  return [early, attempt(f)];
}
check(21, cl_21());
// arrow-dot-call
function cl_22(): string[] {
  const f = (): any => v22.call(null, 3, 4);
  const early = attempt(f);
  const v22 = (a: any, b: any) => a + b;
  return [early, attempt(f)];
}
check(22, cl_22());
// arrow-dot-apply
function cl_23(): string[] {
  const f = (): any => v23.apply(null, pair as any);
  const early = attempt(f);
  const v23 = (a: any, b: any) => a + b;
  return [early, attempt(f)];
}
check(23, cl_23());
// reflect-apply
function cl_24(): string[] {
  const f = (): any => Reflect.apply(v24, null, pair);
  const early = attempt(f);
  const v24 = named;
  return [early, attempt(f)];
}
check(24, cl_24());
// fn-length
function cl_25(): string[] {
  const f = (): any => v25.length;
  const early = attempt(f);
  const v25 = named;
  return [early, attempt(f)];
}
check(25, cl_25());
// fn-name
function cl_26(): string[] {
  const f = (): any => v26.name;
  const early = attempt(f);
  const v26 = named;
  return [early, attempt(f)];
}
check(26, cl_26());
// as-callback
function cl_27(): string[] {
  const f = (): any => [1, 2].map(v27 as any).join();
  const early = attempt(f);
  const v27 = named2;
  return [early, attempt(f)];
}
check(27, cl_27());
// sort-callback
function cl_28(): string[] {
  const f = (): any => [1, 2].sort(v28).join();
  const early = attempt(f);
  const v28 = (a: any, b: any) => b - a;
  return [early, attempt(f)];
}
check(28, cl_28());
// tag
function cl_29(): string[] {
  const f = (): any => v29`a${1}b`;
  const early = attempt(f);
  const v29 = tagger;
  return [early, attempt(f)];
}
check(29, cl_29());
// alias-of-alias
function cl_30(): string[] {
  const f = (): any => v30(3, 4);
  const early = attempt(f);
  const v30 = aliasNamed;
  return [early, attempt(f)];
}
check(30, cl_30());
// new-class
function cl_31(): string[] {
  const f = (): any => new (v31 as any)(2).x;
  const early = attempt(f);
  const v31 = Point;
  return [early, attempt(f)];
}
check(31, cl_31());
// new-class-bare
function cl_32(): string[] {
  const f = (): any => new v32(2).x;
  const early = attempt(f);
  const v32 = Point;
  return [early, attempt(f)];
}
check(32, cl_32());
// new-class-spread
function cl_33(): string[] {
  const f = (): any => new v33(...(one as [number])).x;
  const early = attempt(f);
  const v33 = Point;
  return [early, attempt(f)];
}
check(33, cl_33());
// new-classexpr
function cl_34(): string[] {
  const f = (): any => new v34().x;
  const early = attempt(f);
  const v34 = class { x = 5; };
  return [early, attempt(f)];
}
check(34, cl_34());
// new-fn
function cl_35(): string[] {
  const f = (): any => new (v35 as any)(2).x;
  const early = attempt(f);
  const v35 = OldPoint;
  return [early, attempt(f)];
}
check(35, cl_35());
// new-noargs
function cl_36(): string[] {
  const f = (): any => (new (v36 as any), 1);
  const early = attempt(f);
  const v36 = Point;
  return [early, attempt(f)];
}
check(36, cl_36());
// static-method
function cl_37(): string[] {
  const f = (): any => v37.make(3).x;
  const early = attempt(f);
  const v37 = Point;
  return [early, attempt(f)];
}
check(37, cl_37());
// static-field
function cl_38(): string[] {
  const f = (): any => v38.count;
  const early = attempt(f);
  const v38 = Point;
  return [early, attempt(f)];
}
check(38, cl_38());
// static-pure
function cl_39(): string[] {
  const f = (): any => v39.seven();
  const early = attempt(f);
  const v39 = Point;
  return [early, attempt(f)];
}
check(39, cl_39());
// proto
function cl_40(): string[] {
  const f = (): any => typeof v40.prototype;
  const early = attempt(f);
  const v40 = Point;
  return [early, attempt(f)];
}
check(40, cl_40());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
