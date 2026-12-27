import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|n1","122":"!ReferenceError|n1","123":"!ReferenceError|n1","124":"!ReferenceError|n1","125":"!ReferenceError|n1","126":"!ReferenceError|n1","127":"!ReferenceError|n1","128":"!ReferenceError|n1","129":"!ReferenceError|n1","130":"!ReferenceError|n1","131":"!ReferenceError|n1","132":"!ReferenceError|n1","133":"!ReferenceError|n1","134":"!ReferenceError|n1","135":"!ReferenceError|n1","136":"!ReferenceError|n1","137":"!ReferenceError|n1","138":"!ReferenceError|n1","139":"!ReferenceError|n1","140":"!ReferenceError|n1"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
async function attemptAsync(f: () => Promise<any>): Promise<string> { try { return show(await f()); } catch (e) { return "!" + (e as any)?.name; } }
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
const aliasKeys = Object.keys;
function typedAdd(a: number, b: number): number { return a + b; }
function typedLess(a: number, b: number): boolean { return a < b; }
function typedStr(a: string): string { return a + "z"; }
function* genFn(): any { yield 1; }
async function asyncFn(): Promise<number> { return 1; }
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
function pd_121(q: any = (v121.length), v121: any = "x"): any { return q; }
check(121, [attempt(() => (pd_121 as any)()), attempt(() => (pd_121 as any)(1))]);
// str-eq
function pd_122(q: any = (v122 === "x"), v122: any = "x"): any { return q; }
check(122, [attempt(() => (pd_122 as any)()), attempt(() => (pd_122 as any)(1))]);
// str-ne
function pd_123(q: any = ((v123 as string) !== "y"), v123: any = "x"): any { return q; }
check(123, [attempt(() => (pd_123 as any)()), attempt(() => (pd_123 as any)(1))]);
// str-get
function pd_124(q: any = ((rec as any)[v124]), v124: any = "x"): any { return q; }
check(124, [attempt(() => (pd_124 as any)()), attempt(() => (pd_124 as any)(1))]);
// str-set
function pd_125(q: any = (((rec as any)[v125] = 1)), v125: any = "x"): any { return q; }
check(125, [attempt(() => (pd_125 as any)()), attempt(() => (pd_125 as any)(1))]);
// str-set-new
function pd_126(q: any = ((({} as any)[v126] = 1)), v126: any = "w"): any { return q; }
check(126, [attempt(() => (pd_126 as any)()), attempt(() => (pd_126 as any)(1))]);
// str-update
function pd_127(q: any = ((rec as any)[v127]++), v127: any = "x"): any { return q; }
check(127, [attempt(() => (pd_127 as any)()), attempt(() => (pd_127 as any)(1))]);
// str-compound
function pd_128(q: any = (((rec as any)[v128] += 1)), v128: any = "x"): any { return q; }
check(128, [attempt(() => (pd_128 as any)()), attempt(() => (pd_128 as any)(1))]);
// str-delete
function pd_129(q: any = (delete (rec as any)[v129]), v129: any = "nope"): any { return q; }
check(129, [attempt(() => (pd_129 as any)()), attempt(() => (pd_129 as any)(1))]);
// str-in
function pd_130(q: any = (v130 in rec), v130: any = "x"): any { return q; }
check(130, [attempt(() => (pd_130 as any)()), attempt(() => (pd_130 as any)(1))]);
// str-callkey
function pd_131(q: any = ((table as any)[v131](3, 4)), v131: any = "add"): any { return q; }
check(131, [attempt(() => (pd_131 as any)()), attempt(() => (pd_131 as any)(1))]);
// str-optkey
function pd_132(q: any = ((rec as any)?.[v132]), v132: any = "x"): any { return q; }
check(132, [attempt(() => (pd_132 as any)()), attempt(() => (pd_132 as any)(1))]);
// str-literal-key
function pd_133(q: any = (JSON.stringify({ [v133]: 1 })), v133: any = "x"): any { return q; }
check(133, [attempt(() => (pd_133 as any)()), attempt(() => (pd_133 as any)(1))]);
// str-pattern-key
function pd_134(q: any = ((() => { const { [v134]: q } = rec as any; return typeof q; })()), v134: any = "x"): any { return q; }
check(134, [attempt(() => (pd_134 as any)()), attempt(() => (pd_134 as any)(1))]);
// str-charcode
function pd_135(q: any = (v135.charCodeAt(0)), v135: any = "x"): any { return q; }
check(135, [attempt(() => (pd_135 as any)()), attempt(() => (pd_135 as any)(1))]);
// str-index
function pd_136(q: any = (v136[0]), v136: any = "x"): any { return q; }
check(136, [attempt(() => (pd_136 as any)()), attempt(() => (pd_136 as any)(1))]);
// str-upper
function pd_137(q: any = (v137.toUpperCase()), v137: any = "x"): any { return q; }
check(137, [attempt(() => (pd_137 as any)()), attempt(() => (pd_137 as any)(1))]);
// str-spread
function pd_138(q: any = ([...v138].length), v138: any = "xy"): any { return q; }
check(138, [attempt(() => (pd_138 as any)()), attempt(() => (pd_138 as any)(1))]);
// str-hasown
function pd_139(q: any = (Object.hasOwn(rec, v139)), v139: any = "x"): any { return q; }
check(139, [attempt(() => (pd_139 as any)()), attempt(() => (pd_139 as any)(1))]);
// str-reflect
function pd_140(q: any = (typeof Reflect.get(rec, v140)), v140: any = "x"): any { return q; }
check(140, [attempt(() => (pd_140 as any)()), attempt(() => (pd_140 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
