import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError","162":"!ReferenceError|n1|!ReferenceError","163":"!ReferenceError|btrue|!ReferenceError","164":"!ReferenceError|uundefined|!ReferenceError","165":"!ReferenceError|n10|!ReferenceError","166":"!ReferenceError|n30|!ReferenceError","167":"!ReferenceError|n3|!ReferenceError","168":"!ReferenceError|n5|!ReferenceError","169":"!ReferenceError|n4|!ReferenceError","170":"!ReferenceError|n30|!ReferenceError","171":"!ReferenceError|n3|!ReferenceError","172":"!ReferenceError|s11,21,31|!ReferenceError","173":"!ReferenceError|n60|!ReferenceError","174":"!ReferenceError|n60|!ReferenceError","175":"!ReferenceError|n60|!ReferenceError","176":"!ReferenceError|n30|!ReferenceError","177":"!ReferenceError|btrue|!ReferenceError","178":"!ReferenceError|n20|!ReferenceError","179":"!ReferenceError|n3|!ReferenceError","180":"!ReferenceError|btrue|!ReferenceError"};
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
function* ge_161(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v161 = undefined;
      yield (() => { if (v161) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v161) return 1; return 2; })();
  }
}
function gr_161(at: number): any { const g = ge_161(at); g.next(); return g.next().value; }
check(161, [attempt(() => gr_161(1)), attempt(() => gr_161(0)), attempt(() => gr_161(1))]);
// undef-coal
function* ge_162(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v162 = undefined;
      yield v162 ?? 1;
      return;
    default:
      yield v162 ?? 1;
  }
}
function gr_162(at: number): any { const g = ge_162(at); g.next(); return g.next().value; }
check(162, [attempt(() => gr_162(1)), attempt(() => gr_162(0)), attempt(() => gr_162(1))]);
// undef-not
function* ge_163(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v163 = undefined;
      yield !v163;
      return;
    default:
      yield !v163;
  }
}
function gr_163(at: number): any { const g = ge_163(at); g.next(); return g.next().value; }
check(163, [attempt(() => gr_163(1)), attempt(() => gr_163(0)), attempt(() => gr_163(1))]);
// null-opt
function* ge_164(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v164 = null as any;
      yield v164?.x;
      return;
    default:
      yield v164?.x;
  }
}
function gr_164(at: number): any { const g = ge_164(at); g.next(); return g.next().value; }
check(164, [attempt(() => gr_164(1)), attempt(() => gr_164(0)), attempt(() => gr_164(1))]);
// arr-0
function* ge_165(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v165 = [10, 20, 30];
      yield v165[0];
      return;
    default:
      yield v165[0];
  }
}
function gr_165(at: number): any { const g = ge_165(at); g.next(); return g.next().value; }
check(165, [attempt(() => gr_165(1)), attempt(() => gr_165(0)), attempt(() => gr_165(1))]);
// arr-2
function* ge_166(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v166 = [10, 20, 30];
      yield v166[2];
      return;
    default:
      yield v166[2];
  }
}
function gr_166(at: number): any { const g = ge_166(at); g.next(); return g.next().value; }
check(166, [attempt(() => gr_166(1)), attempt(() => gr_166(0)), attempt(() => gr_166(1))]);
// arr-length
function* ge_167(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v167 = [10, 20, 30];
      yield v167.length;
      return;
    default:
      yield v167.length;
  }
}
function gr_167(at: number): any { const g = ge_167(at); g.next(); return g.next().value; }
check(167, [attempt(() => gr_167(1)), attempt(() => gr_167(0)), attempt(() => gr_167(1))]);
// arr-set
function* ge_168(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v168 = [10, 20, 30];
      yield (v168[1] = 5);
      return;
    default:
      yield (v168[1] = 5);
  }
}
function gr_168(at: number): any { const g = ge_168(at); g.next(); return g.next().value; }
check(168, [attempt(() => gr_168(1)), attempt(() => gr_168(0)), attempt(() => gr_168(1))]);
// arr-push
function* ge_169(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v169 = [10, 20, 30];
      yield v169.push(4);
      return;
    default:
      yield v169.push(4);
  }
}
function gr_169(at: number): any { const g = ge_169(at); g.next(); return g.next().value; }
check(169, [attempt(() => gr_169(1)), attempt(() => gr_169(0)), attempt(() => gr_169(1))]);
// arr-pop
function* ge_170(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v170 = [10, 20, 30];
      yield v170.pop();
      return;
    default:
      yield v170.pop();
  }
}
function gr_170(at: number): any { const g = ge_170(at); g.next(); return g.next().value; }
check(170, [attempt(() => gr_170(1)), attempt(() => gr_170(0)), attempt(() => gr_170(1))]);
// arr-spread
function* ge_171(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v171 = [10, 20, 30];
      yield [...v171].length;
      return;
    default:
      yield [...v171].length;
  }
}
function gr_171(at: number): any { const g = ge_171(at); g.next(); return g.next().value; }
check(171, [attempt(() => gr_171(1)), attempt(() => gr_171(0)), attempt(() => gr_171(1))]);
// arr-map
function* ge_172(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v172 = [10, 20, 30];
      yield v172.map((x) => x + 1).join();
      return;
    default:
      yield v172.map((x) => x + 1).join();
  }
}
function gr_172(at: number): any { const g = ge_172(at); g.next(); return g.next().value; }
check(172, [attempt(() => gr_172(1)), attempt(() => gr_172(0)), attempt(() => gr_172(1))]);
// arr-foreach
function* ge_173(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v173 = [10, 20, 30];
      yield (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
      return;
    default:
      yield (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
  }
}
function gr_173(at: number): any { const g = ge_173(at); g.next(); return g.next().value; }
check(173, [attempt(() => gr_173(1)), attempt(() => gr_173(0)), attempt(() => gr_173(1))]);
// arr-forof
function* ge_174(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v174 = [10, 20, 30];
      yield (() => { let s = 0; for (const x of v174) s += x; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (const x of v174) s += x; return s; })();
  }
}
function gr_174(at: number): any { const g = ge_174(at); g.next(); return g.next().value; }
check(174, [attempt(() => gr_174(1)), attempt(() => gr_174(0)), attempt(() => gr_174(1))]);
// arr-for
function* ge_175(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v175 = [10, 20, 30];
      yield (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
      return;
    default:
      yield (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
  }
}
function gr_175(at: number): any { const g = ge_175(at); g.next(); return g.next().value; }
check(175, [attempt(() => gr_175(1)), attempt(() => gr_175(0)), attempt(() => gr_175(1))]);
// arr-destruct
function* ge_176(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v176 = [10, 20, 30];
      yield (() => { const [a, b] = v176; return a + b; })();
      return;
    default:
      yield (() => { const [a, b] = v176; return a + b; })();
  }
}
function gr_176(at: number): any { const g = ge_176(at); g.next(); return g.next().value; }
check(176, [attempt(() => gr_176(1)), attempt(() => gr_176(0)), attempt(() => gr_176(1))]);
// arr-includes
function* ge_177(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v177 = [10, 20, 30];
      yield v177.includes(20);
      return;
    default:
      yield v177.includes(20);
  }
}
function gr_177(at: number): any { const g = ge_177(at); g.next(); return g.next().value; }
check(177, [attempt(() => gr_177(1)), attempt(() => gr_177(0)), attempt(() => gr_177(1))]);
// arr-var-index
function* ge_178(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v178 = [10, 20, 30];
      yield v178[one[0]];
      return;
    default:
      yield v178[one[0]];
  }
}
function gr_178(at: number): any { const g = ge_178(at); g.next(); return g.next().value; }
check(178, [attempt(() => gr_178(1)), attempt(() => gr_178(0)), attempt(() => gr_178(1))]);
// arr-2d
function* ge_179(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v179 = [[1, 2], [3, 4]];
      yield v179[1][0];
      return;
    default:
      yield v179[1][0];
  }
}
function gr_179(at: number): any { const g = ge_179(at); g.next(); return g.next().value; }
check(179, [attempt(() => gr_179(1)), attempt(() => gr_179(0)), attempt(() => gr_179(1))]);
// arr-isarray
function* ge_180(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v180 = [10, 20, 30];
      yield Array.isArray(v180);
      return;
    default:
      yield Array.isArray(v180);
  }
}
function gr_180(at: number): any { const g = ge_180(at); g.next(); return g.next().value; }
check(180, [attempt(() => gr_180(1)), attempt(() => gr_180(0)), attempt(() => gr_180(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
