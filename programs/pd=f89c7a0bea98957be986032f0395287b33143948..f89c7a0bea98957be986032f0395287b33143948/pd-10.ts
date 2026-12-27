import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|n1","182":"!ReferenceError|n1","183":"!ReferenceError|n1","184":"!ReferenceError|n1","185":"!ReferenceError|n1","186":"!ReferenceError|n1","187":"!ReferenceError|n1","188":"!ReferenceError|n1","189":"!ReferenceError|n1","190":"!ReferenceError|n1","191":"!ReferenceError|n1","192":"!ReferenceError|n1","193":"!ReferenceError|n1","194":"!ReferenceError|n1","195":"!ReferenceError|n1","196":"!ReferenceError|n1","197":"!ReferenceError|n1","198":"!ReferenceError|n1","199":"!ReferenceError|n1","200":"!ReferenceError|n1"};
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
// arr-join
function pd_181(q: any = (v181.join("-")), v181: any = [10, 20, 30]): any { return q; }
check(181, [attempt(() => (pd_181 as any)()), attempt(() => (pd_181 as any)(1))]);
// arr-mathmax
function pd_182(q: any = (Math.max(...v182)), v182: any = [10, 20, 30]): any { return q; }
check(182, [attempt(() => (pd_182 as any)()), attempt(() => (pd_182 as any)(1))]);
// arr-callspread
function pd_183(q: any = (named(...(v183 as [number, number]))), v183: any = [3, 4]): any { return q; }
check(183, [attempt(() => (pd_183 as any)()), attempt(() => (pd_183 as any)(1))]);
// arr-pushspread
function pd_184(q: any = ((() => { const q: number[] = []; q.push(...v184); return q.length; })()), v184: any = [3, 4]): any { return q; }
check(184, [attempt(() => (pd_184 as any)()), attempt(() => (pd_184 as any)(1))]);
// arr-empty
function pd_185(q: any = (v185.length), v185: any = [] as any[]): any { return q; }
check(185, [attempt(() => (pd_185 as any)()), attempt(() => (pd_185 as any)(1))]);
// arr-strings
function pd_186(q: any = (v186[1]), v186: any = ["a", "b"]): any { return q; }
check(186, [attempt(() => (pd_186 as any)()), attempt(() => (pd_186 as any)(1))]);
// u8-0
function pd_187(q: any = (v187[0]), v187: any = new Uint8Array([1, 2])): any { return q; }
check(187, [attempt(() => (pd_187 as any)()), attempt(() => (pd_187 as any)(1))]);
// u8-length
function pd_188(q: any = (v188.length), v188: any = new Uint8Array([1, 2])): any { return q; }
check(188, [attempt(() => (pd_188 as any)()), attempt(() => (pd_188 as any)(1))]);
// u8-set
function pd_189(q: any = ((v189[0] = 7)), v189: any = new Uint8Array([1, 2])): any { return q; }
check(189, [attempt(() => (pd_189 as any)()), attempt(() => (pd_189 as any)(1))]);
// u8-bytelen
function pd_190(q: any = (v190.byteLength), v190: any = new Uint8Array([1, 2])): any { return q; }
check(190, [attempt(() => (pd_190 as any)()), attempt(() => (pd_190 as any)(1))]);
// f64-0
function pd_191(q: any = (v191[0]), v191: any = new Float64Array(2)): any { return q; }
check(191, [attempt(() => (pd_191 as any)()), attempt(() => (pd_191 as any)(1))]);
// map-get
function pd_192(q: any = (v192.get(1)), v192: any = new Map([[1, 2]])): any { return q; }
check(192, [attempt(() => (pd_192 as any)()), attempt(() => (pd_192 as any)(1))]);
// map-set
function pd_193(q: any = (v193.set(3, 4).size), v193: any = new Map([[1, 2]])): any { return q; }
check(193, [attempt(() => (pd_193 as any)()), attempt(() => (pd_193 as any)(1))]);
// map-size
function pd_194(q: any = (v194.size), v194: any = new Map([[1, 2]])): any { return q; }
check(194, [attempt(() => (pd_194 as any)()), attempt(() => (pd_194 as any)(1))]);
// map-has
function pd_195(q: any = (v195.has(1)), v195: any = new Map([[1, 2]])): any { return q; }
check(195, [attempt(() => (pd_195 as any)()), attempt(() => (pd_195 as any)(1))]);
// map-forof
function pd_196(q: any = ((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()), v196: any = new Map([[1, 2]])): any { return q; }
check(196, [attempt(() => (pd_196 as any)()), attempt(() => (pd_196 as any)(1))]);
// map-foreach
function pd_197(q: any = ((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()), v197: any = new Map([[1, 2]])): any { return q; }
check(197, [attempt(() => (pd_197 as any)()), attempt(() => (pd_197 as any)(1))]);
// map-clear
function pd_198(q: any = ((v198.clear(), 1)), v198: any = new Map([[1, 2]])): any { return q; }
check(198, [attempt(() => (pd_198 as any)()), attempt(() => (pd_198 as any)(1))]);
// set-has
function pd_199(q: any = (v199.has(1)), v199: any = new Set([1])): any { return q; }
check(199, [attempt(() => (pd_199 as any)()), attempt(() => (pd_199 as any)(1))]);
// set-add
function pd_200(q: any = (v200.add(2).size), v200: any = new Set([1])): any { return q; }
check(200, [attempt(() => (pd_200 as any)()), attempt(() => (pd_200 as any)(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
