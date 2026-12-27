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
function cl_41(): string[] {
  const f = (): any => point instanceof v41;
  const early = attempt(f);
  const v41 = Point;
  return [early, attempt(f)];
}
check(41, cl_41());
// instanceof-left
function cl_42(): string[] {
  const f = (): any => v42 instanceof Point;
  const early = attempt(f);
  const v42 = new Point(2);
  return [early, attempt(f)];
}
check(42, cl_42());
// extends
function cl_43(): string[] {
  const f = (): any => new (class extends v43 {})(2).x;
  const early = attempt(f);
  const v43 = Point;
  return [early, attempt(f)];
}
check(43, cl_43());
// reflect-construct
function cl_44(): string[] {
  const f = (): any => Reflect.construct(v44, one).x;
  const early = attempt(f);
  const v44 = Point;
  return [early, attempt(f)];
}
check(44, cl_44());
// inst-method
function cl_45(): string[] {
  const f = (): any => v45.get();
  const early = attempt(f);
  const v45 = new Point(2);
  return [early, attempt(f)];
}
check(45, cl_45());
// inst-pure-method
function cl_46(): string[] {
  const f = (): any => v46.five();
  const early = attempt(f);
  const v46 = new Point(2);
  return [early, attempt(f)];
}
check(46, cl_46());
// inst-field
function cl_47(): string[] {
  const f = (): any => v47.x;
  const early = attempt(f);
  const v47 = new Point(2);
  return [early, attempt(f)];
}
check(47, cl_47());
// inst-empty-method
function cl_48(): string[] {
  const f = (): any => (v48.nothing(), 1);
  const early = attempt(f);
  const v48 = new Point(2);
  return [early, attempt(f)];
}
check(48, cl_48());
// inst-getter
function cl_49(): string[] {
  const f = (): any => v49.half;
  const early = attempt(f);
  const v49 = new Point(2);
  return [early, attempt(f)];
}
check(49, cl_49());
// inst-field-set
function cl_50(): string[] {
  const f = (): any => (v50.x = 9);
  const early = attempt(f);
  const v50 = new Point(2);
  return [early, attempt(f)];
}
check(50, cl_50());
// obj-method
function cl_51(): string[] {
  const f = (): any => v51.add(3, 4);
  const early = attempt(f);
  const v51 = { add(a: any, b: any) { return a + b; } };
  return [early, attempt(f)];
}
check(51, cl_51());
// obj-arrow
function cl_52(): string[] {
  const f = (): any => v52.add(3, 4);
  const early = attempt(f);
  const v52 = { add: (a: any, b: any) => a + b };
  return [early, attempt(f)];
}
check(52, cl_52());
// obj-prop
function cl_53(): string[] {
  const f = (): any => v53.x;
  const early = attempt(f);
  const v53 = { x: 1, y: 2 };
  return [early, attempt(f)];
}
check(53, cl_53());
// obj-prop2
function cl_54(): string[] {
  const f = (): any => v54.x + v54.y;
  const early = attempt(f);
  const v54 = { x: 1, y: 2 };
  return [early, attempt(f)];
}
check(54, cl_54());
// obj-set
function cl_55(): string[] {
  const f = (): any => (v55.x = 9);
  const early = attempt(f);
  const v55 = { x: 1 };
  return [early, attempt(f)];
}
check(55, cl_55());
// obj-nested
function cl_56(): string[] {
  const f = (): any => v56.x.y;
  const early = attempt(f);
  const v56 = { x: { y: 2 } };
  return [early, attempt(f)];
}
check(56, cl_56());
// obj-miss
function cl_57(): string[] {
  const f = (): any => v57.zz;
  const early = attempt(f);
  const v57 = { x: 1 } as any;
  return [early, attempt(f)];
}
check(57, cl_57());
// obj-update
function cl_58(): string[] {
  const f = (): any => v58.x++;
  const early = attempt(f);
  const v58 = { x: 1 };
  return [early, attempt(f)];
}
check(58, cl_58());
// obj-delete
function cl_59(): string[] {
  const f = (): any => delete v59.x;
  const early = attempt(f);
  const v59 = { x: 1 } as any;
  return [early, attempt(f)];
}
check(59, cl_59());
// obj-destruct
function cl_60(): string[] {
  const f = (): any => (() => { const { x } = v60; return x; })();
  const early = attempt(f);
  const v60 = { x: 1 };
  return [early, attempt(f)];
}
check(60, cl_60());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
