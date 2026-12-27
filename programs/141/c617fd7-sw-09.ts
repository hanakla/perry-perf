const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError","162":"!ReferenceError|n1|!ReferenceError","163":"!ReferenceError|btrue|!ReferenceError","164":"!ReferenceError|uundefined|!ReferenceError","165":"!ReferenceError|n10|!ReferenceError","166":"!ReferenceError|n30|!ReferenceError","167":"!ReferenceError|n3|!ReferenceError","168":"!ReferenceError|n5|!ReferenceError","169":"!ReferenceError|n4|!ReferenceError","170":"!ReferenceError|n30|!ReferenceError","171":"!ReferenceError|n3|!ReferenceError","172":"!ReferenceError|s11,21,31|!ReferenceError","173":"!ReferenceError|n60|!ReferenceError","174":"!ReferenceError|n60|!ReferenceError","175":"!ReferenceError|n60|!ReferenceError","176":"!ReferenceError|n30|!ReferenceError","177":"!ReferenceError|btrue|!ReferenceError","178":"!ReferenceError|n20|!ReferenceError","179":"!ReferenceError|n3|!ReferenceError","180":"!ReferenceError|btrue|!ReferenceError"};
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
function sw_161(at: number): any {
  switch (at) {
    case 0:
      const v161 = undefined;
      return (() => { if (v161) return 1; return 2; })();
    default:
      return (() => { if (v161) return 1; return 2; })();
  }
}
check(161, [attempt(() => sw_161(1)), attempt(() => sw_161(0)), attempt(() => sw_161(1))]);
// undef-coal
function sw_162(at: number): any {
  switch (at) {
    case 0:
      const v162 = undefined;
      return v162 ?? 1;
    default:
      return v162 ?? 1;
  }
}
check(162, [attempt(() => sw_162(1)), attempt(() => sw_162(0)), attempt(() => sw_162(1))]);
// undef-not
function sw_163(at: number): any {
  switch (at) {
    case 0:
      const v163 = undefined;
      return !v163;
    default:
      return !v163;
  }
}
check(163, [attempt(() => sw_163(1)), attempt(() => sw_163(0)), attempt(() => sw_163(1))]);
// null-opt
function sw_164(at: number): any {
  switch (at) {
    case 0:
      const v164 = null as any;
      return v164?.x;
    default:
      return v164?.x;
  }
}
check(164, [attempt(() => sw_164(1)), attempt(() => sw_164(0)), attempt(() => sw_164(1))]);
// arr-0
function sw_165(at: number): any {
  switch (at) {
    case 0:
      const v165 = [10, 20, 30];
      return v165[0];
    default:
      return v165[0];
  }
}
check(165, [attempt(() => sw_165(1)), attempt(() => sw_165(0)), attempt(() => sw_165(1))]);
// arr-2
function sw_166(at: number): any {
  switch (at) {
    case 0:
      const v166 = [10, 20, 30];
      return v166[2];
    default:
      return v166[2];
  }
}
check(166, [attempt(() => sw_166(1)), attempt(() => sw_166(0)), attempt(() => sw_166(1))]);
// arr-length
function sw_167(at: number): any {
  switch (at) {
    case 0:
      const v167 = [10, 20, 30];
      return v167.length;
    default:
      return v167.length;
  }
}
check(167, [attempt(() => sw_167(1)), attempt(() => sw_167(0)), attempt(() => sw_167(1))]);
// arr-set
function sw_168(at: number): any {
  switch (at) {
    case 0:
      const v168 = [10, 20, 30];
      return (v168[1] = 5);
    default:
      return (v168[1] = 5);
  }
}
check(168, [attempt(() => sw_168(1)), attempt(() => sw_168(0)), attempt(() => sw_168(1))]);
// arr-push
function sw_169(at: number): any {
  switch (at) {
    case 0:
      const v169 = [10, 20, 30];
      return v169.push(4);
    default:
      return v169.push(4);
  }
}
check(169, [attempt(() => sw_169(1)), attempt(() => sw_169(0)), attempt(() => sw_169(1))]);
// arr-pop
function sw_170(at: number): any {
  switch (at) {
    case 0:
      const v170 = [10, 20, 30];
      return v170.pop();
    default:
      return v170.pop();
  }
}
check(170, [attempt(() => sw_170(1)), attempt(() => sw_170(0)), attempt(() => sw_170(1))]);
// arr-spread
function sw_171(at: number): any {
  switch (at) {
    case 0:
      const v171 = [10, 20, 30];
      return [...v171].length;
    default:
      return [...v171].length;
  }
}
check(171, [attempt(() => sw_171(1)), attempt(() => sw_171(0)), attempt(() => sw_171(1))]);
// arr-map
function sw_172(at: number): any {
  switch (at) {
    case 0:
      const v172 = [10, 20, 30];
      return v172.map((x) => x + 1).join();
    default:
      return v172.map((x) => x + 1).join();
  }
}
check(172, [attempt(() => sw_172(1)), attempt(() => sw_172(0)), attempt(() => sw_172(1))]);
// arr-foreach
function sw_173(at: number): any {
  switch (at) {
    case 0:
      const v173 = [10, 20, 30];
      return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
    default:
      return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
  }
}
check(173, [attempt(() => sw_173(1)), attempt(() => sw_173(0)), attempt(() => sw_173(1))]);
// arr-forof
function sw_174(at: number): any {
  switch (at) {
    case 0:
      const v174 = [10, 20, 30];
      return (() => { let s = 0; for (const x of v174) s += x; return s; })();
    default:
      return (() => { let s = 0; for (const x of v174) s += x; return s; })();
  }
}
check(174, [attempt(() => sw_174(1)), attempt(() => sw_174(0)), attempt(() => sw_174(1))]);
// arr-for
function sw_175(at: number): any {
  switch (at) {
    case 0:
      const v175 = [10, 20, 30];
      return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
  }
}
check(175, [attempt(() => sw_175(1)), attempt(() => sw_175(0)), attempt(() => sw_175(1))]);
// arr-destruct
function sw_176(at: number): any {
  switch (at) {
    case 0:
      const v176 = [10, 20, 30];
      return (() => { const [a, b] = v176; return a + b; })();
    default:
      return (() => { const [a, b] = v176; return a + b; })();
  }
}
check(176, [attempt(() => sw_176(1)), attempt(() => sw_176(0)), attempt(() => sw_176(1))]);
// arr-includes
function sw_177(at: number): any {
  switch (at) {
    case 0:
      const v177 = [10, 20, 30];
      return v177.includes(20);
    default:
      return v177.includes(20);
  }
}
check(177, [attempt(() => sw_177(1)), attempt(() => sw_177(0)), attempt(() => sw_177(1))]);
// arr-var-index
function sw_178(at: number): any {
  switch (at) {
    case 0:
      const v178 = [10, 20, 30];
      return v178[one[0]];
    default:
      return v178[one[0]];
  }
}
check(178, [attempt(() => sw_178(1)), attempt(() => sw_178(0)), attempt(() => sw_178(1))]);
// arr-2d
function sw_179(at: number): any {
  switch (at) {
    case 0:
      const v179 = [[1, 2], [3, 4]];
      return v179[1][0];
    default:
      return v179[1][0];
  }
}
check(179, [attempt(() => sw_179(1)), attempt(() => sw_179(0)), attempt(() => sw_179(1))]);
// arr-isarray
function sw_180(at: number): any {
  switch (at) {
    case 0:
      const v180 = [10, 20, 30];
      return Array.isArray(v180);
    default:
      return Array.isArray(v180);
  }
}
check(180, [attempt(() => sw_180(1)), attempt(() => sw_180(0)), attempt(() => sw_180(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
