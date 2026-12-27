const want: Record<number, string> = {"101":"!ReferenceError|n15","102":"!ReferenceError|n3","103":"!ReferenceError|n3","104":"!ReferenceError|n3","105":"!ReferenceError|s3.0","106":"!ReferenceError|n3","107":"!ReferenceError|s3","108":"!ReferenceError|btrue","109":"!ReferenceError|n3","110":"!ReferenceError|n1","111":"!ReferenceError|n1","112":"!ReferenceError|n2","113":"!ReferenceError|n9","114":"!ReferenceError|n3","115":"!ReferenceError|n3","116":"!ReferenceError|n8","117":"!ReferenceError|sx","118":"!ReferenceError|sxb","119":"!ReferenceError|sbx","120":"!ReferenceError|snx"};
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
// num-imul
const early_101 = attempt(use_101);
const v101 = 3;
function use_101(): any { return Math.imul(v101, 5); }
check(101, [early_101, attempt(use_101)]);
// num-math
const early_102 = attempt(use_102);
const v102 = 3;
function use_102(): any { return Math.max(v102, 1); }
check(102, [early_102, attempt(use_102)]);
// num-floor
const early_103 = attempt(use_103);
const v103 = 3;
function use_103(): any { return Math.floor(v103); }
check(103, [early_103, attempt(use_103)]);
// num-abs
const early_104 = attempt(use_104);
const v104 = 3;
function use_104(): any { return Math.abs(v104); }
check(104, [early_104, attempt(use_104)]);
// num-tofixed
const early_105 = attempt(use_105);
const v105 = 3;
function use_105(): any { return v105.toFixed(1); }
check(105, [early_105, attempt(use_105)]);
// num-number
const early_106 = attempt(use_106);
const v106 = 3;
function use_106(): any { return Number(v106); }
check(106, [early_106, attempt(use_106)]);
// num-string
const early_107 = attempt(use_107);
const v107 = 3;
function use_107(): any { return String(v107); }
check(107, [early_107, attempt(use_107)]);
// num-isint
const early_108 = attempt(use_108);
const v108 = 3;
function use_108(): any { return Number.isInteger(v108); }
check(108, [early_108, attempt(use_108)]);
// num-loop
const early_109 = attempt(use_109);
const v109 = 3;
function use_109(): any { return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })(); }
check(109, [early_109, attempt(use_109)]);
// num-switch
const early_110 = attempt(use_110);
const v110 = 3;
function use_110(): any { return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })(); }
check(110, [early_110, attempt(use_110)]);
// num-switch2
const early_111 = attempt(use_111);
const v111 = 3;
function use_111(): any { return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })(); }
check(111, [early_111, attempt(use_111)]);
// num-u8
const early_112 = attempt(use_112);
const v112 = 1;
function use_112(): any { return bytes[v112]; }
check(112, [early_112, attempt(use_112)]);
// num-u8set
const early_113 = attempt(use_113);
const v113 = 1;
function use_113(): any { return (bytes[v113] = 9); }
check(113, [early_113, attempt(use_113)]);
// num-newarr
const early_114 = attempt(use_114);
const v114 = 3;
function use_114(): any { return new Array(v114).length; }
check(114, [early_114, attempt(use_114)]);
// num-newu8
const early_115 = attempt(use_115);
const v115 = 3;
function use_115(): any { return new Uint8Array(v115).length; }
check(115, [early_115, attempt(use_115)]);
// num-pow
const early_116 = attempt(use_116);
const v116 = 3;
function use_116(): any { return 2 ** v116; }
check(116, [early_116, attempt(use_116)]);
// str-value
const early_117 = attempt(use_117);
const v117 = "x";
function use_117(): any { return v117; }
check(117, [early_117, attempt(use_117)]);
// str-add
const early_118 = attempt(use_118);
const v118 = "x";
function use_118(): any { return v118 + "b"; }
check(118, [early_118, attempt(use_118)]);
// str-addl
const early_119 = attempt(use_119);
const v119 = "x";
function use_119(): any { return "b" + v119; }
check(119, [early_119, attempt(use_119)]);
// str-tpl
const early_120 = attempt(use_120);
const v120 = "x";
function use_120(): any { return `n${v120}`; }
check(120, [early_120, attempt(use_120)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
