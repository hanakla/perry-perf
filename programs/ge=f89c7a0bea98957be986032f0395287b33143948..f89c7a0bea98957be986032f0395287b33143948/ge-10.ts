import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError","182":"!ReferenceError|n30|!ReferenceError","183":"!ReferenceError|n7|!ReferenceError","184":"!ReferenceError|n2|!ReferenceError","185":"!ReferenceError|n0|!ReferenceError","186":"!ReferenceError|sb|!ReferenceError","187":"!ReferenceError|n1|!ReferenceError","188":"!ReferenceError|n2|!ReferenceError","189":"!ReferenceError|n7|!ReferenceError","190":"!ReferenceError|n2|!ReferenceError","191":"!ReferenceError|n0|!ReferenceError","192":"!ReferenceError|n2|!ReferenceError","193":"!ReferenceError|n2|!ReferenceError","194":"!ReferenceError|n1|!ReferenceError","195":"!ReferenceError|btrue|!ReferenceError","196":"!ReferenceError|n3|!ReferenceError","197":"!ReferenceError|n3|!ReferenceError","198":"!ReferenceError|n1|!ReferenceError","199":"!ReferenceError|btrue|!ReferenceError","200":"!ReferenceError|n2|!ReferenceError"};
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
function* ge_181(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v181 = [10, 20, 30];
      yield v181.join("-");
      return;
    default:
      yield v181.join("-");
  }
}
function gr_181(at: number): any { const g = ge_181(at); g.next(); return g.next().value; }
check(181, [attempt(() => gr_181(1)), attempt(() => gr_181(0)), attempt(() => gr_181(1))]);
// arr-mathmax
function* ge_182(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v182 = [10, 20, 30];
      yield Math.max(...v182);
      return;
    default:
      yield Math.max(...v182);
  }
}
function gr_182(at: number): any { const g = ge_182(at); g.next(); return g.next().value; }
check(182, [attempt(() => gr_182(1)), attempt(() => gr_182(0)), attempt(() => gr_182(1))]);
// arr-callspread
function* ge_183(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v183 = [3, 4];
      yield named(...(v183 as [number, number]));
      return;
    default:
      yield named(...(v183 as [number, number]));
  }
}
function gr_183(at: number): any { const g = ge_183(at); g.next(); return g.next().value; }
check(183, [attempt(() => gr_183(1)), attempt(() => gr_183(0)), attempt(() => gr_183(1))]);
// arr-pushspread
function* ge_184(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v184 = [3, 4];
      yield (() => { const q: number[] = []; q.push(...v184); return q.length; })();
      return;
    default:
      yield (() => { const q: number[] = []; q.push(...v184); return q.length; })();
  }
}
function gr_184(at: number): any { const g = ge_184(at); g.next(); return g.next().value; }
check(184, [attempt(() => gr_184(1)), attempt(() => gr_184(0)), attempt(() => gr_184(1))]);
// arr-empty
function* ge_185(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v185 = [] as any[];
      yield v185.length;
      return;
    default:
      yield v185.length;
  }
}
function gr_185(at: number): any { const g = ge_185(at); g.next(); return g.next().value; }
check(185, [attempt(() => gr_185(1)), attempt(() => gr_185(0)), attempt(() => gr_185(1))]);
// arr-strings
function* ge_186(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v186 = ["a", "b"];
      yield v186[1];
      return;
    default:
      yield v186[1];
  }
}
function gr_186(at: number): any { const g = ge_186(at); g.next(); return g.next().value; }
check(186, [attempt(() => gr_186(1)), attempt(() => gr_186(0)), attempt(() => gr_186(1))]);
// u8-0
function* ge_187(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v187 = new Uint8Array([1, 2]);
      yield v187[0];
      return;
    default:
      yield v187[0];
  }
}
function gr_187(at: number): any { const g = ge_187(at); g.next(); return g.next().value; }
check(187, [attempt(() => gr_187(1)), attempt(() => gr_187(0)), attempt(() => gr_187(1))]);
// u8-length
function* ge_188(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v188 = new Uint8Array([1, 2]);
      yield v188.length;
      return;
    default:
      yield v188.length;
  }
}
function gr_188(at: number): any { const g = ge_188(at); g.next(); return g.next().value; }
check(188, [attempt(() => gr_188(1)), attempt(() => gr_188(0)), attempt(() => gr_188(1))]);
// u8-set
function* ge_189(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v189 = new Uint8Array([1, 2]);
      yield (v189[0] = 7);
      return;
    default:
      yield (v189[0] = 7);
  }
}
function gr_189(at: number): any { const g = ge_189(at); g.next(); return g.next().value; }
check(189, [attempt(() => gr_189(1)), attempt(() => gr_189(0)), attempt(() => gr_189(1))]);
// u8-bytelen
function* ge_190(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v190 = new Uint8Array([1, 2]);
      yield v190.byteLength;
      return;
    default:
      yield v190.byteLength;
  }
}
function gr_190(at: number): any { const g = ge_190(at); g.next(); return g.next().value; }
check(190, [attempt(() => gr_190(1)), attempt(() => gr_190(0)), attempt(() => gr_190(1))]);
// f64-0
function* ge_191(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v191 = new Float64Array(2);
      yield v191[0];
      return;
    default:
      yield v191[0];
  }
}
function gr_191(at: number): any { const g = ge_191(at); g.next(); return g.next().value; }
check(191, [attempt(() => gr_191(1)), attempt(() => gr_191(0)), attempt(() => gr_191(1))]);
// map-get
function* ge_192(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v192 = new Map([[1, 2]]);
      yield v192.get(1);
      return;
    default:
      yield v192.get(1);
  }
}
function gr_192(at: number): any { const g = ge_192(at); g.next(); return g.next().value; }
check(192, [attempt(() => gr_192(1)), attempt(() => gr_192(0)), attempt(() => gr_192(1))]);
// map-set
function* ge_193(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v193 = new Map([[1, 2]]);
      yield v193.set(3, 4).size;
      return;
    default:
      yield v193.set(3, 4).size;
  }
}
function gr_193(at: number): any { const g = ge_193(at); g.next(); return g.next().value; }
check(193, [attempt(() => gr_193(1)), attempt(() => gr_193(0)), attempt(() => gr_193(1))]);
// map-size
function* ge_194(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v194 = new Map([[1, 2]]);
      yield v194.size;
      return;
    default:
      yield v194.size;
  }
}
function gr_194(at: number): any { const g = ge_194(at); g.next(); return g.next().value; }
check(194, [attempt(() => gr_194(1)), attempt(() => gr_194(0)), attempt(() => gr_194(1))]);
// map-has
function* ge_195(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v195 = new Map([[1, 2]]);
      yield v195.has(1);
      return;
    default:
      yield v195.has(1);
  }
}
function gr_195(at: number): any { const g = ge_195(at); g.next(); return g.next().value; }
check(195, [attempt(() => gr_195(1)), attempt(() => gr_195(0)), attempt(() => gr_195(1))]);
// map-forof
function* ge_196(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v196 = new Map([[1, 2]]);
      yield (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
  }
}
function gr_196(at: number): any { const g = ge_196(at); g.next(); return g.next().value; }
check(196, [attempt(() => gr_196(1)), attempt(() => gr_196(0)), attempt(() => gr_196(1))]);
// map-foreach
function* ge_197(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v197 = new Map([[1, 2]]);
      yield (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
      return;
    default:
      yield (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
  }
}
function gr_197(at: number): any { const g = ge_197(at); g.next(); return g.next().value; }
check(197, [attempt(() => gr_197(1)), attempt(() => gr_197(0)), attempt(() => gr_197(1))]);
// map-clear
function* ge_198(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v198 = new Map([[1, 2]]);
      yield (v198.clear(), 1);
      return;
    default:
      yield (v198.clear(), 1);
  }
}
function gr_198(at: number): any { const g = ge_198(at); g.next(); return g.next().value; }
check(198, [attempt(() => gr_198(1)), attempt(() => gr_198(0)), attempt(() => gr_198(1))]);
// set-has
function* ge_199(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v199 = new Set([1]);
      yield v199.has(1);
      return;
    default:
      yield v199.has(1);
  }
}
function gr_199(at: number): any { const g = ge_199(at); g.next(); return g.next().value; }
check(199, [attempt(() => gr_199(1)), attempt(() => gr_199(0)), attempt(() => gr_199(1))]);
// set-add
function* ge_200(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v200 = new Set([1]);
      yield v200.add(2).size;
      return;
    default:
      yield v200.add(2).size;
  }
}
function gr_200(at: number): any { const g = ge_200(at); g.next(); return g.next().value; }
check(200, [attempt(() => gr_200(1)), attempt(() => gr_200(0)), attempt(() => gr_200(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
