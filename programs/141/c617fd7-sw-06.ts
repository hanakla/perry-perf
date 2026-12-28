const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError","102":"!ReferenceError|n3|!ReferenceError","103":"!ReferenceError|n3|!ReferenceError","104":"!ReferenceError|n3|!ReferenceError","105":"!ReferenceError|s3.0|!ReferenceError","106":"!ReferenceError|n3|!ReferenceError","107":"!ReferenceError|s3|!ReferenceError","108":"!ReferenceError|btrue|!ReferenceError","109":"!ReferenceError|n3|!ReferenceError","110":"!ReferenceError|n1|!ReferenceError","111":"!ReferenceError|n1|!ReferenceError","112":"!ReferenceError|n2|!ReferenceError","113":"!ReferenceError|n9|!ReferenceError","114":"!ReferenceError|n3|!ReferenceError","115":"!ReferenceError|n3|!ReferenceError","116":"!ReferenceError|n8|!ReferenceError","117":"!ReferenceError|sx|!ReferenceError","118":"!ReferenceError|sxb|!ReferenceError","119":"!ReferenceError|sbx|!ReferenceError","120":"!ReferenceError|snx|!ReferenceError"};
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
// num-imul
function sw_101(at: number): any {
  switch (at) {
    case 0:
      const v101 = 3;
      return Math.imul(v101, 5);
    default:
      return Math.imul(v101, 5);
  }
}
check(101, [attempt(() => sw_101(1)), attempt(() => sw_101(0)), attempt(() => sw_101(1))]);
// num-math
function sw_102(at: number): any {
  switch (at) {
    case 0:
      const v102 = 3;
      return Math.max(v102, 1);
    default:
      return Math.max(v102, 1);
  }
}
check(102, [attempt(() => sw_102(1)), attempt(() => sw_102(0)), attempt(() => sw_102(1))]);
// num-floor
function sw_103(at: number): any {
  switch (at) {
    case 0:
      const v103 = 3;
      return Math.floor(v103);
    default:
      return Math.floor(v103);
  }
}
check(103, [attempt(() => sw_103(1)), attempt(() => sw_103(0)), attempt(() => sw_103(1))]);
// num-abs
function sw_104(at: number): any {
  switch (at) {
    case 0:
      const v104 = 3;
      return Math.abs(v104);
    default:
      return Math.abs(v104);
  }
}
check(104, [attempt(() => sw_104(1)), attempt(() => sw_104(0)), attempt(() => sw_104(1))]);
// num-tofixed
function sw_105(at: number): any {
  switch (at) {
    case 0:
      const v105 = 3;
      return v105.toFixed(1);
    default:
      return v105.toFixed(1);
  }
}
check(105, [attempt(() => sw_105(1)), attempt(() => sw_105(0)), attempt(() => sw_105(1))]);
// num-number
function sw_106(at: number): any {
  switch (at) {
    case 0:
      const v106 = 3;
      return Number(v106);
    default:
      return Number(v106);
  }
}
check(106, [attempt(() => sw_106(1)), attempt(() => sw_106(0)), attempt(() => sw_106(1))]);
// num-string
function sw_107(at: number): any {
  switch (at) {
    case 0:
      const v107 = 3;
      return String(v107);
    default:
      return String(v107);
  }
}
check(107, [attempt(() => sw_107(1)), attempt(() => sw_107(0)), attempt(() => sw_107(1))]);
// num-isint
function sw_108(at: number): any {
  switch (at) {
    case 0:
      const v108 = 3;
      return Number.isInteger(v108);
    default:
      return Number.isInteger(v108);
  }
}
check(108, [attempt(() => sw_108(1)), attempt(() => sw_108(0)), attempt(() => sw_108(1))]);
// num-loop
function sw_109(at: number): any {
  switch (at) {
    case 0:
      const v109 = 3;
      return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
    default:
      return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
  }
}
check(109, [attempt(() => sw_109(1)), attempt(() => sw_109(0)), attempt(() => sw_109(1))]);
// num-switch
function sw_110(at: number): any {
  switch (at) {
    case 0:
      const v110 = 3;
      return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
    default:
      return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
  }
}
check(110, [attempt(() => sw_110(1)), attempt(() => sw_110(0)), attempt(() => sw_110(1))]);
// num-switch2
function sw_111(at: number): any {
  switch (at) {
    case 0:
      const v111 = 3;
      return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
    default:
      return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
  }
}
check(111, [attempt(() => sw_111(1)), attempt(() => sw_111(0)), attempt(() => sw_111(1))]);
// num-u8
function sw_112(at: number): any {
  switch (at) {
    case 0:
      const v112 = 1;
      return bytes[v112];
    default:
      return bytes[v112];
  }
}
check(112, [attempt(() => sw_112(1)), attempt(() => sw_112(0)), attempt(() => sw_112(1))]);
// num-u8set
function sw_113(at: number): any {
  switch (at) {
    case 0:
      const v113 = 1;
      return (bytes[v113] = 9);
    default:
      return (bytes[v113] = 9);
  }
}
check(113, [attempt(() => sw_113(1)), attempt(() => sw_113(0)), attempt(() => sw_113(1))]);
// num-newarr
function sw_114(at: number): any {
  switch (at) {
    case 0:
      const v114 = 3;
      return new Array(v114).length;
    default:
      return new Array(v114).length;
  }
}
check(114, [attempt(() => sw_114(1)), attempt(() => sw_114(0)), attempt(() => sw_114(1))]);
// num-newu8
function sw_115(at: number): any {
  switch (at) {
    case 0:
      const v115 = 3;
      return new Uint8Array(v115).length;
    default:
      return new Uint8Array(v115).length;
  }
}
check(115, [attempt(() => sw_115(1)), attempt(() => sw_115(0)), attempt(() => sw_115(1))]);
// num-pow
function sw_116(at: number): any {
  switch (at) {
    case 0:
      const v116 = 3;
      return 2 ** v116;
    default:
      return 2 ** v116;
  }
}
check(116, [attempt(() => sw_116(1)), attempt(() => sw_116(0)), attempt(() => sw_116(1))]);
// str-value
function sw_117(at: number): any {
  switch (at) {
    case 0:
      const v117 = "x";
      return v117;
    default:
      return v117;
  }
}
check(117, [attempt(() => sw_117(1)), attempt(() => sw_117(0)), attempt(() => sw_117(1))]);
// str-add
function sw_118(at: number): any {
  switch (at) {
    case 0:
      const v118 = "x";
      return v118 + "b";
    default:
      return v118 + "b";
  }
}
check(118, [attempt(() => sw_118(1)), attempt(() => sw_118(0)), attempt(() => sw_118(1))]);
// str-addl
function sw_119(at: number): any {
  switch (at) {
    case 0:
      const v119 = "x";
      return "b" + v119;
    default:
      return "b" + v119;
  }
}
check(119, [attempt(() => sw_119(1)), attempt(() => sw_119(0)), attempt(() => sw_119(1))]);
// str-tpl
function sw_120(at: number): any {
  switch (at) {
    case 0:
      const v120 = "x";
      return `n${v120}`;
    default:
      return `n${v120}`;
  }
}
check(120, [attempt(() => sw_120(1)), attempt(() => sw_120(0)), attempt(() => sw_120(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
