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
function hf_181(): string[] {
  const early = attempt(use);
  const v181 = [10, 20, 30];
  function use(): any { return v181.join("-"); }
  return [early, attempt(use)];
}
check(181, hf_181());
// arr-mathmax
function hf_182(): string[] {
  const early = attempt(use);
  const v182 = [10, 20, 30];
  function use(): any { return Math.max(...v182); }
  return [early, attempt(use)];
}
check(182, hf_182());
// arr-callspread
function hf_183(): string[] {
  const early = attempt(use);
  const v183 = [3, 4];
  function use(): any { return named(...(v183 as [number, number])); }
  return [early, attempt(use)];
}
check(183, hf_183());
// arr-pushspread
function hf_184(): string[] {
  const early = attempt(use);
  const v184 = [3, 4];
  function use(): any { return (() => { const q: number[] = []; q.push(...v184); return q.length; })(); }
  return [early, attempt(use)];
}
check(184, hf_184());
// arr-empty
function hf_185(): string[] {
  const early = attempt(use);
  const v185 = [] as any[];
  function use(): any { return v185.length; }
  return [early, attempt(use)];
}
check(185, hf_185());
// arr-strings
function hf_186(): string[] {
  const early = attempt(use);
  const v186 = ["a", "b"];
  function use(): any { return v186[1]; }
  return [early, attempt(use)];
}
check(186, hf_186());
// u8-0
function hf_187(): string[] {
  const early = attempt(use);
  const v187 = new Uint8Array([1, 2]);
  function use(): any { return v187[0]; }
  return [early, attempt(use)];
}
check(187, hf_187());
// u8-length
function hf_188(): string[] {
  const early = attempt(use);
  const v188 = new Uint8Array([1, 2]);
  function use(): any { return v188.length; }
  return [early, attempt(use)];
}
check(188, hf_188());
// u8-set
function hf_189(): string[] {
  const early = attempt(use);
  const v189 = new Uint8Array([1, 2]);
  function use(): any { return (v189[0] = 7); }
  return [early, attempt(use)];
}
check(189, hf_189());
// u8-bytelen
function hf_190(): string[] {
  const early = attempt(use);
  const v190 = new Uint8Array([1, 2]);
  function use(): any { return v190.byteLength; }
  return [early, attempt(use)];
}
check(190, hf_190());
// f64-0
function hf_191(): string[] {
  const early = attempt(use);
  const v191 = new Float64Array(2);
  function use(): any { return v191[0]; }
  return [early, attempt(use)];
}
check(191, hf_191());
// map-get
function hf_192(): string[] {
  const early = attempt(use);
  const v192 = new Map([[1, 2]]);
  function use(): any { return v192.get(1); }
  return [early, attempt(use)];
}
check(192, hf_192());
// map-set
function hf_193(): string[] {
  const early = attempt(use);
  const v193 = new Map([[1, 2]]);
  function use(): any { return v193.set(3, 4).size; }
  return [early, attempt(use)];
}
check(193, hf_193());
// map-size
function hf_194(): string[] {
  const early = attempt(use);
  const v194 = new Map([[1, 2]]);
  function use(): any { return v194.size; }
  return [early, attempt(use)];
}
check(194, hf_194());
// map-has
function hf_195(): string[] {
  const early = attempt(use);
  const v195 = new Map([[1, 2]]);
  function use(): any { return v195.has(1); }
  return [early, attempt(use)];
}
check(195, hf_195());
// map-forof
function hf_196(): string[] {
  const early = attempt(use);
  const v196 = new Map([[1, 2]]);
  function use(): any { return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })(); }
  return [early, attempt(use)];
}
check(196, hf_196());
// map-foreach
function hf_197(): string[] {
  const early = attempt(use);
  const v197 = new Map([[1, 2]]);
  function use(): any { return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })(); }
  return [early, attempt(use)];
}
check(197, hf_197());
// map-clear
function hf_198(): string[] {
  const early = attempt(use);
  const v198 = new Map([[1, 2]]);
  function use(): any { return (v198.clear(), 1); }
  return [early, attempt(use)];
}
check(198, hf_198());
// set-has
function hf_199(): string[] {
  const early = attempt(use);
  const v199 = new Set([1]);
  function use(): any { return v199.has(1); }
  return [early, attempt(use)];
}
check(199, hf_199());
// set-add
function hf_200(): string[] {
  const early = attempt(use);
  const v200 = new Set([1]);
  function use(): any { return v200.add(2).size; }
  return [early, attempt(use)];
}
check(200, hf_200());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
