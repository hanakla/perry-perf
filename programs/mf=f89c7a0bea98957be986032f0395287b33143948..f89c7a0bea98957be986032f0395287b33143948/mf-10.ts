const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30","182":"!ReferenceError|n30","183":"!ReferenceError|n7","184":"!ReferenceError|n2","185":"!ReferenceError|n0","186":"!ReferenceError|sb","187":"!ReferenceError|n1","188":"!ReferenceError|n2","189":"!ReferenceError|n7","190":"!ReferenceError|n2","191":"!ReferenceError|n0","192":"!ReferenceError|n2","193":"!ReferenceError|n2","194":"!ReferenceError|n1","195":"!ReferenceError|btrue","196":"!ReferenceError|n3","197":"!ReferenceError|n3","198":"!ReferenceError|n1","199":"!ReferenceError|btrue","200":"!ReferenceError|n2"};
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
// arr-join
const early_181 = attempt(use_181);
const v181 = [10, 20, 30];
function use_181(): any { return v181.join("-"); }
check(181, [early_181, attempt(use_181)]);
// arr-mathmax
const early_182 = attempt(use_182);
const v182 = [10, 20, 30];
function use_182(): any { return Math.max(...v182); }
check(182, [early_182, attempt(use_182)]);
// arr-callspread
const early_183 = attempt(use_183);
const v183 = [3, 4];
function use_183(): any { return named(...(v183 as [number, number])); }
check(183, [early_183, attempt(use_183)]);
// arr-pushspread
const early_184 = attempt(use_184);
const v184 = [3, 4];
function use_184(): any { return (() => { const q: number[] = []; q.push(...v184); return q.length; })(); }
check(184, [early_184, attempt(use_184)]);
// arr-empty
const early_185 = attempt(use_185);
const v185 = [] as any[];
function use_185(): any { return v185.length; }
check(185, [early_185, attempt(use_185)]);
// arr-strings
const early_186 = attempt(use_186);
const v186 = ["a", "b"];
function use_186(): any { return v186[1]; }
check(186, [early_186, attempt(use_186)]);
// u8-0
const early_187 = attempt(use_187);
const v187 = new Uint8Array([1, 2]);
function use_187(): any { return v187[0]; }
check(187, [early_187, attempt(use_187)]);
// u8-length
const early_188 = attempt(use_188);
const v188 = new Uint8Array([1, 2]);
function use_188(): any { return v188.length; }
check(188, [early_188, attempt(use_188)]);
// u8-set
const early_189 = attempt(use_189);
const v189 = new Uint8Array([1, 2]);
function use_189(): any { return (v189[0] = 7); }
check(189, [early_189, attempt(use_189)]);
// u8-bytelen
const early_190 = attempt(use_190);
const v190 = new Uint8Array([1, 2]);
function use_190(): any { return v190.byteLength; }
check(190, [early_190, attempt(use_190)]);
// f64-0
const early_191 = attempt(use_191);
const v191 = new Float64Array(2);
function use_191(): any { return v191[0]; }
check(191, [early_191, attempt(use_191)]);
// map-get
const early_192 = attempt(use_192);
const v192 = new Map([[1, 2]]);
function use_192(): any { return v192.get(1); }
check(192, [early_192, attempt(use_192)]);
// map-set
const early_193 = attempt(use_193);
const v193 = new Map([[1, 2]]);
function use_193(): any { return v193.set(3, 4).size; }
check(193, [early_193, attempt(use_193)]);
// map-size
const early_194 = attempt(use_194);
const v194 = new Map([[1, 2]]);
function use_194(): any { return v194.size; }
check(194, [early_194, attempt(use_194)]);
// map-has
const early_195 = attempt(use_195);
const v195 = new Map([[1, 2]]);
function use_195(): any { return v195.has(1); }
check(195, [early_195, attempt(use_195)]);
// map-forof
const early_196 = attempt(use_196);
const v196 = new Map([[1, 2]]);
function use_196(): any { return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })(); }
check(196, [early_196, attempt(use_196)]);
// map-foreach
const early_197 = attempt(use_197);
const v197 = new Map([[1, 2]]);
function use_197(): any { return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })(); }
check(197, [early_197, attempt(use_197)]);
// map-clear
const early_198 = attempt(use_198);
const v198 = new Map([[1, 2]]);
function use_198(): any { return (v198.clear(), 1); }
check(198, [early_198, attempt(use_198)]);
// set-has
const early_199 = attempt(use_199);
const v199 = new Set([1]);
function use_199(): any { return v199.has(1); }
check(199, [early_199, attempt(use_199)]);
// set-add
const early_200 = attempt(use_200);
const v200 = new Set([1]);
function use_200(): any { return v200.add(2).size; }
check(200, [early_200, attempt(use_200)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
