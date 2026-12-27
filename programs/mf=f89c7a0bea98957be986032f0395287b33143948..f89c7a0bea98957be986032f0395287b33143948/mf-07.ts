const want: Record<number, string> = {"121":"!ReferenceError|n1","122":"!ReferenceError|btrue","123":"!ReferenceError|btrue","124":"!ReferenceError|n1","125":"!ReferenceError|n1","126":"!ReferenceError|n1","127":"!ReferenceError|n1","128":"!ReferenceError|n3","129":"!ReferenceError|btrue","130":"!ReferenceError|btrue","131":"!ReferenceError|n7","132":"!ReferenceError|n3","133":"!ReferenceError|s{\"x\":1}","134":"!ReferenceError|snumber","135":"!ReferenceError|n120","136":"!ReferenceError|sx","137":"!ReferenceError|sX","138":"!ReferenceError|n2","139":"!ReferenceError|btrue","140":"!ReferenceError|snumber"};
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
// str-length
const early_121 = attempt(use_121);
const v121 = "x";
function use_121(): any { return v121.length; }
check(121, [early_121, attempt(use_121)]);
// str-eq
const early_122 = attempt(use_122);
const v122 = "x";
function use_122(): any { return v122 === "x"; }
check(122, [early_122, attempt(use_122)]);
// str-ne
const early_123 = attempt(use_123);
const v123 = "x";
function use_123(): any { return (v123 as string) !== "y"; }
check(123, [early_123, attempt(use_123)]);
// str-get
const early_124 = attempt(use_124);
const v124 = "x";
function use_124(): any { return (rec as any)[v124]; }
check(124, [early_124, attempt(use_124)]);
// str-set
const early_125 = attempt(use_125);
const v125 = "x";
function use_125(): any { return ((rec as any)[v125] = 1); }
check(125, [early_125, attempt(use_125)]);
// str-set-new
const early_126 = attempt(use_126);
const v126 = "w";
function use_126(): any { return (({} as any)[v126] = 1); }
check(126, [early_126, attempt(use_126)]);
// str-update
const early_127 = attempt(use_127);
const v127 = "x";
function use_127(): any { return (rec as any)[v127]++; }
check(127, [early_127, attempt(use_127)]);
// str-compound
const early_128 = attempt(use_128);
const v128 = "x";
function use_128(): any { return ((rec as any)[v128] += 1); }
check(128, [early_128, attempt(use_128)]);
// str-delete
const early_129 = attempt(use_129);
const v129 = "nope";
function use_129(): any { return delete (rec as any)[v129]; }
check(129, [early_129, attempt(use_129)]);
// str-in
const early_130 = attempt(use_130);
const v130 = "x";
function use_130(): any { return v130 in rec; }
check(130, [early_130, attempt(use_130)]);
// str-callkey
const early_131 = attempt(use_131);
const v131 = "add";
function use_131(): any { return (table as any)[v131](3, 4); }
check(131, [early_131, attempt(use_131)]);
// str-optkey
const early_132 = attempt(use_132);
const v132 = "x";
function use_132(): any { return (rec as any)?.[v132]; }
check(132, [early_132, attempt(use_132)]);
// str-literal-key
const early_133 = attempt(use_133);
const v133 = "x";
function use_133(): any { return JSON.stringify({ [v133]: 1 }); }
check(133, [early_133, attempt(use_133)]);
// str-pattern-key
const early_134 = attempt(use_134);
const v134 = "x";
function use_134(): any { return (() => { const { [v134]: q } = rec as any; return typeof q; })(); }
check(134, [early_134, attempt(use_134)]);
// str-charcode
const early_135 = attempt(use_135);
const v135 = "x";
function use_135(): any { return v135.charCodeAt(0); }
check(135, [early_135, attempt(use_135)]);
// str-index
const early_136 = attempt(use_136);
const v136 = "x";
function use_136(): any { return v136[0]; }
check(136, [early_136, attempt(use_136)]);
// str-upper
const early_137 = attempt(use_137);
const v137 = "x";
function use_137(): any { return v137.toUpperCase(); }
check(137, [early_137, attempt(use_137)]);
// str-spread
const early_138 = attempt(use_138);
const v138 = "xy";
function use_138(): any { return [...v138].length; }
check(138, [early_138, attempt(use_138)]);
// str-hasown
const early_139 = attempt(use_139);
const v139 = "x";
function use_139(): any { return Object.hasOwn(rec, v139); }
check(139, [early_139, attempt(use_139)]);
// str-reflect
const early_140 = attempt(use_140);
const v140 = "x";
function use_140(): any { return typeof Reflect.get(rec, v140); }
check(140, [early_140, attempt(use_140)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
