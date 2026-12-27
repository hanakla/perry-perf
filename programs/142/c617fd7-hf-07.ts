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
function hf_121(): string[] {
  const early = attempt(use);
  const v121 = "x";
  function use(): any { return v121.length; }
  return [early, attempt(use)];
}
check(121, hf_121());
// str-eq
function hf_122(): string[] {
  const early = attempt(use);
  const v122 = "x";
  function use(): any { return v122 === "x"; }
  return [early, attempt(use)];
}
check(122, hf_122());
// str-ne
function hf_123(): string[] {
  const early = attempt(use);
  const v123 = "x";
  function use(): any { return (v123 as string) !== "y"; }
  return [early, attempt(use)];
}
check(123, hf_123());
// str-get
function hf_124(): string[] {
  const early = attempt(use);
  const v124 = "x";
  function use(): any { return (rec as any)[v124]; }
  return [early, attempt(use)];
}
check(124, hf_124());
// str-set
function hf_125(): string[] {
  const early = attempt(use);
  const v125 = "x";
  function use(): any { return ((rec as any)[v125] = 1); }
  return [early, attempt(use)];
}
check(125, hf_125());
// str-set-new
function hf_126(): string[] {
  const early = attempt(use);
  const v126 = "w";
  function use(): any { return (({} as any)[v126] = 1); }
  return [early, attempt(use)];
}
check(126, hf_126());
// str-update
function hf_127(): string[] {
  const early = attempt(use);
  const v127 = "x";
  function use(): any { return (rec as any)[v127]++; }
  return [early, attempt(use)];
}
check(127, hf_127());
// str-compound
function hf_128(): string[] {
  const early = attempt(use);
  const v128 = "x";
  function use(): any { return ((rec as any)[v128] += 1); }
  return [early, attempt(use)];
}
check(128, hf_128());
// str-delete
function hf_129(): string[] {
  const early = attempt(use);
  const v129 = "nope";
  function use(): any { return delete (rec as any)[v129]; }
  return [early, attempt(use)];
}
check(129, hf_129());
// str-in
function hf_130(): string[] {
  const early = attempt(use);
  const v130 = "x";
  function use(): any { return v130 in rec; }
  return [early, attempt(use)];
}
check(130, hf_130());
// str-callkey
function hf_131(): string[] {
  const early = attempt(use);
  const v131 = "add";
  function use(): any { return (table as any)[v131](3, 4); }
  return [early, attempt(use)];
}
check(131, hf_131());
// str-optkey
function hf_132(): string[] {
  const early = attempt(use);
  const v132 = "x";
  function use(): any { return (rec as any)?.[v132]; }
  return [early, attempt(use)];
}
check(132, hf_132());
// str-literal-key
function hf_133(): string[] {
  const early = attempt(use);
  const v133 = "x";
  function use(): any { return JSON.stringify({ [v133]: 1 }); }
  return [early, attempt(use)];
}
check(133, hf_133());
// str-pattern-key
function hf_134(): string[] {
  const early = attempt(use);
  const v134 = "x";
  function use(): any { return (() => { const { [v134]: q } = rec as any; return typeof q; })(); }
  return [early, attempt(use)];
}
check(134, hf_134());
// str-charcode
function hf_135(): string[] {
  const early = attempt(use);
  const v135 = "x";
  function use(): any { return v135.charCodeAt(0); }
  return [early, attempt(use)];
}
check(135, hf_135());
// str-index
function hf_136(): string[] {
  const early = attempt(use);
  const v136 = "x";
  function use(): any { return v136[0]; }
  return [early, attempt(use)];
}
check(136, hf_136());
// str-upper
function hf_137(): string[] {
  const early = attempt(use);
  const v137 = "x";
  function use(): any { return v137.toUpperCase(); }
  return [early, attempt(use)];
}
check(137, hf_137());
// str-spread
function hf_138(): string[] {
  const early = attempt(use);
  const v138 = "xy";
  function use(): any { return [...v138].length; }
  return [early, attempt(use)];
}
check(138, hf_138());
// str-hasown
function hf_139(): string[] {
  const early = attempt(use);
  const v139 = "x";
  function use(): any { return Object.hasOwn(rec, v139); }
  return [early, attempt(use)];
}
check(139, hf_139());
// str-reflect
function hf_140(): string[] {
  const early = attempt(use);
  const v140 = "x";
  function use(): any { return typeof Reflect.get(rec, v140); }
  return [early, attempt(use)];
}
check(140, hf_140());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
