const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError|n4","82":"!ReferenceError|n6|!ReferenceError|n6","83":"!ReferenceError|n3|!ReferenceError|n3","84":"!ReferenceError|n1|!ReferenceError|n1","85":"!ReferenceError|n8|!ReferenceError|n8","86":"!ReferenceError|btrue|!ReferenceError|btrue","87":"!ReferenceError|bfalse|!ReferenceError|bfalse","88":"!ReferenceError|btrue|!ReferenceError|btrue","89":"!ReferenceError|n-3|!ReferenceError|n-3","90":"!ReferenceError|n-4|!ReferenceError|n-4","91":"!ReferenceError|sn3|!ReferenceError|sn3","92":"!ReferenceError|n1|!ReferenceError|n1","93":"!ReferenceError|n1|!ReferenceError|n1","94":"!ReferenceError|btrue|!ReferenceError|btrue","95":"!ReferenceError|n0|!ReferenceError|n0","96":"!ReferenceError|n0|!ReferenceError|n0","97":"!ReferenceError|n3.5|!ReferenceError|n3.5","98":"!ReferenceError|n4|!ReferenceError|n4","99":"!ReferenceError|n5|!ReferenceError|n5","100":"!ReferenceError|n1|!ReferenceError|n1"};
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
function lc_81(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v81 + 1;
    got.push(attempt(f));
    const v81 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(81, lc_81());
// num-mul
function lc_82(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v82 * 2;
    got.push(attempt(f));
    const v82 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(82, lc_82());
// num-or0
function lc_83(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v83 | 0;
    got.push(attempt(f));
    const v83 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(83, lc_83());
// num-and
function lc_84(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v84 & 1;
    got.push(attempt(f));
    const v84 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(84, lc_84());
// num-shift
function lc_85(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => 1 << v85;
    got.push(attempt(f));
    const v85 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(85, lc_85());
// num-eq
function lc_86(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v86 === 3;
    got.push(attempt(f));
    const v86 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(86, lc_86());
// num-ne
function lc_87(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v87 !== 3;
    got.push(attempt(f));
    const v87 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(87, lc_87());
// num-lt
function lc_88(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v88 < 4;
    got.push(attempt(f));
    const v88 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(88, lc_88());
// num-neg
function lc_89(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => -v89;
    got.push(attempt(f));
    const v89 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(89, lc_89());
// num-not
function lc_90(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ~v90;
    got.push(attempt(f));
    const v90 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(90, lc_90());
// num-tpl
function lc_91(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => `n${v91}`;
    got.push(attempt(f));
    const v91 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(91, lc_91());
// num-if
function lc_92(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v92) return 1; return 2; })();
    got.push(attempt(f));
    const v92 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(92, lc_92());
// num-ifcmp
function lc_93(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v93 === 3) return 1; return 2; })();
    got.push(attempt(f));
    const v93 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(93, lc_93());
// num-self
function lc_94(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v94 === v94;
    got.push(attempt(f));
    const v94 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(94, lc_94());
// num-sub-self
function lc_95(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v95 - v95;
    got.push(attempt(f));
    const v95 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(95, lc_95());
// num-mul0
function lc_96(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v96 * 0;
    got.push(attempt(f));
    const v96 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(96, lc_96());
// num-float
function lc_97(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v97 + 1;
    got.push(attempt(f));
    const v97 = 2.5;
    got.push(attempt(f));
  }
  return got;
}
check(97, lc_97());
// num-index
function lc_98(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => pair[v98];
    got.push(attempt(f));
    const v98 = 1;
    got.push(attempt(f));
  }
  return got;
}
check(98, lc_98());
// num-index-set
function lc_99(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (scratch[v99] = 5);
    got.push(attempt(f));
    const v99 = 1;
    got.push(attempt(f));
  }
  return got;
}
check(99, lc_99());
// num-mod
function lc_100(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => 7 % v100;
    got.push(attempt(f));
    const v100 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(100, lc_100());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
