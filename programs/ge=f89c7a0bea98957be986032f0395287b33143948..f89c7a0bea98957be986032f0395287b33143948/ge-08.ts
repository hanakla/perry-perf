import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"141":"!ReferenceError|sx1ax|!ReferenceError","142":"!ReferenceError|n1|!ReferenceError","143":"!ReferenceError|btrue|!ReferenceError","144":"!ReferenceError|n4|!ReferenceError","145":"!ReferenceError|n2|!ReferenceError","146":"!ReferenceError|n2|!ReferenceError","147":"!ReferenceError|n5|!ReferenceError","148":"!ReferenceError|ssymbol|!ReferenceError","149":"!ReferenceError|sfunction|!ReferenceError","150":"!ReferenceError|bfalse|!ReferenceError","151":"!ReferenceError|n1|!ReferenceError","152":"!ReferenceError|btrue|!ReferenceError","153":"!ReferenceError|n1|!ReferenceError","154":"!ReferenceError|btrue|!ReferenceError","155":"!ReferenceError|n2|!ReferenceError","156":"!ReferenceError|n2|!ReferenceError","157":"!ReferenceError|btrue|!ReferenceError","158":"!ReferenceError|n1|!ReferenceError","159":"!ReferenceError|btrue|!ReferenceError","160":"!ReferenceError|btrue|!ReferenceError"};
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
// str-concat-chain
function* ge_141(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v141 = "x";
      yield v141 + 1 + "a" + v141;
      return;
    default:
      yield v141 + 1 + "a" + v141;
  }
}
function gr_141(at: number): any { const g = ge_141(at); g.next(); return g.next().value; }
check(141, [attempt(() => gr_141(1)), attempt(() => gr_141(0)), attempt(() => gr_141(1))]);
// str-forin
function* ge_142(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v142 = "x";
      yield (() => { let n = 0; for (const c of v142) n++; return n; })();
      return;
    default:
      yield (() => { let n = 0; for (const c of v142) n++; return n; })();
  }
}
function gr_142(at: number): any { const g = ge_142(at); g.next(); return g.next().value; }
check(142, [attempt(() => gr_142(1)), attempt(() => gr_142(0)), attempt(() => gr_142(1))]);
// str-cmp
function* ge_143(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v143 = "x";
      yield v143 < "y";
      return;
    default:
      yield v143 < "y";
  }
}
function gr_143(at: number): any { const g = ge_143(at); g.next(); return g.next().value; }
check(143, [attempt(() => gr_143(1)), attempt(() => gr_143(0)), attempt(() => gr_143(1))]);
// str-arrkey
function* ge_144(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v144 = "1";
      yield (pair as any)[v144];
      return;
    default:
      yield (pair as any)[v144];
  }
}
function gr_144(at: number): any { const g = ge_144(at); g.next(); return g.next().value; }
check(144, [attempt(() => gr_144(1)), attempt(() => gr_144(0)), attempt(() => gr_144(1))]);
// str-classget
function* ge_145(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v145 = "x";
      yield (point as any)[v145];
      return;
    default:
      yield (point as any)[v145];
  }
}
function gr_145(at: number): any { const g = ge_145(at); g.next(); return g.next().value; }
check(145, [attempt(() => gr_145(1)), attempt(() => gr_145(0)), attempt(() => gr_145(1))]);
// str-classset
function* ge_146(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v146 = "x";
      yield ((point as any)[v146] = 2);
      return;
    default:
      yield ((point as any)[v146] = 2);
  }
}
function gr_146(at: number): any { const g = ge_146(at); g.next(); return g.next().value; }
check(146, [attempt(() => gr_146(1)), attempt(() => gr_146(0)), attempt(() => gr_146(1))]);
// str-localset
function* ge_147(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v147 = "x";
      yield (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
      return;
    default:
      yield (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
  }
}
function gr_147(at: number): any { const g = ge_147(at); g.next(); return g.next().value; }
check(147, [attempt(() => gr_147(1)), attempt(() => gr_147(0)), attempt(() => gr_147(1))]);
// sym-value
function* ge_148(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v148 = Symbol.iterator;
      yield typeof v148;
      return;
    default:
      yield typeof v148;
  }
}
function gr_148(at: number): any { const g = ge_148(at); g.next(); return g.next().value; }
check(148, [attempt(() => gr_148(1)), attempt(() => gr_148(0)), attempt(() => gr_148(1))]);
// sym-key
function* ge_149(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v149 = Symbol.iterator;
      yield typeof (pair as any)[v149];
      return;
    default:
      yield typeof (pair as any)[v149];
  }
}
function gr_149(at: number): any { const g = ge_149(at); g.next(); return g.next().value; }
check(149, [attempt(() => gr_149(1)), attempt(() => gr_149(0)), attempt(() => gr_149(1))]);
// bool-not
function* ge_150(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v150 = true;
      yield !v150;
      return;
    default:
      yield !v150;
  }
}
function gr_150(at: number): any { const g = ge_150(at); g.next(); return g.next().value; }
check(150, [attempt(() => gr_150(1)), attempt(() => gr_150(0)), attempt(() => gr_150(1))]);
// bool-and
function* ge_151(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v151 = true;
      yield v151 && 1;
      return;
    default:
      yield v151 && 1;
  }
}
function gr_151(at: number): any { const g = ge_151(at); g.next(); return g.next().value; }
check(151, [attempt(() => gr_151(1)), attempt(() => gr_151(0)), attempt(() => gr_151(1))]);
// bool-or
function* ge_152(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v152 = true;
      yield v152 || 1;
      return;
    default:
      yield v152 || 1;
  }
}
function gr_152(at: number): any { const g = ge_152(at); g.next(); return g.next().value; }
check(152, [attempt(() => gr_152(1)), attempt(() => gr_152(0)), attempt(() => gr_152(1))]);
// bool-tern
function* ge_153(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v153 = true;
      yield (v153 ? 1 : 2);
      return;
    default:
      yield (v153 ? 1 : 2);
  }
}
function gr_153(at: number): any { const g = ge_153(at); g.next(); return g.next().value; }
check(153, [attempt(() => gr_153(1)), attempt(() => gr_153(0)), attempt(() => gr_153(1))]);
// bool-eq
function* ge_154(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v154 = true;
      yield v154 === true;
      return;
    default:
      yield v154 === true;
  }
}
function gr_154(at: number): any { const g = ge_154(at); g.next(); return g.next().value; }
check(154, [attempt(() => gr_154(1)), attempt(() => gr_154(0)), attempt(() => gr_154(1))]);
// bool-if
function* ge_155(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v155 = false;
      yield (() => { if (v155) return 1; return 2; })();
      return;
    default:
      yield (() => { if (v155) return 1; return 2; })();
  }
}
function gr_155(at: number): any { const g = ge_155(at); g.next(); return g.next().value; }
check(155, [attempt(() => gr_155(1)), attempt(() => gr_155(0)), attempt(() => gr_155(1))]);
// bool-while
function* ge_156(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v156 = false;
      yield (() => { while (v156) {} return 2; })();
      return;
    default:
      yield (() => { while (v156) {} return 2; })();
  }
}
function gr_156(at: number): any { const g = ge_156(at); g.next(); return g.next().value; }
check(156, [attempt(() => gr_156(1)), attempt(() => gr_156(0)), attempt(() => gr_156(1))]);
// null-eq
function* ge_157(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v157 = null;
      yield v157 === null;
      return;
    default:
      yield v157 === null;
  }
}
function gr_157(at: number): any { const g = ge_157(at); g.next(); return g.next().value; }
check(157, [attempt(() => gr_157(1)), attempt(() => gr_157(0)), attempt(() => gr_157(1))]);
// null-coal
function* ge_158(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v158 = null;
      yield v158 ?? 1;
      return;
    default:
      yield v158 ?? 1;
  }
}
function gr_158(at: number): any { const g = ge_158(at); g.next(); return g.next().value; }
check(158, [attempt(() => gr_158(1)), attempt(() => gr_158(0)), attempt(() => gr_158(1))]);
// null-loose
function* ge_159(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v159 = null;
      yield v159 == undefined;
      return;
    default:
      yield v159 == undefined;
  }
}
function gr_159(at: number): any { const g = ge_159(at); g.next(); return g.next().value; }
check(159, [attempt(() => gr_159(1)), attempt(() => gr_159(0)), attempt(() => gr_159(1))]);
// undef-eq
function* ge_160(at: number): any {
  yield 0;
  switch (at) {
    case 0:
      const v160 = undefined;
      yield v160 === undefined;
      return;
    default:
      yield v160 === undefined;
  }
}
function gr_160(at: number): any { const g = ge_160(at); g.next(); return g.next().value; }
check(160, [attempt(() => gr_160(1)), attempt(() => gr_160(0)), attempt(() => gr_160(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
