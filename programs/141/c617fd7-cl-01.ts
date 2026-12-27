const want: Record<number, string> = {"1":"!ReferenceError|n7","2":"!ReferenceError|nNaN","3":"!ReferenceError|n7","4":"!ReferenceError|n7/1","5":"!ReferenceError|n7","6":"!ReferenceError|n7/1","7":"!ReferenceError|n10","8":"!ReferenceError|n7","9":"!ReferenceError|n7","10":"!ReferenceError|n7","11":"!ReferenceError|n7","12":"!ReferenceError|n7","13":"!ReferenceError|n7","14":"!ReferenceError|n2","15":"!ReferenceError|n2","16":"!ReferenceError|n2","17":"!ReferenceError|n13","18":"!ReferenceError|n2","19":"!ReferenceError|n7","20":"!ReferenceError|n7"};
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
function cl_1(): string[] {
  const f = (): any => v1(3, 4);
  const early = attempt(f);
  const v1 = named;
  return [early, attempt(f)];
}
check(1, cl_1());
// call-decl-1
function cl_2(): string[] {
  const f = (): any => v2(3);
  const early = attempt(f);
  const v2 = named;
  return [early, attempt(f)];
}
check(2, cl_2());
// call-decl-3
function cl_3(): string[] {
  const f = (): any => v3(3, 4, 5);
  const early = attempt(f);
  const v3 = named;
  return [early, attempt(f)];
}
check(3, cl_3());
// call-args-first
function cl_4(): string[] {
  const f = (): any => v4(mark(), 4);
  const early = attempt(f);
  const v4 = named;
  return [early, attempt(f)];
}
check(4, cl_4());
// call-arrow
function cl_5(): string[] {
  const f = (): any => v5(3, 4);
  const early = attempt(f);
  const v5 = (a: any, b: any) => a + b;
  return [early, attempt(f)];
}
check(5, cl_5());
// call-arrow-args
function cl_6(): string[] {
  const f = (): any => v6(mark(), 4);
  const early = attempt(f);
  const v6 = (a: any, b: any) => a + b;
  return [early, attempt(f)];
}
check(6, cl_6());
// call-block-arrow
function cl_7(): string[] {
  const f = (): any => v7(3, 4);
  const early = attempt(f);
  const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
  return [early, attempt(f)];
}
check(7, cl_7());
// call-fnexpr
function cl_8(): string[] {
  const f = (): any => v8(3, 4);
  const early = attempt(f);
  const v8 = function (a: any, b: any) { return a + b; };
  return [early, attempt(f)];
}
check(8, cl_8());
// call-const-arrow
function cl_9(): string[] {
  const f = (): any => v9();
  const early = attempt(f);
  const v9 = () => 7;
  return [early, attempt(f)];
}
check(9, cl_9());
// call-method-value
function cl_10(): string[] {
  const f = (): any => v10(3, 4);
  const early = attempt(f);
  const v10 = table.add;
  return [early, attempt(f)];
}
check(10, cl_10());
// call-opt
function cl_11(): string[] {
  const f = (): any => v11?.(3, 4);
  const early = attempt(f);
  const v11 = named;
  return [early, attempt(f)];
}
check(11, cl_11());
// spread-decl
function cl_12(): string[] {
  const f = (): any => v12(...pair);
  const early = attempt(f);
  const v12 = named;
  return [early, attempt(f)];
}
check(12, cl_12());
// spread-arrow
function cl_13(): string[] {
  const f = (): any => v13(...pair);
  const early = attempt(f);
  const v13 = (a: any, b: any) => a + b;
  return [early, attempt(f)];
}
check(13, cl_13());
// spread-rest
function cl_14(): string[] {
  const f = (): any => v14(...pair);
  const early = attempt(f);
  const v14 = restful;
  return [early, attempt(f)];
}
check(14, cl_14());
// spread-mixed
function cl_15(): string[] {
  const f = (): any => v15(1, ...one);
  const early = attempt(f);
  const v15 = named;
  return [early, attempt(f)];
}
check(15, cl_15());
// call-rest
function cl_16(): string[] {
  const f = (): any => v16(3, 4);
  const early = attempt(f);
  const v16 = restful;
  return [early, attempt(f)];
}
check(16, cl_16());
// call-default
function cl_17(): string[] {
  const f = (): any => v17(3);
  const early = attempt(f);
  const v17 = defaulted;
  return [early, attempt(f)];
}
check(17, cl_17());
// call-args-obj
function cl_18(): string[] {
  const f = (): any => v18(3, 4);
  const early = attempt(f);
  const v18 = counting;
  return [early, attempt(f)];
}
check(18, cl_18());
// dot-call
function cl_19(): string[] {
  const f = (): any => v19.call(null, 3, 4);
  const early = attempt(f);
  const v19 = named;
  return [early, attempt(f)];
}
check(19, cl_19());
// dot-apply
function cl_20(): string[] {
  const f = (): any => v20.apply(null, pair as any);
  const early = attempt(f);
  const v20 = named;
  return [early, attempt(f)];
}
check(20, cl_20());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
