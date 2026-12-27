const want: Record<number, string> = {"161":"!ReferenceError|n2","162":"!ReferenceError|n1","163":"!ReferenceError|btrue","164":"!ReferenceError|uundefined","165":"!ReferenceError|n10","166":"!ReferenceError|n30","167":"!ReferenceError|n3","168":"!ReferenceError|n5","169":"!ReferenceError|n4","170":"!ReferenceError|n30","171":"!ReferenceError|n3","172":"!ReferenceError|s11,21,31","173":"!ReferenceError|n60","174":"!ReferenceError|n60","175":"!ReferenceError|n60","176":"!ReferenceError|n30","177":"!ReferenceError|btrue","178":"!ReferenceError|n20","179":"!ReferenceError|n3","180":"!ReferenceError|btrue"};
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
// undef-if
const early_161 = attempt(use_161);
const v161 = undefined;
function use_161(): any { return (() => { if (v161) return 1; return 2; })(); }
check(161, [early_161, attempt(use_161)]);
// undef-coal
const early_162 = attempt(use_162);
const v162 = undefined;
function use_162(): any { return v162 ?? 1; }
check(162, [early_162, attempt(use_162)]);
// undef-not
const early_163 = attempt(use_163);
const v163 = undefined;
function use_163(): any { return !v163; }
check(163, [early_163, attempt(use_163)]);
// null-opt
const early_164 = attempt(use_164);
const v164 = null as any;
function use_164(): any { return v164?.x; }
check(164, [early_164, attempt(use_164)]);
// arr-0
const early_165 = attempt(use_165);
const v165 = [10, 20, 30];
function use_165(): any { return v165[0]; }
check(165, [early_165, attempt(use_165)]);
// arr-2
const early_166 = attempt(use_166);
const v166 = [10, 20, 30];
function use_166(): any { return v166[2]; }
check(166, [early_166, attempt(use_166)]);
// arr-length
const early_167 = attempt(use_167);
const v167 = [10, 20, 30];
function use_167(): any { return v167.length; }
check(167, [early_167, attempt(use_167)]);
// arr-set
const early_168 = attempt(use_168);
const v168 = [10, 20, 30];
function use_168(): any { return (v168[1] = 5); }
check(168, [early_168, attempt(use_168)]);
// arr-push
const early_169 = attempt(use_169);
const v169 = [10, 20, 30];
function use_169(): any { return v169.push(4); }
check(169, [early_169, attempt(use_169)]);
// arr-pop
const early_170 = attempt(use_170);
const v170 = [10, 20, 30];
function use_170(): any { return v170.pop(); }
check(170, [early_170, attempt(use_170)]);
// arr-spread
const early_171 = attempt(use_171);
const v171 = [10, 20, 30];
function use_171(): any { return [...v171].length; }
check(171, [early_171, attempt(use_171)]);
// arr-map
const early_172 = attempt(use_172);
const v172 = [10, 20, 30];
function use_172(): any { return v172.map((x) => x + 1).join(); }
check(172, [early_172, attempt(use_172)]);
// arr-foreach
const early_173 = attempt(use_173);
const v173 = [10, 20, 30];
function use_173(): any { return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })(); }
check(173, [early_173, attempt(use_173)]);
// arr-forof
const early_174 = attempt(use_174);
const v174 = [10, 20, 30];
function use_174(): any { return (() => { let s = 0; for (const x of v174) s += x; return s; })(); }
check(174, [early_174, attempt(use_174)]);
// arr-for
const early_175 = attempt(use_175);
const v175 = [10, 20, 30];
function use_175(): any { return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })(); }
check(175, [early_175, attempt(use_175)]);
// arr-destruct
const early_176 = attempt(use_176);
const v176 = [10, 20, 30];
function use_176(): any { return (() => { const [a, b] = v176; return a + b; })(); }
check(176, [early_176, attempt(use_176)]);
// arr-includes
const early_177 = attempt(use_177);
const v177 = [10, 20, 30];
function use_177(): any { return v177.includes(20); }
check(177, [early_177, attempt(use_177)]);
// arr-var-index
const early_178 = attempt(use_178);
const v178 = [10, 20, 30];
function use_178(): any { return v178[one[0]]; }
check(178, [early_178, attempt(use_178)]);
// arr-2d
const early_179 = attempt(use_179);
const v179 = [[1, 2], [3, 4]];
function use_179(): any { return v179[1][0]; }
check(179, [early_179, attempt(use_179)]);
// arr-isarray
const early_180 = attempt(use_180);
const v180 = [10, 20, 30];
function use_180(): any { return Array.isArray(v180); }
check(180, [early_180, attempt(use_180)]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
