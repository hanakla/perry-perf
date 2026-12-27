const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError|n15","102":"!ReferenceError|n3|!ReferenceError|n3","103":"!ReferenceError|n3|!ReferenceError|n3","104":"!ReferenceError|n3|!ReferenceError|n3","105":"!ReferenceError|s3.0|!ReferenceError|s3.0","106":"!ReferenceError|n3|!ReferenceError|n3","107":"!ReferenceError|s3|!ReferenceError|s3","108":"!ReferenceError|btrue|!ReferenceError|btrue","109":"!ReferenceError|n3|!ReferenceError|n3","110":"!ReferenceError|n1|!ReferenceError|n1","111":"!ReferenceError|n1|!ReferenceError|n1","112":"!ReferenceError|n2|!ReferenceError|n2","113":"!ReferenceError|n9|!ReferenceError|n9","114":"!ReferenceError|n3|!ReferenceError|n3","115":"!ReferenceError|n3|!ReferenceError|n3","116":"!ReferenceError|n8|!ReferenceError|n8","117":"!ReferenceError|sx|!ReferenceError|sx","118":"!ReferenceError|sxb|!ReferenceError|sxb","119":"!ReferenceError|sbx|!ReferenceError|sbx","120":"!ReferenceError|snx|!ReferenceError|snx"};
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
function lc_101(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Math.imul(v101, 5);
    got.push(attempt(f));
    const v101 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(101, lc_101());
// num-math
function lc_102(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Math.max(v102, 1);
    got.push(attempt(f));
    const v102 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(102, lc_102());
// num-floor
function lc_103(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Math.floor(v103);
    got.push(attempt(f));
    const v103 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(103, lc_103());
// num-abs
function lc_104(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Math.abs(v104);
    got.push(attempt(f));
    const v104 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(104, lc_104());
// num-tofixed
function lc_105(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v105.toFixed(1);
    got.push(attempt(f));
    const v105 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(105, lc_105());
// num-number
function lc_106(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Number(v106);
    got.push(attempt(f));
    const v106 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(106, lc_106());
// num-string
function lc_107(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => String(v107);
    got.push(attempt(f));
    const v107 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(107, lc_107());
// num-isint
function lc_108(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Number.isInteger(v108);
    got.push(attempt(f));
    const v108 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(108, lc_108());
// num-loop
function lc_109(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
    got.push(attempt(f));
    const v109 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(109, lc_109());
// num-switch
function lc_110(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
    got.push(attempt(f));
    const v110 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(110, lc_110());
// num-switch2
function lc_111(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
    got.push(attempt(f));
    const v111 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(111, lc_111());
// num-u8
function lc_112(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => bytes[v112];
    got.push(attempt(f));
    const v112 = 1;
    got.push(attempt(f));
  }
  return got;
}
check(112, lc_112());
// num-u8set
function lc_113(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (bytes[v113] = 9);
    got.push(attempt(f));
    const v113 = 1;
    got.push(attempt(f));
  }
  return got;
}
check(113, lc_113());
// num-newarr
function lc_114(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new Array(v114).length;
    got.push(attempt(f));
    const v114 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(114, lc_114());
// num-newu8
function lc_115(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new Uint8Array(v115).length;
    got.push(attempt(f));
    const v115 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(115, lc_115());
// num-pow
function lc_116(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => 2 ** v116;
    got.push(attempt(f));
    const v116 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(116, lc_116());
// str-value
function lc_117(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v117;
    got.push(attempt(f));
    const v117 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(117, lc_117());
// str-add
function lc_118(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v118 + "b";
    got.push(attempt(f));
    const v118 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(118, lc_118());
// str-addl
function lc_119(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => "b" + v119;
    got.push(attempt(f));
    const v119 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(119, lc_119());
// str-tpl
function lc_120(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => `n${v120}`;
    got.push(attempt(f));
    const v120 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(120, lc_120());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
