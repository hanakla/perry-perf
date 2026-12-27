const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError","182":"!ReferenceError|n30|!ReferenceError","183":"!ReferenceError|n7|!ReferenceError","184":"!ReferenceError|n2|!ReferenceError","185":"!ReferenceError|n0|!ReferenceError","186":"!ReferenceError|sb|!ReferenceError","187":"!ReferenceError|n1|!ReferenceError","188":"!ReferenceError|n2|!ReferenceError","189":"!ReferenceError|n7|!ReferenceError","190":"!ReferenceError|n2|!ReferenceError","191":"!ReferenceError|n0|!ReferenceError","192":"!ReferenceError|n2|!ReferenceError","193":"!ReferenceError|n2|!ReferenceError","194":"!ReferenceError|n1|!ReferenceError","195":"!ReferenceError|btrue|!ReferenceError","196":"!ReferenceError|n3|!ReferenceError","197":"!ReferenceError|n3|!ReferenceError","198":"!ReferenceError|n1|!ReferenceError","199":"!ReferenceError|btrue|!ReferenceError","200":"!ReferenceError|n2|!ReferenceError"};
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
function sw_181(at: number): any {
  switch (at) {
    case 0:
      const v181 = [10, 20, 30];
      return v181.join("-");
    default:
      return v181.join("-");
  }
}
check(181, [attempt(() => sw_181(1)), attempt(() => sw_181(0)), attempt(() => sw_181(1))]);
// arr-mathmax
function sw_182(at: number): any {
  switch (at) {
    case 0:
      const v182 = [10, 20, 30];
      return Math.max(...v182);
    default:
      return Math.max(...v182);
  }
}
check(182, [attempt(() => sw_182(1)), attempt(() => sw_182(0)), attempt(() => sw_182(1))]);
// arr-callspread
function sw_183(at: number): any {
  switch (at) {
    case 0:
      const v183 = [3, 4];
      return named(...(v183 as [number, number]));
    default:
      return named(...(v183 as [number, number]));
  }
}
check(183, [attempt(() => sw_183(1)), attempt(() => sw_183(0)), attempt(() => sw_183(1))]);
// arr-pushspread
function sw_184(at: number): any {
  switch (at) {
    case 0:
      const v184 = [3, 4];
      return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
    default:
      return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
  }
}
check(184, [attempt(() => sw_184(1)), attempt(() => sw_184(0)), attempt(() => sw_184(1))]);
// arr-empty
function sw_185(at: number): any {
  switch (at) {
    case 0:
      const v185 = [] as any[];
      return v185.length;
    default:
      return v185.length;
  }
}
check(185, [attempt(() => sw_185(1)), attempt(() => sw_185(0)), attempt(() => sw_185(1))]);
// arr-strings
function sw_186(at: number): any {
  switch (at) {
    case 0:
      const v186 = ["a", "b"];
      return v186[1];
    default:
      return v186[1];
  }
}
check(186, [attempt(() => sw_186(1)), attempt(() => sw_186(0)), attempt(() => sw_186(1))]);
// u8-0
function sw_187(at: number): any {
  switch (at) {
    case 0:
      const v187 = new Uint8Array([1, 2]);
      return v187[0];
    default:
      return v187[0];
  }
}
check(187, [attempt(() => sw_187(1)), attempt(() => sw_187(0)), attempt(() => sw_187(1))]);
// u8-length
function sw_188(at: number): any {
  switch (at) {
    case 0:
      const v188 = new Uint8Array([1, 2]);
      return v188.length;
    default:
      return v188.length;
  }
}
check(188, [attempt(() => sw_188(1)), attempt(() => sw_188(0)), attempt(() => sw_188(1))]);
// u8-set
function sw_189(at: number): any {
  switch (at) {
    case 0:
      const v189 = new Uint8Array([1, 2]);
      return (v189[0] = 7);
    default:
      return (v189[0] = 7);
  }
}
check(189, [attempt(() => sw_189(1)), attempt(() => sw_189(0)), attempt(() => sw_189(1))]);
// u8-bytelen
function sw_190(at: number): any {
  switch (at) {
    case 0:
      const v190 = new Uint8Array([1, 2]);
      return v190.byteLength;
    default:
      return v190.byteLength;
  }
}
check(190, [attempt(() => sw_190(1)), attempt(() => sw_190(0)), attempt(() => sw_190(1))]);
// f64-0
function sw_191(at: number): any {
  switch (at) {
    case 0:
      const v191 = new Float64Array(2);
      return v191[0];
    default:
      return v191[0];
  }
}
check(191, [attempt(() => sw_191(1)), attempt(() => sw_191(0)), attempt(() => sw_191(1))]);
// map-get
function sw_192(at: number): any {
  switch (at) {
    case 0:
      const v192 = new Map([[1, 2]]);
      return v192.get(1);
    default:
      return v192.get(1);
  }
}
check(192, [attempt(() => sw_192(1)), attempt(() => sw_192(0)), attempt(() => sw_192(1))]);
// map-set
function sw_193(at: number): any {
  switch (at) {
    case 0:
      const v193 = new Map([[1, 2]]);
      return v193.set(3, 4).size;
    default:
      return v193.set(3, 4).size;
  }
}
check(193, [attempt(() => sw_193(1)), attempt(() => sw_193(0)), attempt(() => sw_193(1))]);
// map-size
function sw_194(at: number): any {
  switch (at) {
    case 0:
      const v194 = new Map([[1, 2]]);
      return v194.size;
    default:
      return v194.size;
  }
}
check(194, [attempt(() => sw_194(1)), attempt(() => sw_194(0)), attempt(() => sw_194(1))]);
// map-has
function sw_195(at: number): any {
  switch (at) {
    case 0:
      const v195 = new Map([[1, 2]]);
      return v195.has(1);
    default:
      return v195.has(1);
  }
}
check(195, [attempt(() => sw_195(1)), attempt(() => sw_195(0)), attempt(() => sw_195(1))]);
// map-forof
function sw_196(at: number): any {
  switch (at) {
    case 0:
      const v196 = new Map([[1, 2]]);
      return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
    default:
      return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
  }
}
check(196, [attempt(() => sw_196(1)), attempt(() => sw_196(0)), attempt(() => sw_196(1))]);
// map-foreach
function sw_197(at: number): any {
  switch (at) {
    case 0:
      const v197 = new Map([[1, 2]]);
      return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
    default:
      return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
  }
}
check(197, [attempt(() => sw_197(1)), attempt(() => sw_197(0)), attempt(() => sw_197(1))]);
// map-clear
function sw_198(at: number): any {
  switch (at) {
    case 0:
      const v198 = new Map([[1, 2]]);
      return (v198.clear(), 1);
    default:
      return (v198.clear(), 1);
  }
}
check(198, [attempt(() => sw_198(1)), attempt(() => sw_198(0)), attempt(() => sw_198(1))]);
// set-has
function sw_199(at: number): any {
  switch (at) {
    case 0:
      const v199 = new Set([1]);
      return v199.has(1);
    default:
      return v199.has(1);
  }
}
check(199, [attempt(() => sw_199(1)), attempt(() => sw_199(0)), attempt(() => sw_199(1))]);
// set-add
function sw_200(at: number): any {
  switch (at) {
    case 0:
      const v200 = new Set([1]);
      return v200.add(2).size;
    default:
      return v200.add(2).size;
  }
}
check(200, [attempt(() => sw_200(1)), attempt(() => sw_200(0)), attempt(() => sw_200(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
