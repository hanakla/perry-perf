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
function cl_121(): string[] {
  const f = (): any => v121.length;
  const early = attempt(f);
  const v121 = "x";
  return [early, attempt(f)];
}
check(121, cl_121());
// str-eq
function cl_122(): string[] {
  const f = (): any => v122 === "x";
  const early = attempt(f);
  const v122 = "x";
  return [early, attempt(f)];
}
check(122, cl_122());
// str-ne
function cl_123(): string[] {
  const f = (): any => (v123 as string) !== "y";
  const early = attempt(f);
  const v123 = "x";
  return [early, attempt(f)];
}
check(123, cl_123());
// str-get
function cl_124(): string[] {
  const f = (): any => (rec as any)[v124];
  const early = attempt(f);
  const v124 = "x";
  return [early, attempt(f)];
}
check(124, cl_124());
// str-set
function cl_125(): string[] {
  const f = (): any => ((rec as any)[v125] = 1);
  const early = attempt(f);
  const v125 = "x";
  return [early, attempt(f)];
}
check(125, cl_125());
// str-set-new
function cl_126(): string[] {
  const f = (): any => (({} as any)[v126] = 1);
  const early = attempt(f);
  const v126 = "w";
  return [early, attempt(f)];
}
check(126, cl_126());
// str-update
function cl_127(): string[] {
  const f = (): any => (rec as any)[v127]++;
  const early = attempt(f);
  const v127 = "x";
  return [early, attempt(f)];
}
check(127, cl_127());
// str-compound
function cl_128(): string[] {
  const f = (): any => ((rec as any)[v128] += 1);
  const early = attempt(f);
  const v128 = "x";
  return [early, attempt(f)];
}
check(128, cl_128());
// str-delete
function cl_129(): string[] {
  const f = (): any => delete (rec as any)[v129];
  const early = attempt(f);
  const v129 = "nope";
  return [early, attempt(f)];
}
check(129, cl_129());
// str-in
function cl_130(): string[] {
  const f = (): any => v130 in rec;
  const early = attempt(f);
  const v130 = "x";
  return [early, attempt(f)];
}
check(130, cl_130());
// str-callkey
function cl_131(): string[] {
  const f = (): any => (table as any)[v131](3, 4);
  const early = attempt(f);
  const v131 = "add";
  return [early, attempt(f)];
}
check(131, cl_131());
// str-optkey
function cl_132(): string[] {
  const f = (): any => (rec as any)?.[v132];
  const early = attempt(f);
  const v132 = "x";
  return [early, attempt(f)];
}
check(132, cl_132());
// str-literal-key
function cl_133(): string[] {
  const f = (): any => JSON.stringify({ [v133]: 1 });
  const early = attempt(f);
  const v133 = "x";
  return [early, attempt(f)];
}
check(133, cl_133());
// str-pattern-key
function cl_134(): string[] {
  const f = (): any => (() => { const { [v134]: q } = rec as any; return typeof q; })();
  const early = attempt(f);
  const v134 = "x";
  return [early, attempt(f)];
}
check(134, cl_134());
// str-charcode
function cl_135(): string[] {
  const f = (): any => v135.charCodeAt(0);
  const early = attempt(f);
  const v135 = "x";
  return [early, attempt(f)];
}
check(135, cl_135());
// str-index
function cl_136(): string[] {
  const f = (): any => v136[0];
  const early = attempt(f);
  const v136 = "x";
  return [early, attempt(f)];
}
check(136, cl_136());
// str-upper
function cl_137(): string[] {
  const f = (): any => v137.toUpperCase();
  const early = attempt(f);
  const v137 = "x";
  return [early, attempt(f)];
}
check(137, cl_137());
// str-spread
function cl_138(): string[] {
  const f = (): any => [...v138].length;
  const early = attempt(f);
  const v138 = "xy";
  return [early, attempt(f)];
}
check(138, cl_138());
// str-hasown
function cl_139(): string[] {
  const f = (): any => Object.hasOwn(rec, v139);
  const early = attempt(f);
  const v139 = "x";
  return [early, attempt(f)];
}
check(139, cl_139());
// str-reflect
function cl_140(): string[] {
  const f = (): any => typeof Reflect.get(rec, v140);
  const early = attempt(f);
  const v140 = "x";
  return [early, attempt(f)];
}
check(140, cl_140());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
