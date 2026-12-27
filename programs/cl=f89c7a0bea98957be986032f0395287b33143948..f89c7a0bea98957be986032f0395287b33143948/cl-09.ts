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
function cl_161(): string[] {
  const f = (): any => (() => { if (v161) return 1; return 2; })();
  const early = attempt(f);
  const v161 = undefined;
  return [early, attempt(f)];
}
check(161, cl_161());
// undef-coal
function cl_162(): string[] {
  const f = (): any => v162 ?? 1;
  const early = attempt(f);
  const v162 = undefined;
  return [early, attempt(f)];
}
check(162, cl_162());
// undef-not
function cl_163(): string[] {
  const f = (): any => !v163;
  const early = attempt(f);
  const v163 = undefined;
  return [early, attempt(f)];
}
check(163, cl_163());
// null-opt
function cl_164(): string[] {
  const f = (): any => v164?.x;
  const early = attempt(f);
  const v164 = null as any;
  return [early, attempt(f)];
}
check(164, cl_164());
// arr-0
function cl_165(): string[] {
  const f = (): any => v165[0];
  const early = attempt(f);
  const v165 = [10, 20, 30];
  return [early, attempt(f)];
}
check(165, cl_165());
// arr-2
function cl_166(): string[] {
  const f = (): any => v166[2];
  const early = attempt(f);
  const v166 = [10, 20, 30];
  return [early, attempt(f)];
}
check(166, cl_166());
// arr-length
function cl_167(): string[] {
  const f = (): any => v167.length;
  const early = attempt(f);
  const v167 = [10, 20, 30];
  return [early, attempt(f)];
}
check(167, cl_167());
// arr-set
function cl_168(): string[] {
  const f = (): any => (v168[1] = 5);
  const early = attempt(f);
  const v168 = [10, 20, 30];
  return [early, attempt(f)];
}
check(168, cl_168());
// arr-push
function cl_169(): string[] {
  const f = (): any => v169.push(4);
  const early = attempt(f);
  const v169 = [10, 20, 30];
  return [early, attempt(f)];
}
check(169, cl_169());
// arr-pop
function cl_170(): string[] {
  const f = (): any => v170.pop();
  const early = attempt(f);
  const v170 = [10, 20, 30];
  return [early, attempt(f)];
}
check(170, cl_170());
// arr-spread
function cl_171(): string[] {
  const f = (): any => [...v171].length;
  const early = attempt(f);
  const v171 = [10, 20, 30];
  return [early, attempt(f)];
}
check(171, cl_171());
// arr-map
function cl_172(): string[] {
  const f = (): any => v172.map((x) => x + 1).join();
  const early = attempt(f);
  const v172 = [10, 20, 30];
  return [early, attempt(f)];
}
check(172, cl_172());
// arr-foreach
function cl_173(): string[] {
  const f = (): any => (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
  const early = attempt(f);
  const v173 = [10, 20, 30];
  return [early, attempt(f)];
}
check(173, cl_173());
// arr-forof
function cl_174(): string[] {
  const f = (): any => (() => { let s = 0; for (const x of v174) s += x; return s; })();
  const early = attempt(f);
  const v174 = [10, 20, 30];
  return [early, attempt(f)];
}
check(174, cl_174());
// arr-for
function cl_175(): string[] {
  const f = (): any => (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
  const early = attempt(f);
  const v175 = [10, 20, 30];
  return [early, attempt(f)];
}
check(175, cl_175());
// arr-destruct
function cl_176(): string[] {
  const f = (): any => (() => { const [a, b] = v176; return a + b; })();
  const early = attempt(f);
  const v176 = [10, 20, 30];
  return [early, attempt(f)];
}
check(176, cl_176());
// arr-includes
function cl_177(): string[] {
  const f = (): any => v177.includes(20);
  const early = attempt(f);
  const v177 = [10, 20, 30];
  return [early, attempt(f)];
}
check(177, cl_177());
// arr-var-index
function cl_178(): string[] {
  const f = (): any => v178[one[0]];
  const early = attempt(f);
  const v178 = [10, 20, 30];
  return [early, attempt(f)];
}
check(178, cl_178());
// arr-2d
function cl_179(): string[] {
  const f = (): any => v179[1][0];
  const early = attempt(f);
  const v179 = [[1, 2], [3, 4]];
  return [early, attempt(f)];
}
check(179, cl_179());
// arr-isarray
function cl_180(): string[] {
  const f = (): any => Array.isArray(v180);
  const early = attempt(f);
  const v180 = [10, 20, 30];
  return [early, attempt(f)];
}
check(180, cl_180());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
