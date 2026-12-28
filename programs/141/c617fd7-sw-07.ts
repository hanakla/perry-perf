const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError","122":"!ReferenceError|btrue|!ReferenceError","123":"!ReferenceError|btrue|!ReferenceError","124":"!ReferenceError|n1|!ReferenceError","125":"!ReferenceError|n1|!ReferenceError","126":"!ReferenceError|n1|!ReferenceError","127":"!ReferenceError|n1|!ReferenceError","128":"!ReferenceError|n3|!ReferenceError","129":"!ReferenceError|btrue|!ReferenceError","130":"!ReferenceError|btrue|!ReferenceError","131":"!ReferenceError|n7|!ReferenceError","132":"!ReferenceError|n3|!ReferenceError","133":"!ReferenceError|s{\"x\":1}|!ReferenceError","134":"!ReferenceError|snumber|!ReferenceError","135":"!ReferenceError|n120|!ReferenceError","136":"!ReferenceError|sx|!ReferenceError","137":"!ReferenceError|sX|!ReferenceError","138":"!ReferenceError|n2|!ReferenceError","139":"!ReferenceError|btrue|!ReferenceError","140":"!ReferenceError|snumber|!ReferenceError"};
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
function sw_121(at: number): any {
  switch (at) {
    case 0:
      const v121 = "x";
      return v121.length;
    default:
      return v121.length;
  }
}
check(121, [attempt(() => sw_121(1)), attempt(() => sw_121(0)), attempt(() => sw_121(1))]);
// str-eq
function sw_122(at: number): any {
  switch (at) {
    case 0:
      const v122 = "x";
      return v122 === "x";
    default:
      return v122 === "x";
  }
}
check(122, [attempt(() => sw_122(1)), attempt(() => sw_122(0)), attempt(() => sw_122(1))]);
// str-ne
function sw_123(at: number): any {
  switch (at) {
    case 0:
      const v123 = "x";
      return (v123 as string) !== "y";
    default:
      return (v123 as string) !== "y";
  }
}
check(123, [attempt(() => sw_123(1)), attempt(() => sw_123(0)), attempt(() => sw_123(1))]);
// str-get
function sw_124(at: number): any {
  switch (at) {
    case 0:
      const v124 = "x";
      return (rec as any)[v124];
    default:
      return (rec as any)[v124];
  }
}
check(124, [attempt(() => sw_124(1)), attempt(() => sw_124(0)), attempt(() => sw_124(1))]);
// str-set
function sw_125(at: number): any {
  switch (at) {
    case 0:
      const v125 = "x";
      return ((rec as any)[v125] = 1);
    default:
      return ((rec as any)[v125] = 1);
  }
}
check(125, [attempt(() => sw_125(1)), attempt(() => sw_125(0)), attempt(() => sw_125(1))]);
// str-set-new
function sw_126(at: number): any {
  switch (at) {
    case 0:
      const v126 = "w";
      return (({} as any)[v126] = 1);
    default:
      return (({} as any)[v126] = 1);
  }
}
check(126, [attempt(() => sw_126(1)), attempt(() => sw_126(0)), attempt(() => sw_126(1))]);
// str-update
function sw_127(at: number): any {
  switch (at) {
    case 0:
      const v127 = "x";
      return (rec as any)[v127]++;
    default:
      return (rec as any)[v127]++;
  }
}
check(127, [attempt(() => sw_127(1)), attempt(() => sw_127(0)), attempt(() => sw_127(1))]);
// str-compound
function sw_128(at: number): any {
  switch (at) {
    case 0:
      const v128 = "x";
      return ((rec as any)[v128] += 1);
    default:
      return ((rec as any)[v128] += 1);
  }
}
check(128, [attempt(() => sw_128(1)), attempt(() => sw_128(0)), attempt(() => sw_128(1))]);
// str-delete
function sw_129(at: number): any {
  switch (at) {
    case 0:
      const v129 = "nope";
      return delete (rec as any)[v129];
    default:
      return delete (rec as any)[v129];
  }
}
check(129, [attempt(() => sw_129(1)), attempt(() => sw_129(0)), attempt(() => sw_129(1))]);
// str-in
function sw_130(at: number): any {
  switch (at) {
    case 0:
      const v130 = "x";
      return v130 in rec;
    default:
      return v130 in rec;
  }
}
check(130, [attempt(() => sw_130(1)), attempt(() => sw_130(0)), attempt(() => sw_130(1))]);
// str-callkey
function sw_131(at: number): any {
  switch (at) {
    case 0:
      const v131 = "add";
      return (table as any)[v131](3, 4);
    default:
      return (table as any)[v131](3, 4);
  }
}
check(131, [attempt(() => sw_131(1)), attempt(() => sw_131(0)), attempt(() => sw_131(1))]);
// str-optkey
function sw_132(at: number): any {
  switch (at) {
    case 0:
      const v132 = "x";
      return (rec as any)?.[v132];
    default:
      return (rec as any)?.[v132];
  }
}
check(132, [attempt(() => sw_132(1)), attempt(() => sw_132(0)), attempt(() => sw_132(1))]);
// str-literal-key
function sw_133(at: number): any {
  switch (at) {
    case 0:
      const v133 = "x";
      return JSON.stringify({ [v133]: 1 });
    default:
      return JSON.stringify({ [v133]: 1 });
  }
}
check(133, [attempt(() => sw_133(1)), attempt(() => sw_133(0)), attempt(() => sw_133(1))]);
// str-pattern-key
function sw_134(at: number): any {
  switch (at) {
    case 0:
      const v134 = "x";
      return (() => { const { [v134]: q } = rec as any; return typeof q; })();
    default:
      return (() => { const { [v134]: q } = rec as any; return typeof q; })();
  }
}
check(134, [attempt(() => sw_134(1)), attempt(() => sw_134(0)), attempt(() => sw_134(1))]);
// str-charcode
function sw_135(at: number): any {
  switch (at) {
    case 0:
      const v135 = "x";
      return v135.charCodeAt(0);
    default:
      return v135.charCodeAt(0);
  }
}
check(135, [attempt(() => sw_135(1)), attempt(() => sw_135(0)), attempt(() => sw_135(1))]);
// str-index
function sw_136(at: number): any {
  switch (at) {
    case 0:
      const v136 = "x";
      return v136[0];
    default:
      return v136[0];
  }
}
check(136, [attempt(() => sw_136(1)), attempt(() => sw_136(0)), attempt(() => sw_136(1))]);
// str-upper
function sw_137(at: number): any {
  switch (at) {
    case 0:
      const v137 = "x";
      return v137.toUpperCase();
    default:
      return v137.toUpperCase();
  }
}
check(137, [attempt(() => sw_137(1)), attempt(() => sw_137(0)), attempt(() => sw_137(1))]);
// str-spread
function sw_138(at: number): any {
  switch (at) {
    case 0:
      const v138 = "xy";
      return [...v138].length;
    default:
      return [...v138].length;
  }
}
check(138, [attempt(() => sw_138(1)), attempt(() => sw_138(0)), attempt(() => sw_138(1))]);
// str-hasown
function sw_139(at: number): any {
  switch (at) {
    case 0:
      const v139 = "x";
      return Object.hasOwn(rec, v139);
    default:
      return Object.hasOwn(rec, v139);
  }
}
check(139, [attempt(() => sw_139(1)), attempt(() => sw_139(0)), attempt(() => sw_139(1))]);
// str-reflect
function sw_140(at: number): any {
  switch (at) {
    case 0:
      const v140 = "x";
      return typeof Reflect.get(rec, v140);
    default:
      return typeof Reflect.get(rec, v140);
  }
}
check(140, [attempt(() => sw_140(1)), attempt(() => sw_140(0)), attempt(() => sw_140(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
