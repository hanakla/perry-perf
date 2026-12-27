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
function hf_1(): string[] {
  const early = attempt(use);
  const v1 = named;
  function use(): any { return v1(3, 4); }
  return [early, attempt(use)];
}
check(1, hf_1());
// call-decl-1
function hf_2(): string[] {
  const early = attempt(use);
  const v2 = named;
  function use(): any { return v2(3); }
  return [early, attempt(use)];
}
check(2, hf_2());
// call-decl-3
function hf_3(): string[] {
  const early = attempt(use);
  const v3 = named;
  function use(): any { return v3(3, 4, 5); }
  return [early, attempt(use)];
}
check(3, hf_3());
// call-args-first
function hf_4(): string[] {
  const early = attempt(use);
  const v4 = named;
  function use(): any { return v4(mark(), 4); }
  return [early, attempt(use)];
}
check(4, hf_4());
// call-arrow
function hf_5(): string[] {
  const early = attempt(use);
  const v5 = (a: any, b: any) => a + b;
  function use(): any { return v5(3, 4); }
  return [early, attempt(use)];
}
check(5, hf_5());
// call-arrow-args
function hf_6(): string[] {
  const early = attempt(use);
  const v6 = (a: any, b: any) => a + b;
  function use(): any { return v6(mark(), 4); }
  return [early, attempt(use)];
}
check(6, hf_6());
// call-block-arrow
function hf_7(): string[] {
  const early = attempt(use);
  const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
  function use(): any { return v7(3, 4); }
  return [early, attempt(use)];
}
check(7, hf_7());
// call-fnexpr
function hf_8(): string[] {
  const early = attempt(use);
  const v8 = function (a: any, b: any) { return a + b; };
  function use(): any { return v8(3, 4); }
  return [early, attempt(use)];
}
check(8, hf_8());
// call-const-arrow
function hf_9(): string[] {
  const early = attempt(use);
  const v9 = () => 7;
  function use(): any { return v9(); }
  return [early, attempt(use)];
}
check(9, hf_9());
// call-method-value
function hf_10(): string[] {
  const early = attempt(use);
  const v10 = table.add;
  function use(): any { return v10(3, 4); }
  return [early, attempt(use)];
}
check(10, hf_10());
// call-opt
function hf_11(): string[] {
  const early = attempt(use);
  const v11 = named;
  function use(): any { return v11?.(3, 4); }
  return [early, attempt(use)];
}
check(11, hf_11());
// spread-decl
function hf_12(): string[] {
  const early = attempt(use);
  const v12 = named;
  function use(): any { return v12(...pair); }
  return [early, attempt(use)];
}
check(12, hf_12());
// spread-arrow
function hf_13(): string[] {
  const early = attempt(use);
  const v13 = (a: any, b: any) => a + b;
  function use(): any { return v13(...pair); }
  return [early, attempt(use)];
}
check(13, hf_13());
// spread-rest
function hf_14(): string[] {
  const early = attempt(use);
  const v14 = restful;
  function use(): any { return v14(...pair); }
  return [early, attempt(use)];
}
check(14, hf_14());
// spread-mixed
function hf_15(): string[] {
  const early = attempt(use);
  const v15 = named;
  function use(): any { return v15(1, ...one); }
  return [early, attempt(use)];
}
check(15, hf_15());
// call-rest
function hf_16(): string[] {
  const early = attempt(use);
  const v16 = restful;
  function use(): any { return v16(3, 4); }
  return [early, attempt(use)];
}
check(16, hf_16());
// call-default
function hf_17(): string[] {
  const early = attempt(use);
  const v17 = defaulted;
  function use(): any { return v17(3); }
  return [early, attempt(use)];
}
check(17, hf_17());
// call-args-obj
function hf_18(): string[] {
  const early = attempt(use);
  const v18 = counting;
  function use(): any { return v18(3, 4); }
  return [early, attempt(use)];
}
check(18, hf_18());
// dot-call
function hf_19(): string[] {
  const early = attempt(use);
  const v19 = named;
  function use(): any { return v19.call(null, 3, 4); }
  return [early, attempt(use)];
}
check(19, hf_19());
// dot-apply
function hf_20(): string[] {
  const early = attempt(use);
  const v20 = named;
  function use(): any { return v20.apply(null, pair as any); }
  return [early, attempt(use)];
}
check(20, hf_20());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
