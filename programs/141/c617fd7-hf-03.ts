const want: Record<number, string> = {"41":"!ReferenceError|btrue","42":"!ReferenceError|btrue","43":"!ReferenceError|n2","44":"!ReferenceError|n1","45":"!ReferenceError|n2","46":"!ReferenceError|n5","47":"!ReferenceError|n2","48":"!ReferenceError|n1","49":"!ReferenceError|n1","50":"!ReferenceError|n9","51":"!ReferenceError|n7","52":"!ReferenceError|n7","53":"!ReferenceError|n1","54":"!ReferenceError|n3","55":"!ReferenceError|n9","56":"!ReferenceError|n2","57":"!ReferenceError|uundefined","58":"!ReferenceError|n1","59":"!ReferenceError|btrue","60":"!ReferenceError|n1"};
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
function hf_41(): string[] {
  const early = attempt(use);
  const v41 = Point;
  function use(): any { return point instanceof v41; }
  return [early, attempt(use)];
}
check(41, hf_41());
// instanceof-left
function hf_42(): string[] {
  const early = attempt(use);
  const v42 = new Point(2);
  function use(): any { return v42 instanceof Point; }
  return [early, attempt(use)];
}
check(42, hf_42());
// extends
function hf_43(): string[] {
  const early = attempt(use);
  const v43 = Point;
  function use(): any { return new (class extends v43 {})(2).x; }
  return [early, attempt(use)];
}
check(43, hf_43());
// reflect-construct
function hf_44(): string[] {
  const early = attempt(use);
  const v44 = Point;
  function use(): any { return Reflect.construct(v44, one).x; }
  return [early, attempt(use)];
}
check(44, hf_44());
// inst-method
function hf_45(): string[] {
  const early = attempt(use);
  const v45 = new Point(2);
  function use(): any { return v45.get(); }
  return [early, attempt(use)];
}
check(45, hf_45());
// inst-pure-method
function hf_46(): string[] {
  const early = attempt(use);
  const v46 = new Point(2);
  function use(): any { return v46.five(); }
  return [early, attempt(use)];
}
check(46, hf_46());
// inst-field
function hf_47(): string[] {
  const early = attempt(use);
  const v47 = new Point(2);
  function use(): any { return v47.x; }
  return [early, attempt(use)];
}
check(47, hf_47());
// inst-empty-method
function hf_48(): string[] {
  const early = attempt(use);
  const v48 = new Point(2);
  function use(): any { return (v48.nothing(), 1); }
  return [early, attempt(use)];
}
check(48, hf_48());
// inst-getter
function hf_49(): string[] {
  const early = attempt(use);
  const v49 = new Point(2);
  function use(): any { return v49.half; }
  return [early, attempt(use)];
}
check(49, hf_49());
// inst-field-set
function hf_50(): string[] {
  const early = attempt(use);
  const v50 = new Point(2);
  function use(): any { return (v50.x = 9); }
  return [early, attempt(use)];
}
check(50, hf_50());
// obj-method
function hf_51(): string[] {
  const early = attempt(use);
  const v51 = { add(a: any, b: any) { return a + b; } };
  function use(): any { return v51.add(3, 4); }
  return [early, attempt(use)];
}
check(51, hf_51());
// obj-arrow
function hf_52(): string[] {
  const early = attempt(use);
  const v52 = { add: (a: any, b: any) => a + b };
  function use(): any { return v52.add(3, 4); }
  return [early, attempt(use)];
}
check(52, hf_52());
// obj-prop
function hf_53(): string[] {
  const early = attempt(use);
  const v53 = { x: 1, y: 2 };
  function use(): any { return v53.x; }
  return [early, attempt(use)];
}
check(53, hf_53());
// obj-prop2
function hf_54(): string[] {
  const early = attempt(use);
  const v54 = { x: 1, y: 2 };
  function use(): any { return v54.x + v54.y; }
  return [early, attempt(use)];
}
check(54, hf_54());
// obj-set
function hf_55(): string[] {
  const early = attempt(use);
  const v55 = { x: 1 };
  function use(): any { return (v55.x = 9); }
  return [early, attempt(use)];
}
check(55, hf_55());
// obj-nested
function hf_56(): string[] {
  const early = attempt(use);
  const v56 = { x: { y: 2 } };
  function use(): any { return v56.x.y; }
  return [early, attempt(use)];
}
check(56, hf_56());
// obj-miss
function hf_57(): string[] {
  const early = attempt(use);
  const v57 = { x: 1 } as any;
  function use(): any { return v57.zz; }
  return [early, attempt(use)];
}
check(57, hf_57());
// obj-update
function hf_58(): string[] {
  const early = attempt(use);
  const v58 = { x: 1 };
  function use(): any { return v58.x++; }
  return [early, attempt(use)];
}
check(58, hf_58());
// obj-delete
function hf_59(): string[] {
  const early = attempt(use);
  const v59 = { x: 1 } as any;
  function use(): any { return delete v59.x; }
  return [early, attempt(use)];
}
check(59, hf_59());
// obj-destruct
function hf_60(): string[] {
  const early = attempt(use);
  const v60 = { x: 1 };
  function use(): any { return (() => { const { x } = v60; return x; })(); }
  return [early, attempt(use)];
}
check(60, hf_60());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
