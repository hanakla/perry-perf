const want: Record<number, string> = {"141":"!ReferenceError|sx1ax|!ReferenceError","142":"!ReferenceError|n1|!ReferenceError","143":"!ReferenceError|btrue|!ReferenceError","144":"!ReferenceError|n4|!ReferenceError","145":"!ReferenceError|n2|!ReferenceError","146":"!ReferenceError|n2|!ReferenceError","147":"!ReferenceError|n5|!ReferenceError","148":"!ReferenceError|ssymbol|!ReferenceError","149":"!ReferenceError|sfunction|!ReferenceError","150":"!ReferenceError|bfalse|!ReferenceError","151":"!ReferenceError|n1|!ReferenceError","152":"!ReferenceError|btrue|!ReferenceError","153":"!ReferenceError|n1|!ReferenceError","154":"!ReferenceError|btrue|!ReferenceError","155":"!ReferenceError|n2|!ReferenceError","156":"!ReferenceError|n2|!ReferenceError","157":"!ReferenceError|btrue|!ReferenceError","158":"!ReferenceError|n1|!ReferenceError","159":"!ReferenceError|btrue|!ReferenceError","160":"!ReferenceError|btrue|!ReferenceError"};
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
// str-concat-chain
function sw_141(at: number): any {
  switch (at) {
    case 0:
      const v141 = "x";
      return v141 + 1 + "a" + v141;
    default:
      return v141 + 1 + "a" + v141;
  }
}
check(141, [attempt(() => sw_141(1)), attempt(() => sw_141(0)), attempt(() => sw_141(1))]);
// str-forin
function sw_142(at: number): any {
  switch (at) {
    case 0:
      const v142 = "x";
      return (() => { let n = 0; for (const c of v142) n++; return n; })();
    default:
      return (() => { let n = 0; for (const c of v142) n++; return n; })();
  }
}
check(142, [attempt(() => sw_142(1)), attempt(() => sw_142(0)), attempt(() => sw_142(1))]);
// str-cmp
function sw_143(at: number): any {
  switch (at) {
    case 0:
      const v143 = "x";
      return v143 < "y";
    default:
      return v143 < "y";
  }
}
check(143, [attempt(() => sw_143(1)), attempt(() => sw_143(0)), attempt(() => sw_143(1))]);
// str-arrkey
function sw_144(at: number): any {
  switch (at) {
    case 0:
      const v144 = "1";
      return (pair as any)[v144];
    default:
      return (pair as any)[v144];
  }
}
check(144, [attempt(() => sw_144(1)), attempt(() => sw_144(0)), attempt(() => sw_144(1))]);
// str-classget
function sw_145(at: number): any {
  switch (at) {
    case 0:
      const v145 = "x";
      return (point as any)[v145];
    default:
      return (point as any)[v145];
  }
}
check(145, [attempt(() => sw_145(1)), attempt(() => sw_145(0)), attempt(() => sw_145(1))]);
// str-classset
function sw_146(at: number): any {
  switch (at) {
    case 0:
      const v146 = "x";
      return ((point as any)[v146] = 2);
    default:
      return ((point as any)[v146] = 2);
  }
}
check(146, [attempt(() => sw_146(1)), attempt(() => sw_146(0)), attempt(() => sw_146(1))]);
// str-localset
function sw_147(at: number): any {
  switch (at) {
    case 0:
      const v147 = "x";
      return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
    default:
      return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
  }
}
check(147, [attempt(() => sw_147(1)), attempt(() => sw_147(0)), attempt(() => sw_147(1))]);
// sym-value
function sw_148(at: number): any {
  switch (at) {
    case 0:
      const v148 = Symbol.iterator;
      return typeof v148;
    default:
      return typeof v148;
  }
}
check(148, [attempt(() => sw_148(1)), attempt(() => sw_148(0)), attempt(() => sw_148(1))]);
// sym-key
function sw_149(at: number): any {
  switch (at) {
    case 0:
      const v149 = Symbol.iterator;
      return typeof (pair as any)[v149];
    default:
      return typeof (pair as any)[v149];
  }
}
check(149, [attempt(() => sw_149(1)), attempt(() => sw_149(0)), attempt(() => sw_149(1))]);
// bool-not
function sw_150(at: number): any {
  switch (at) {
    case 0:
      const v150 = true;
      return !v150;
    default:
      return !v150;
  }
}
check(150, [attempt(() => sw_150(1)), attempt(() => sw_150(0)), attempt(() => sw_150(1))]);
// bool-and
function sw_151(at: number): any {
  switch (at) {
    case 0:
      const v151 = true;
      return v151 && 1;
    default:
      return v151 && 1;
  }
}
check(151, [attempt(() => sw_151(1)), attempt(() => sw_151(0)), attempt(() => sw_151(1))]);
// bool-or
function sw_152(at: number): any {
  switch (at) {
    case 0:
      const v152 = true;
      return v152 || 1;
    default:
      return v152 || 1;
  }
}
check(152, [attempt(() => sw_152(1)), attempt(() => sw_152(0)), attempt(() => sw_152(1))]);
// bool-tern
function sw_153(at: number): any {
  switch (at) {
    case 0:
      const v153 = true;
      return (v153 ? 1 : 2);
    default:
      return (v153 ? 1 : 2);
  }
}
check(153, [attempt(() => sw_153(1)), attempt(() => sw_153(0)), attempt(() => sw_153(1))]);
// bool-eq
function sw_154(at: number): any {
  switch (at) {
    case 0:
      const v154 = true;
      return v154 === true;
    default:
      return v154 === true;
  }
}
check(154, [attempt(() => sw_154(1)), attempt(() => sw_154(0)), attempt(() => sw_154(1))]);
// bool-if
function sw_155(at: number): any {
  switch (at) {
    case 0:
      const v155 = false;
      return (() => { if (v155) return 1; return 2; })();
    default:
      return (() => { if (v155) return 1; return 2; })();
  }
}
check(155, [attempt(() => sw_155(1)), attempt(() => sw_155(0)), attempt(() => sw_155(1))]);
// bool-while
function sw_156(at: number): any {
  switch (at) {
    case 0:
      const v156 = false;
      return (() => { while (v156) {} return 2; })();
    default:
      return (() => { while (v156) {} return 2; })();
  }
}
check(156, [attempt(() => sw_156(1)), attempt(() => sw_156(0)), attempt(() => sw_156(1))]);
// null-eq
function sw_157(at: number): any {
  switch (at) {
    case 0:
      const v157 = null;
      return v157 === null;
    default:
      return v157 === null;
  }
}
check(157, [attempt(() => sw_157(1)), attempt(() => sw_157(0)), attempt(() => sw_157(1))]);
// null-coal
function sw_158(at: number): any {
  switch (at) {
    case 0:
      const v158 = null;
      return v158 ?? 1;
    default:
      return v158 ?? 1;
  }
}
check(158, [attempt(() => sw_158(1)), attempt(() => sw_158(0)), attempt(() => sw_158(1))]);
// null-loose
function sw_159(at: number): any {
  switch (at) {
    case 0:
      const v159 = null;
      return v159 == undefined;
    default:
      return v159 == undefined;
  }
}
check(159, [attempt(() => sw_159(1)), attempt(() => sw_159(0)), attempt(() => sw_159(1))]);
// undef-eq
function sw_160(at: number): any {
  switch (at) {
    case 0:
      const v160 = undefined;
      return v160 === undefined;
    default:
      return v160 === undefined;
  }
}
check(160, [attempt(() => sw_160(1)), attempt(() => sw_160(0)), attempt(() => sw_160(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
