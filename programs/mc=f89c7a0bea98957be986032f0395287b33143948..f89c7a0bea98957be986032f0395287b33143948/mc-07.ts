import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|!ReferenceError|n1|n1","122":"!ReferenceError|!ReferenceError|btrue|btrue","123":"!ReferenceError|!ReferenceError|btrue|btrue","124":"!ReferenceError|!ReferenceError|n1|n1","125":"!ReferenceError|!ReferenceError|n1|n1","126":"!ReferenceError|!ReferenceError|n1|n1","127":"!ReferenceError|!ReferenceError|n1|n2","128":"!ReferenceError|!ReferenceError|n4|n5","129":"!ReferenceError|!ReferenceError|btrue|btrue","130":"!ReferenceError|!ReferenceError|btrue|btrue","131":"!ReferenceError|!ReferenceError|n7|n7","132":"!ReferenceError|!ReferenceError|n5|n5","133":"!ReferenceError|!ReferenceError|s{\"x\":1}|s{\"x\":1}","134":"!ReferenceError|!ReferenceError|snumber|snumber","135":"!ReferenceError|!ReferenceError|n120|n120","136":"!ReferenceError|!ReferenceError|sx|sx","137":"!ReferenceError|!ReferenceError|sX|sX","138":"!ReferenceError|!ReferenceError|n2|n2","139":"!ReferenceError|!ReferenceError|btrue|btrue","140":"!ReferenceError|!ReferenceError|snumber|snumber"};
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
class Mc_121 { m(): any { return v121.length; } static s(): any { return v121.length; } }
const mc_121 = new Mc_121();
const mearly_121 = [attempt(() => mc_121.m()), attempt(() => Mc_121.s())];
const v121 = "x";
check(121, [...mearly_121, attempt(() => mc_121.m()), attempt(() => Mc_121.s())]);
// str-eq
class Mc_122 { m(): any { return v122 === "x"; } static s(): any { return v122 === "x"; } }
const mc_122 = new Mc_122();
const mearly_122 = [attempt(() => mc_122.m()), attempt(() => Mc_122.s())];
const v122 = "x";
check(122, [...mearly_122, attempt(() => mc_122.m()), attempt(() => Mc_122.s())]);
// str-ne
class Mc_123 { m(): any { return (v123 as string) !== "y"; } static s(): any { return (v123 as string) !== "y"; } }
const mc_123 = new Mc_123();
const mearly_123 = [attempt(() => mc_123.m()), attempt(() => Mc_123.s())];
const v123 = "x";
check(123, [...mearly_123, attempt(() => mc_123.m()), attempt(() => Mc_123.s())]);
// str-get
class Mc_124 { m(): any { return (rec as any)[v124]; } static s(): any { return (rec as any)[v124]; } }
const mc_124 = new Mc_124();
const mearly_124 = [attempt(() => mc_124.m()), attempt(() => Mc_124.s())];
const v124 = "x";
check(124, [...mearly_124, attempt(() => mc_124.m()), attempt(() => Mc_124.s())]);
// str-set
class Mc_125 { m(): any { return ((rec as any)[v125] = 1); } static s(): any { return ((rec as any)[v125] = 1); } }
const mc_125 = new Mc_125();
const mearly_125 = [attempt(() => mc_125.m()), attempt(() => Mc_125.s())];
const v125 = "x";
check(125, [...mearly_125, attempt(() => mc_125.m()), attempt(() => Mc_125.s())]);
// str-set-new
class Mc_126 { m(): any { return (({} as any)[v126] = 1); } static s(): any { return (({} as any)[v126] = 1); } }
const mc_126 = new Mc_126();
const mearly_126 = [attempt(() => mc_126.m()), attempt(() => Mc_126.s())];
const v126 = "w";
check(126, [...mearly_126, attempt(() => mc_126.m()), attempt(() => Mc_126.s())]);
// str-update
class Mc_127 { m(): any { return (rec as any)[v127]++; } static s(): any { return (rec as any)[v127]++; } }
const mc_127 = new Mc_127();
const mearly_127 = [attempt(() => mc_127.m()), attempt(() => Mc_127.s())];
const v127 = "x";
check(127, [...mearly_127, attempt(() => mc_127.m()), attempt(() => Mc_127.s())]);
// str-compound
class Mc_128 { m(): any { return ((rec as any)[v128] += 1); } static s(): any { return ((rec as any)[v128] += 1); } }
const mc_128 = new Mc_128();
const mearly_128 = [attempt(() => mc_128.m()), attempt(() => Mc_128.s())];
const v128 = "x";
check(128, [...mearly_128, attempt(() => mc_128.m()), attempt(() => Mc_128.s())]);
// str-delete
class Mc_129 { m(): any { return delete (rec as any)[v129]; } static s(): any { return delete (rec as any)[v129]; } }
const mc_129 = new Mc_129();
const mearly_129 = [attempt(() => mc_129.m()), attempt(() => Mc_129.s())];
const v129 = "nope";
check(129, [...mearly_129, attempt(() => mc_129.m()), attempt(() => Mc_129.s())]);
// str-in
class Mc_130 { m(): any { return v130 in rec; } static s(): any { return v130 in rec; } }
const mc_130 = new Mc_130();
const mearly_130 = [attempt(() => mc_130.m()), attempt(() => Mc_130.s())];
const v130 = "x";
check(130, [...mearly_130, attempt(() => mc_130.m()), attempt(() => Mc_130.s())]);
// str-callkey
class Mc_131 { m(): any { return (table as any)[v131](3, 4); } static s(): any { return (table as any)[v131](3, 4); } }
const mc_131 = new Mc_131();
const mearly_131 = [attempt(() => mc_131.m()), attempt(() => Mc_131.s())];
const v131 = "add";
check(131, [...mearly_131, attempt(() => mc_131.m()), attempt(() => Mc_131.s())]);
// str-optkey
class Mc_132 { m(): any { return (rec as any)?.[v132]; } static s(): any { return (rec as any)?.[v132]; } }
const mc_132 = new Mc_132();
const mearly_132 = [attempt(() => mc_132.m()), attempt(() => Mc_132.s())];
const v132 = "x";
check(132, [...mearly_132, attempt(() => mc_132.m()), attempt(() => Mc_132.s())]);
// str-literal-key
class Mc_133 { m(): any { return JSON.stringify({ [v133]: 1 }); } static s(): any { return JSON.stringify({ [v133]: 1 }); } }
const mc_133 = new Mc_133();
const mearly_133 = [attempt(() => mc_133.m()), attempt(() => Mc_133.s())];
const v133 = "x";
check(133, [...mearly_133, attempt(() => mc_133.m()), attempt(() => Mc_133.s())]);
// str-pattern-key
class Mc_134 { m(): any { return (() => { const { [v134]: q } = rec as any; return typeof q; })(); } static s(): any { return (() => { const { [v134]: q } = rec as any; return typeof q; })(); } }
const mc_134 = new Mc_134();
const mearly_134 = [attempt(() => mc_134.m()), attempt(() => Mc_134.s())];
const v134 = "x";
check(134, [...mearly_134, attempt(() => mc_134.m()), attempt(() => Mc_134.s())]);
// str-charcode
class Mc_135 { m(): any { return v135.charCodeAt(0); } static s(): any { return v135.charCodeAt(0); } }
const mc_135 = new Mc_135();
const mearly_135 = [attempt(() => mc_135.m()), attempt(() => Mc_135.s())];
const v135 = "x";
check(135, [...mearly_135, attempt(() => mc_135.m()), attempt(() => Mc_135.s())]);
// str-index
class Mc_136 { m(): any { return v136[0]; } static s(): any { return v136[0]; } }
const mc_136 = new Mc_136();
const mearly_136 = [attempt(() => mc_136.m()), attempt(() => Mc_136.s())];
const v136 = "x";
check(136, [...mearly_136, attempt(() => mc_136.m()), attempt(() => Mc_136.s())]);
// str-upper
class Mc_137 { m(): any { return v137.toUpperCase(); } static s(): any { return v137.toUpperCase(); } }
const mc_137 = new Mc_137();
const mearly_137 = [attempt(() => mc_137.m()), attempt(() => Mc_137.s())];
const v137 = "x";
check(137, [...mearly_137, attempt(() => mc_137.m()), attempt(() => Mc_137.s())]);
// str-spread
class Mc_138 { m(): any { return [...v138].length; } static s(): any { return [...v138].length; } }
const mc_138 = new Mc_138();
const mearly_138 = [attempt(() => mc_138.m()), attempt(() => Mc_138.s())];
const v138 = "xy";
check(138, [...mearly_138, attempt(() => mc_138.m()), attempt(() => Mc_138.s())]);
// str-hasown
class Mc_139 { m(): any { return Object.hasOwn(rec, v139); } static s(): any { return Object.hasOwn(rec, v139); } }
const mc_139 = new Mc_139();
const mearly_139 = [attempt(() => mc_139.m()), attempt(() => Mc_139.s())];
const v139 = "x";
check(139, [...mearly_139, attempt(() => mc_139.m()), attempt(() => Mc_139.s())]);
// str-reflect
class Mc_140 { m(): any { return typeof Reflect.get(rec, v140); } static s(): any { return typeof Reflect.get(rec, v140); } }
const mc_140 = new Mc_140();
const mearly_140 = [attempt(() => mc_140.m()), attempt(() => Mc_140.s())];
const v140 = "x";
check(140, [...mearly_140, attempt(() => mc_140.m()), attempt(() => Mc_140.s())]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
