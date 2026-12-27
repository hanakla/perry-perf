const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError","82":"!ReferenceError|n6|!ReferenceError","83":"!ReferenceError|n3|!ReferenceError","84":"!ReferenceError|n1|!ReferenceError","85":"!ReferenceError|n8|!ReferenceError","86":"!ReferenceError|btrue|!ReferenceError","87":"!ReferenceError|bfalse|!ReferenceError","88":"!ReferenceError|btrue|!ReferenceError","89":"!ReferenceError|n-3|!ReferenceError","90":"!ReferenceError|n-4|!ReferenceError","91":"!ReferenceError|sn3|!ReferenceError","92":"!ReferenceError|n1|!ReferenceError","93":"!ReferenceError|n1|!ReferenceError","94":"!ReferenceError|btrue|!ReferenceError","95":"!ReferenceError|n0|!ReferenceError","96":"!ReferenceError|n0|!ReferenceError","97":"!ReferenceError|n3.5|!ReferenceError","98":"!ReferenceError|n4|!ReferenceError","99":"!ReferenceError|n5|!ReferenceError","100":"!ReferenceError|n1|!ReferenceError"};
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
// num-add
function sw_81(at: number): any {
  switch (at) {
    case 0:
      const v81 = 3;
      return v81 + 1;
    default:
      return v81 + 1;
  }
}
check(81, [attempt(() => sw_81(1)), attempt(() => sw_81(0)), attempt(() => sw_81(1))]);
// num-mul
function sw_82(at: number): any {
  switch (at) {
    case 0:
      const v82 = 3;
      return v82 * 2;
    default:
      return v82 * 2;
  }
}
check(82, [attempt(() => sw_82(1)), attempt(() => sw_82(0)), attempt(() => sw_82(1))]);
// num-or0
function sw_83(at: number): any {
  switch (at) {
    case 0:
      const v83 = 3;
      return v83 | 0;
    default:
      return v83 | 0;
  }
}
check(83, [attempt(() => sw_83(1)), attempt(() => sw_83(0)), attempt(() => sw_83(1))]);
// num-and
function sw_84(at: number): any {
  switch (at) {
    case 0:
      const v84 = 3;
      return v84 & 1;
    default:
      return v84 & 1;
  }
}
check(84, [attempt(() => sw_84(1)), attempt(() => sw_84(0)), attempt(() => sw_84(1))]);
// num-shift
function sw_85(at: number): any {
  switch (at) {
    case 0:
      const v85 = 3;
      return 1 << v85;
    default:
      return 1 << v85;
  }
}
check(85, [attempt(() => sw_85(1)), attempt(() => sw_85(0)), attempt(() => sw_85(1))]);
// num-eq
function sw_86(at: number): any {
  switch (at) {
    case 0:
      const v86 = 3;
      return v86 === 3;
    default:
      return v86 === 3;
  }
}
check(86, [attempt(() => sw_86(1)), attempt(() => sw_86(0)), attempt(() => sw_86(1))]);
// num-ne
function sw_87(at: number): any {
  switch (at) {
    case 0:
      const v87 = 3;
      return v87 !== 3;
    default:
      return v87 !== 3;
  }
}
check(87, [attempt(() => sw_87(1)), attempt(() => sw_87(0)), attempt(() => sw_87(1))]);
// num-lt
function sw_88(at: number): any {
  switch (at) {
    case 0:
      const v88 = 3;
      return v88 < 4;
    default:
      return v88 < 4;
  }
}
check(88, [attempt(() => sw_88(1)), attempt(() => sw_88(0)), attempt(() => sw_88(1))]);
// num-neg
function sw_89(at: number): any {
  switch (at) {
    case 0:
      const v89 = 3;
      return -v89;
    default:
      return -v89;
  }
}
check(89, [attempt(() => sw_89(1)), attempt(() => sw_89(0)), attempt(() => sw_89(1))]);
// num-not
function sw_90(at: number): any {
  switch (at) {
    case 0:
      const v90 = 3;
      return ~v90;
    default:
      return ~v90;
  }
}
check(90, [attempt(() => sw_90(1)), attempt(() => sw_90(0)), attempt(() => sw_90(1))]);
// num-tpl
function sw_91(at: number): any {
  switch (at) {
    case 0:
      const v91 = 3;
      return `n${v91}`;
    default:
      return `n${v91}`;
  }
}
check(91, [attempt(() => sw_91(1)), attempt(() => sw_91(0)), attempt(() => sw_91(1))]);
// num-if
function sw_92(at: number): any {
  switch (at) {
    case 0:
      const v92 = 3;
      return (() => { if (v92) return 1; return 2; })();
    default:
      return (() => { if (v92) return 1; return 2; })();
  }
}
check(92, [attempt(() => sw_92(1)), attempt(() => sw_92(0)), attempt(() => sw_92(1))]);
// num-ifcmp
function sw_93(at: number): any {
  switch (at) {
    case 0:
      const v93 = 3;
      return (() => { if (v93 === 3) return 1; return 2; })();
    default:
      return (() => { if (v93 === 3) return 1; return 2; })();
  }
}
check(93, [attempt(() => sw_93(1)), attempt(() => sw_93(0)), attempt(() => sw_93(1))]);
// num-self
function sw_94(at: number): any {
  switch (at) {
    case 0:
      const v94 = 3;
      return v94 === v94;
    default:
      return v94 === v94;
  }
}
check(94, [attempt(() => sw_94(1)), attempt(() => sw_94(0)), attempt(() => sw_94(1))]);
// num-sub-self
function sw_95(at: number): any {
  switch (at) {
    case 0:
      const v95 = 3;
      return v95 - v95;
    default:
      return v95 - v95;
  }
}
check(95, [attempt(() => sw_95(1)), attempt(() => sw_95(0)), attempt(() => sw_95(1))]);
// num-mul0
function sw_96(at: number): any {
  switch (at) {
    case 0:
      const v96 = 3;
      return v96 * 0;
    default:
      return v96 * 0;
  }
}
check(96, [attempt(() => sw_96(1)), attempt(() => sw_96(0)), attempt(() => sw_96(1))]);
// num-float
function sw_97(at: number): any {
  switch (at) {
    case 0:
      const v97 = 2.5;
      return v97 + 1;
    default:
      return v97 + 1;
  }
}
check(97, [attempt(() => sw_97(1)), attempt(() => sw_97(0)), attempt(() => sw_97(1))]);
// num-index
function sw_98(at: number): any {
  switch (at) {
    case 0:
      const v98 = 1;
      return pair[v98];
    default:
      return pair[v98];
  }
}
check(98, [attempt(() => sw_98(1)), attempt(() => sw_98(0)), attempt(() => sw_98(1))]);
// num-index-set
function sw_99(at: number): any {
  switch (at) {
    case 0:
      const v99 = 1;
      return (scratch[v99] = 5);
    default:
      return (scratch[v99] = 5);
  }
}
check(99, [attempt(() => sw_99(1)), attempt(() => sw_99(0)), attempt(() => sw_99(1))]);
// num-mod
function sw_100(at: number): any {
  switch (at) {
    case 0:
      const v100 = 3;
      return 7 % v100;
    default:
      return 7 % v100;
  }
}
check(100, [attempt(() => sw_100(1)), attempt(() => sw_100(0)), attempt(() => sw_100(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
