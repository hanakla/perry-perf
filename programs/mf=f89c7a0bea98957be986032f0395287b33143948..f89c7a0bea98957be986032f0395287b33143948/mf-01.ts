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
const early_1 = attempt(use_1);
const v1 = named;
function use_1(): any { return v1(3, 4); }
check(1, [early_1, attempt(use_1)]);
// call-decl-1
const early_2 = attempt(use_2);
const v2 = named;
function use_2(): any { return v2(3); }
check(2, [early_2, attempt(use_2)]);
// call-decl-3
const early_3 = attempt(use_3);
const v3 = named;
function use_3(): any { return v3(3, 4, 5); }
check(3, [early_3, attempt(use_3)]);
// call-args-first
const early_4 = attempt(use_4);
const v4 = named;
function use_4(): any { return v4(mark(), 4); }
check(4, [early_4, attempt(use_4)]);
// call-arrow
const early_5 = attempt(use_5);
const v5 = (a: any, b: any) => a + b;
function use_5(): any { return v5(3, 4); }
check(5, [early_5, attempt(use_5)]);
// call-arrow-args
const early_6 = attempt(use_6);
const v6 = (a: any, b: any) => a + b;
function use_6(): any { return v6(mark(), 4); }
check(6, [early_6, attempt(use_6)]);
// call-block-arrow
const early_7 = attempt(use_7);
const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
function use_7(): any { return v7(3, 4); }
check(7, [early_7, attempt(use_7)]);
// call-fnexpr
const early_8 = attempt(use_8);
const v8 = function (a: any, b: any) { return a + b; };
function use_8(): any { return v8(3, 4); }
check(8, [early_8, attempt(use_8)]);
// call-const-arrow
const early_9 = attempt(use_9);
const v9 = () => 7;
function use_9(): any { return v9(); }
check(9, [early_9, attempt(use_9)]);
// call-method-value
const early_10 = attempt(use_10);
const v10 = table.add;
function use_10(): any { return v10(3, 4); }
check(10, [early_10, attempt(use_10)]);
// call-opt
const early_11 = attempt(use_11);
const v11 = named;
function use_11(): any { return v11?.(3, 4); }
check(11, [early_11, attempt(use_11)]);
// spread-decl
const early_12 = attempt(use_12);
const v12 = named;
function use_12(): any { return v12(...pair); }
check(12, [early_12, attempt(use_12)]);
// spread-arrow
const early_13 = attempt(use_13);
const v13 = (a: any, b: any) => a + b;
function use_13(): any { return v13(...pair); }
check(13, [early_13, attempt(use_13)]);
// spread-rest
const early_14 = attempt(use_14);
const v14 = restful;
function use_14(): any { return v14(...pair); }
check(14, [early_14, attempt(use_14)]);
// spread-mixed
const early_15 = attempt(use_15);
const v15 = named;
function use_15(): any { return v15(1, ...one); }
check(15, [early_15, attempt(use_15)]);
// call-rest
const early_16 = attempt(use_16);
const v16 = restful;
function use_16(): any { return v16(3, 4); }
check(16, [early_16, attempt(use_16)]);
// call-default
const early_17 = attempt(use_17);
const v17 = defaulted;
function use_17(): any { return v17(3); }
check(17, [early_17, attempt(use_17)]);
// call-args-obj
const early_18 = attempt(use_18);
const v18 = counting;
function use_18(): any { return v18(3, 4); }
check(18, [early_18, attempt(use_18)]);
// dot-call
const early_19 = attempt(use_19);
const v19 = named;
function use_19(): any { return v19.call(null, 3, 4); }
check(19, [early_19, attempt(use_19)]);
// dot-apply
const early_20 = attempt(use_20);
const v20 = named;
function use_20(): any { return v20.apply(null, pair as any); }
check(20, [early_20, attempt(use_20)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
