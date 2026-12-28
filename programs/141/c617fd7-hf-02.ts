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
function hf_21(): string[] {
  const early = attempt(use);
  const v21 = named;
  function use(): any { return v21.bind(null, 3)(4); }
  return [early, attempt(use)];
}
check(21, hf_21());
// arrow-dot-call
function hf_22(): string[] {
  const early = attempt(use);
  const v22 = (a: any, b: any) => a + b;
  function use(): any { return v22.call(null, 3, 4); }
  return [early, attempt(use)];
}
check(22, hf_22());
// arrow-dot-apply
function hf_23(): string[] {
  const early = attempt(use);
  const v23 = (a: any, b: any) => a + b;
  function use(): any { return v23.apply(null, pair as any); }
  return [early, attempt(use)];
}
check(23, hf_23());
// reflect-apply
function hf_24(): string[] {
  const early = attempt(use);
  const v24 = named;
  function use(): any { return Reflect.apply(v24, null, pair); }
  return [early, attempt(use)];
}
check(24, hf_24());
// fn-length
function hf_25(): string[] {
  const early = attempt(use);
  const v25 = named;
  function use(): any { return v25.length; }
  return [early, attempt(use)];
}
check(25, hf_25());
// fn-name
function hf_26(): string[] {
  const early = attempt(use);
  const v26 = named;
  function use(): any { return v26.name; }
  return [early, attempt(use)];
}
check(26, hf_26());
// as-callback
function hf_27(): string[] {
  const early = attempt(use);
  const v27 = named2;
  function use(): any { return [1, 2].map(v27 as any).join(); }
  return [early, attempt(use)];
}
check(27, hf_27());
// sort-callback
function hf_28(): string[] {
  const early = attempt(use);
  const v28 = (a: any, b: any) => b - a;
  function use(): any { return [1, 2].sort(v28).join(); }
  return [early, attempt(use)];
}
check(28, hf_28());
// tag
function hf_29(): string[] {
  const early = attempt(use);
  const v29 = tagger;
  function use(): any { return v29`a${1}b`; }
  return [early, attempt(use)];
}
check(29, hf_29());
// alias-of-alias
function hf_30(): string[] {
  const early = attempt(use);
  const v30 = aliasNamed;
  function use(): any { return v30(3, 4); }
  return [early, attempt(use)];
}
check(30, hf_30());
// new-class
function hf_31(): string[] {
  const early = attempt(use);
  const v31 = Point;
  function use(): any { return new (v31 as any)(2).x; }
  return [early, attempt(use)];
}
check(31, hf_31());
// new-class-bare
function hf_32(): string[] {
  const early = attempt(use);
  const v32 = Point;
  function use(): any { return new v32(2).x; }
  return [early, attempt(use)];
}
check(32, hf_32());
// new-class-spread
function hf_33(): string[] {
  const early = attempt(use);
  const v33 = Point;
  function use(): any { return new v33(...(one as [number])).x; }
  return [early, attempt(use)];
}
check(33, hf_33());
// new-classexpr
function hf_34(): string[] {
  const early = attempt(use);
  const v34 = class { x = 5; };
  function use(): any { return new v34().x; }
  return [early, attempt(use)];
}
check(34, hf_34());
// new-fn
function hf_35(): string[] {
  const early = attempt(use);
  const v35 = OldPoint;
  function use(): any { return new (v35 as any)(2).x; }
  return [early, attempt(use)];
}
check(35, hf_35());
// new-noargs
function hf_36(): string[] {
  const early = attempt(use);
  const v36 = Point;
  function use(): any { return (new (v36 as any), 1); }
  return [early, attempt(use)];
}
check(36, hf_36());
// static-method
function hf_37(): string[] {
  const early = attempt(use);
  const v37 = Point;
  function use(): any { return v37.make(3).x; }
  return [early, attempt(use)];
}
check(37, hf_37());
// static-field
function hf_38(): string[] {
  const early = attempt(use);
  const v38 = Point;
  function use(): any { return v38.count; }
  return [early, attempt(use)];
}
check(38, hf_38());
// static-pure
function hf_39(): string[] {
  const early = attempt(use);
  const v39 = Point;
  function use(): any { return v39.seven(); }
  return [early, attempt(use)];
}
check(39, hf_39());
// proto
function hf_40(): string[] {
  const early = attempt(use);
  const v40 = Point;
  function use(): any { return typeof v40.prototype; }
  return [early, attempt(use)];
}
check(40, hf_40());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
