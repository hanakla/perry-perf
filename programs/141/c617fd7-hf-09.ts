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
function hf_161(): string[] {
  const early = attempt(use);
  const v161 = undefined;
  function use(): any { return (() => { if (v161) return 1; return 2; })(); }
  return [early, attempt(use)];
}
check(161, hf_161());
// undef-coal
function hf_162(): string[] {
  const early = attempt(use);
  const v162 = undefined;
  function use(): any { return v162 ?? 1; }
  return [early, attempt(use)];
}
check(162, hf_162());
// undef-not
function hf_163(): string[] {
  const early = attempt(use);
  const v163 = undefined;
  function use(): any { return !v163; }
  return [early, attempt(use)];
}
check(163, hf_163());
// null-opt
function hf_164(): string[] {
  const early = attempt(use);
  const v164 = null as any;
  function use(): any { return v164?.x; }
  return [early, attempt(use)];
}
check(164, hf_164());
// arr-0
function hf_165(): string[] {
  const early = attempt(use);
  const v165 = [10, 20, 30];
  function use(): any { return v165[0]; }
  return [early, attempt(use)];
}
check(165, hf_165());
// arr-2
function hf_166(): string[] {
  const early = attempt(use);
  const v166 = [10, 20, 30];
  function use(): any { return v166[2]; }
  return [early, attempt(use)];
}
check(166, hf_166());
// arr-length
function hf_167(): string[] {
  const early = attempt(use);
  const v167 = [10, 20, 30];
  function use(): any { return v167.length; }
  return [early, attempt(use)];
}
check(167, hf_167());
// arr-set
function hf_168(): string[] {
  const early = attempt(use);
  const v168 = [10, 20, 30];
  function use(): any { return (v168[1] = 5); }
  return [early, attempt(use)];
}
check(168, hf_168());
// arr-push
function hf_169(): string[] {
  const early = attempt(use);
  const v169 = [10, 20, 30];
  function use(): any { return v169.push(4); }
  return [early, attempt(use)];
}
check(169, hf_169());
// arr-pop
function hf_170(): string[] {
  const early = attempt(use);
  const v170 = [10, 20, 30];
  function use(): any { return v170.pop(); }
  return [early, attempt(use)];
}
check(170, hf_170());
// arr-spread
function hf_171(): string[] {
  const early = attempt(use);
  const v171 = [10, 20, 30];
  function use(): any { return [...v171].length; }
  return [early, attempt(use)];
}
check(171, hf_171());
// arr-map
function hf_172(): string[] {
  const early = attempt(use);
  const v172 = [10, 20, 30];
  function use(): any { return v172.map((x) => x + 1).join(); }
  return [early, attempt(use)];
}
check(172, hf_172());
// arr-foreach
function hf_173(): string[] {
  const early = attempt(use);
  const v173 = [10, 20, 30];
  function use(): any { return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })(); }
  return [early, attempt(use)];
}
check(173, hf_173());
// arr-forof
function hf_174(): string[] {
  const early = attempt(use);
  const v174 = [10, 20, 30];
  function use(): any { return (() => { let s = 0; for (const x of v174) s += x; return s; })(); }
  return [early, attempt(use)];
}
check(174, hf_174());
// arr-for
function hf_175(): string[] {
  const early = attempt(use);
  const v175 = [10, 20, 30];
  function use(): any { return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })(); }
  return [early, attempt(use)];
}
check(175, hf_175());
// arr-destruct
function hf_176(): string[] {
  const early = attempt(use);
  const v176 = [10, 20, 30];
  function use(): any { return (() => { const [a, b] = v176; return a + b; })(); }
  return [early, attempt(use)];
}
check(176, hf_176());
// arr-includes
function hf_177(): string[] {
  const early = attempt(use);
  const v177 = [10, 20, 30];
  function use(): any { return v177.includes(20); }
  return [early, attempt(use)];
}
check(177, hf_177());
// arr-var-index
function hf_178(): string[] {
  const early = attempt(use);
  const v178 = [10, 20, 30];
  function use(): any { return v178[one[0]]; }
  return [early, attempt(use)];
}
check(178, hf_178());
// arr-2d
function hf_179(): string[] {
  const early = attempt(use);
  const v179 = [[1, 2], [3, 4]];
  function use(): any { return v179[1][0]; }
  return [early, attempt(use)];
}
check(179, hf_179());
// arr-isarray
function hf_180(): string[] {
  const early = attempt(use);
  const v180 = [10, 20, 30];
  function use(): any { return Array.isArray(v180); }
  return [early, attempt(use)];
}
check(180, hf_180());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
