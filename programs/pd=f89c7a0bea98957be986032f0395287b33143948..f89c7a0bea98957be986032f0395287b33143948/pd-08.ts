import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError|n1","142":"!ReferenceError|n1","143":"!ReferenceError|n1","144":"!ReferenceError|n1","145":"!ReferenceError|n1","146":"!ReferenceError|n1","147":"!ReferenceError|n1","148":"!ReferenceError|n1","149":"!ReferenceError|n1","150":"!ReferenceError|n1","151":"!ReferenceError|n1","152":"!ReferenceError|n1","153":"!ReferenceError|n1","154":"!ReferenceError|n1","155":"!ReferenceError|n1","156":"!ReferenceError|n1","157":"!ReferenceError|n1","158":"!ReferenceError|n1","159":"!ReferenceError|n1","160":"!ReferenceError|n1"};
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
// str-concat-chain
function pd_141(q: any = (v141 + 1 + "a" + v141), v141: any = "x"): any { return q; }
check(141, [attempt(() => (pd_141 as any)()), attempt(() => (pd_141 as any)(1))]);
// str-forin
function pd_142(q: any = ((() => { let n = 0; for (const c of v142) n++; return n; })()), v142: any = "x"): any { return q; }
check(142, [attempt(() => (pd_142 as any)()), attempt(() => (pd_142 as any)(1))]);
// str-cmp
function pd_143(q: any = (v143 < "y"), v143: any = "x"): any { return q; }
check(143, [attempt(() => (pd_143 as any)()), attempt(() => (pd_143 as any)(1))]);
// str-arrkey
function pd_144(q: any = ((pair as any)[v144]), v144: any = "1"): any { return q; }
check(144, [attempt(() => (pd_144 as any)()), attempt(() => (pd_144 as any)(1))]);
// str-classget
function pd_145(q: any = ((point as any)[v145]), v145: any = "x"): any { return q; }
check(145, [attempt(() => (pd_145 as any)()), attempt(() => (pd_145 as any)(1))]);
// str-classset
function pd_146(q: any = (((point as any)[v146] = 2)), v146: any = "x"): any { return q; }
check(146, [attempt(() => (pd_146 as any)()), attempt(() => (pd_146 as any)(1))]);
// str-localset
function pd_147(q: any = ((() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })()), v147: any = "x"): any { return q; }
check(147, [attempt(() => (pd_147 as any)()), attempt(() => (pd_147 as any)(1))]);
// sym-value
function pd_148(q: any = (typeof v148), v148: any = Symbol.iterator): any { return q; }
check(148, [attempt(() => (pd_148 as any)()), attempt(() => (pd_148 as any)(1))]);
// sym-key
function pd_149(q: any = (typeof (pair as any)[v149]), v149: any = Symbol.iterator): any { return q; }
check(149, [attempt(() => (pd_149 as any)()), attempt(() => (pd_149 as any)(1))]);
// bool-not
function pd_150(q: any = (!v150), v150: any = true): any { return q; }
check(150, [attempt(() => (pd_150 as any)()), attempt(() => (pd_150 as any)(1))]);
// bool-and
function pd_151(q: any = (v151 && 1), v151: any = true): any { return q; }
check(151, [attempt(() => (pd_151 as any)()), attempt(() => (pd_151 as any)(1))]);
// bool-or
function pd_152(q: any = (v152 || 1), v152: any = true): any { return q; }
check(152, [attempt(() => (pd_152 as any)()), attempt(() => (pd_152 as any)(1))]);
// bool-tern
function pd_153(q: any = ((v153 ? 1 : 2)), v153: any = true): any { return q; }
check(153, [attempt(() => (pd_153 as any)()), attempt(() => (pd_153 as any)(1))]);
// bool-eq
function pd_154(q: any = (v154 === true), v154: any = true): any { return q; }
check(154, [attempt(() => (pd_154 as any)()), attempt(() => (pd_154 as any)(1))]);
// bool-if
function pd_155(q: any = ((() => { if (v155) return 1; return 2; })()), v155: any = false): any { return q; }
check(155, [attempt(() => (pd_155 as any)()), attempt(() => (pd_155 as any)(1))]);
// bool-while
function pd_156(q: any = ((() => { while (v156) {} return 2; })()), v156: any = false): any { return q; }
check(156, [attempt(() => (pd_156 as any)()), attempt(() => (pd_156 as any)(1))]);
// null-eq
function pd_157(q: any = (v157 === null), v157: any = null): any { return q; }
check(157, [attempt(() => (pd_157 as any)()), attempt(() => (pd_157 as any)(1))]);
// null-coal
function pd_158(q: any = (v158 ?? 1), v158: any = null): any { return q; }
check(158, [attempt(() => (pd_158 as any)()), attempt(() => (pd_158 as any)(1))]);
// null-loose
function pd_159(q: any = (v159 == undefined), v159: any = null): any { return q; }
check(159, [attempt(() => (pd_159 as any)()), attempt(() => (pd_159 as any)(1))]);
// undef-eq
function pd_160(q: any = (v160 === undefined), v160: any = undefined): any { return q; }
check(160, [attempt(() => (pd_160 as any)()), attempt(() => (pd_160 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
