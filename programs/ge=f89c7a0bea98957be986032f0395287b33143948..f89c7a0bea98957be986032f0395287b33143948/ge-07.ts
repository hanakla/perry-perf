import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError","122":"!ReferenceError|btrue|!ReferenceError","123":"!ReferenceError|btrue|!ReferenceError","124":"!ReferenceError|n1|!ReferenceError","125":"!ReferenceError|n1|!ReferenceError","126":"!ReferenceError|n1|!ReferenceError","127":"!ReferenceError|n1|!ReferenceError","128":"!ReferenceError|n3|!ReferenceError","129":"!ReferenceError|btrue|!ReferenceError","130":"!ReferenceError|btrue|!ReferenceError","131":"!ReferenceError|n7|!ReferenceError","132":"!ReferenceError|n3|!ReferenceError","133":"!ReferenceError|s{\"x\":1}|!ReferenceError","134":"!ReferenceError|snumber|!ReferenceError","135":"!ReferenceError|n120|!ReferenceError","136":"!ReferenceError|sx|!ReferenceError","137":"!ReferenceError|sX|!ReferenceError","138":"!ReferenceError|n2|!ReferenceError","139":"!ReferenceError|btrue|!ReferenceError","140":"!ReferenceError|snumber|!ReferenceError"};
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
function* ge_121(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v121 = "x";
      yield v121.length;
      return;
    default:
      yield v121.length;
  }
}
function gr_121(at: number): any { const g = ge_121(at); g.next(); return g.next().value; }
check(121, [attempt(() => gr_121(1)), attempt(() => gr_121(0)), attempt(() => gr_121(1))]);
// str-eq
function* ge_122(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v122 = "x";
      yield v122 === "x";
      return;
    default:
      yield v122 === "x";
  }
}
function gr_122(at: number): any { const g = ge_122(at); g.next(); return g.next().value; }
check(122, [attempt(() => gr_122(1)), attempt(() => gr_122(0)), attempt(() => gr_122(1))]);
// str-ne
function* ge_123(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v123 = "x";
      yield (v123 as string) !== "y";
      return;
    default:
      yield (v123 as string) !== "y";
  }
}
function gr_123(at: number): any { const g = ge_123(at); g.next(); return g.next().value; }
check(123, [attempt(() => gr_123(1)), attempt(() => gr_123(0)), attempt(() => gr_123(1))]);
// str-get
function* ge_124(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v124 = "x";
      yield (rec as any)[v124];
      return;
    default:
      yield (rec as any)[v124];
  }
}
function gr_124(at: number): any { const g = ge_124(at); g.next(); return g.next().value; }
check(124, [attempt(() => gr_124(1)), attempt(() => gr_124(0)), attempt(() => gr_124(1))]);
// str-set
function* ge_125(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v125 = "x";
      yield ((rec as any)[v125] = 1);
      return;
    default:
      yield ((rec as any)[v125] = 1);
  }
}
function gr_125(at: number): any { const g = ge_125(at); g.next(); return g.next().value; }
check(125, [attempt(() => gr_125(1)), attempt(() => gr_125(0)), attempt(() => gr_125(1))]);
// str-set-new
function* ge_126(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v126 = "w";
      yield (({} as any)[v126] = 1);
      return;
    default:
      yield (({} as any)[v126] = 1);
  }
}
function gr_126(at: number): any { const g = ge_126(at); g.next(); return g.next().value; }
check(126, [attempt(() => gr_126(1)), attempt(() => gr_126(0)), attempt(() => gr_126(1))]);
// str-update
function* ge_127(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v127 = "x";
      yield (rec as any)[v127]++;
      return;
    default:
      yield (rec as any)[v127]++;
  }
}
function gr_127(at: number): any { const g = ge_127(at); g.next(); return g.next().value; }
check(127, [attempt(() => gr_127(1)), attempt(() => gr_127(0)), attempt(() => gr_127(1))]);
// str-compound
function* ge_128(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v128 = "x";
      yield ((rec as any)[v128] += 1);
      return;
    default:
      yield ((rec as any)[v128] += 1);
  }
}
function gr_128(at: number): any { const g = ge_128(at); g.next(); return g.next().value; }
check(128, [attempt(() => gr_128(1)), attempt(() => gr_128(0)), attempt(() => gr_128(1))]);
// str-delete
function* ge_129(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v129 = "nope";
      yield delete (rec as any)[v129];
      return;
    default:
      yield delete (rec as any)[v129];
  }
}
function gr_129(at: number): any { const g = ge_129(at); g.next(); return g.next().value; }
check(129, [attempt(() => gr_129(1)), attempt(() => gr_129(0)), attempt(() => gr_129(1))]);
// str-in
function* ge_130(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v130 = "x";
      yield v130 in rec;
      return;
    default:
      yield v130 in rec;
  }
}
function gr_130(at: number): any { const g = ge_130(at); g.next(); return g.next().value; }
check(130, [attempt(() => gr_130(1)), attempt(() => gr_130(0)), attempt(() => gr_130(1))]);
// str-callkey
function* ge_131(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v131 = "add";
      yield (table as any)[v131](3, 4);
      return;
    default:
      yield (table as any)[v131](3, 4);
  }
}
function gr_131(at: number): any { const g = ge_131(at); g.next(); return g.next().value; }
check(131, [attempt(() => gr_131(1)), attempt(() => gr_131(0)), attempt(() => gr_131(1))]);
// str-optkey
function* ge_132(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v132 = "x";
      yield (rec as any)?.[v132];
      return;
    default:
      yield (rec as any)?.[v132];
  }
}
function gr_132(at: number): any { const g = ge_132(at); g.next(); return g.next().value; }
check(132, [attempt(() => gr_132(1)), attempt(() => gr_132(0)), attempt(() => gr_132(1))]);
// str-literal-key
function* ge_133(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v133 = "x";
      yield JSON.stringify({ [v133]: 1 });
      return;
    default:
      yield JSON.stringify({ [v133]: 1 });
  }
}
function gr_133(at: number): any { const g = ge_133(at); g.next(); return g.next().value; }
check(133, [attempt(() => gr_133(1)), attempt(() => gr_133(0)), attempt(() => gr_133(1))]);
// str-pattern-key
function* ge_134(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v134 = "x";
      yield (() => { const { [v134]: q } = rec as any; return typeof q; })();
      return;
    default:
      yield (() => { const { [v134]: q } = rec as any; return typeof q; })();
  }
}
function gr_134(at: number): any { const g = ge_134(at); g.next(); return g.next().value; }
check(134, [attempt(() => gr_134(1)), attempt(() => gr_134(0)), attempt(() => gr_134(1))]);
// str-charcode
function* ge_135(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v135 = "x";
      yield v135.charCodeAt(0);
      return;
    default:
      yield v135.charCodeAt(0);
  }
}
function gr_135(at: number): any { const g = ge_135(at); g.next(); return g.next().value; }
check(135, [attempt(() => gr_135(1)), attempt(() => gr_135(0)), attempt(() => gr_135(1))]);
// str-index
function* ge_136(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v136 = "x";
      yield v136[0];
      return;
    default:
      yield v136[0];
  }
}
function gr_136(at: number): any { const g = ge_136(at); g.next(); return g.next().value; }
check(136, [attempt(() => gr_136(1)), attempt(() => gr_136(0)), attempt(() => gr_136(1))]);
// str-upper
function* ge_137(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v137 = "x";
      yield v137.toUpperCase();
      return;
    default:
      yield v137.toUpperCase();
  }
}
function gr_137(at: number): any { const g = ge_137(at); g.next(); return g.next().value; }
check(137, [attempt(() => gr_137(1)), attempt(() => gr_137(0)), attempt(() => gr_137(1))]);
// str-spread
function* ge_138(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v138 = "xy";
      yield [...v138].length;
      return;
    default:
      yield [...v138].length;
  }
}
function gr_138(at: number): any { const g = ge_138(at); g.next(); return g.next().value; }
check(138, [attempt(() => gr_138(1)), attempt(() => gr_138(0)), attempt(() => gr_138(1))]);
// str-hasown
function* ge_139(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v139 = "x";
      yield Object.hasOwn(rec, v139);
      return;
    default:
      yield Object.hasOwn(rec, v139);
  }
}
function gr_139(at: number): any { const g = ge_139(at); g.next(); return g.next().value; }
check(139, [attempt(() => gr_139(1)), attempt(() => gr_139(0)), attempt(() => gr_139(1))]);
// str-reflect
function* ge_140(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v140 = "x";
      yield typeof Reflect.get(rec, v140);
      return;
    default:
      yield typeof Reflect.get(rec, v140);
  }
}
function gr_140(at: number): any { const g = ge_140(at); g.next(); return g.next().value; }
check(140, [attempt(() => gr_140(1)), attempt(() => gr_140(0)), attempt(() => gr_140(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
