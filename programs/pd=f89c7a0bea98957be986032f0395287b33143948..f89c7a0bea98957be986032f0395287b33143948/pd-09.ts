import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|n1","162":"!ReferenceError|n1","163":"!ReferenceError|n1","164":"!ReferenceError|n1","165":"!ReferenceError|n1","166":"!ReferenceError|n1","167":"!ReferenceError|n1","168":"!ReferenceError|n1","169":"!ReferenceError|n1","170":"!ReferenceError|n1","171":"!ReferenceError|n1","172":"!ReferenceError|n1","173":"!ReferenceError|n1","174":"!ReferenceError|n1","175":"!ReferenceError|n1","176":"!ReferenceError|n1","177":"!ReferenceError|n1","178":"!ReferenceError|n1","179":"!ReferenceError|n1","180":"!ReferenceError|n1"};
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
// undef-if
function pd_161(q: any = ((() => { if (v161) return 1; return 2; })()), v161: any = undefined): any { return q; }
check(161, [attempt(() => (pd_161 as any)()), attempt(() => (pd_161 as any)(1))]);
// undef-coal
function pd_162(q: any = (v162 ?? 1), v162: any = undefined): any { return q; }
check(162, [attempt(() => (pd_162 as any)()), attempt(() => (pd_162 as any)(1))]);
// undef-not
function pd_163(q: any = (!v163), v163: any = undefined): any { return q; }
check(163, [attempt(() => (pd_163 as any)()), attempt(() => (pd_163 as any)(1))]);
// null-opt
function pd_164(q: any = (v164?.x), v164: any = null as any): any { return q; }
check(164, [attempt(() => (pd_164 as any)()), attempt(() => (pd_164 as any)(1))]);
// arr-0
function pd_165(q: any = (v165[0]), v165: any = [10, 20, 30]): any { return q; }
check(165, [attempt(() => (pd_165 as any)()), attempt(() => (pd_165 as any)(1))]);
// arr-2
function pd_166(q: any = (v166[2]), v166: any = [10, 20, 30]): any { return q; }
check(166, [attempt(() => (pd_166 as any)()), attempt(() => (pd_166 as any)(1))]);
// arr-length
function pd_167(q: any = (v167.length), v167: any = [10, 20, 30]): any { return q; }
check(167, [attempt(() => (pd_167 as any)()), attempt(() => (pd_167 as any)(1))]);
// arr-set
function pd_168(q: any = ((v168[1] = 5)), v168: any = [10, 20, 30]): any { return q; }
check(168, [attempt(() => (pd_168 as any)()), attempt(() => (pd_168 as any)(1))]);
// arr-push
function pd_169(q: any = (v169.push(4)), v169: any = [10, 20, 30]): any { return q; }
check(169, [attempt(() => (pd_169 as any)()), attempt(() => (pd_169 as any)(1))]);
// arr-pop
function pd_170(q: any = (v170.pop()), v170: any = [10, 20, 30]): any { return q; }
check(170, [attempt(() => (pd_170 as any)()), attempt(() => (pd_170 as any)(1))]);
// arr-spread
function pd_171(q: any = ([...v171].length), v171: any = [10, 20, 30]): any { return q; }
check(171, [attempt(() => (pd_171 as any)()), attempt(() => (pd_171 as any)(1))]);
// arr-map
function pd_172(q: any = (v172.map((x) => x + 1).join()), v172: any = [10, 20, 30]): any { return q; }
check(172, [attempt(() => (pd_172 as any)()), attempt(() => (pd_172 as any)(1))]);
// arr-foreach
function pd_173(q: any = ((() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })()), v173: any = [10, 20, 30]): any { return q; }
check(173, [attempt(() => (pd_173 as any)()), attempt(() => (pd_173 as any)(1))]);
// arr-forof
function pd_174(q: any = ((() => { let s = 0; for (const x of v174) s += x; return s; })()), v174: any = [10, 20, 30]): any { return q; }
check(174, [attempt(() => (pd_174 as any)()), attempt(() => (pd_174 as any)(1))]);
// arr-for
function pd_175(q: any = ((() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })()), v175: any = [10, 20, 30]): any { return q; }
check(175, [attempt(() => (pd_175 as any)()), attempt(() => (pd_175 as any)(1))]);
// arr-destruct
function pd_176(q: any = ((() => { const [a, b] = v176; return a + b; })()), v176: any = [10, 20, 30]): any { return q; }
check(176, [attempt(() => (pd_176 as any)()), attempt(() => (pd_176 as any)(1))]);
// arr-includes
function pd_177(q: any = (v177.includes(20)), v177: any = [10, 20, 30]): any { return q; }
check(177, [attempt(() => (pd_177 as any)()), attempt(() => (pd_177 as any)(1))]);
// arr-var-index
function pd_178(q: any = (v178[one[0]]), v178: any = [10, 20, 30]): any { return q; }
check(178, [attempt(() => (pd_178 as any)()), attempt(() => (pd_178 as any)(1))]);
// arr-2d
function pd_179(q: any = (v179[1][0]), v179: any = [[1, 2], [3, 4]]): any { return q; }
check(179, [attempt(() => (pd_179 as any)()), attempt(() => (pd_179 as any)(1))]);
// arr-isarray
function pd_180(q: any = (Array.isArray(v180)), v180: any = [10, 20, 30]): any { return q; }
check(180, [attempt(() => (pd_180 as any)()), attempt(() => (pd_180 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
