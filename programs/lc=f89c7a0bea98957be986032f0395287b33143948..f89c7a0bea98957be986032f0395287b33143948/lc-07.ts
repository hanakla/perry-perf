const want: Record<number, string> = {"121":"!ReferenceError|n1|!ReferenceError|n1","122":"!ReferenceError|btrue|!ReferenceError|btrue","123":"!ReferenceError|btrue|!ReferenceError|btrue","124":"!ReferenceError|n1|!ReferenceError|n1","125":"!ReferenceError|n1|!ReferenceError|n1","126":"!ReferenceError|n1|!ReferenceError|n1","127":"!ReferenceError|n1|!ReferenceError|n2","128":"!ReferenceError|n4|!ReferenceError|n5","129":"!ReferenceError|btrue|!ReferenceError|btrue","130":"!ReferenceError|btrue|!ReferenceError|btrue","131":"!ReferenceError|n7|!ReferenceError|n7","132":"!ReferenceError|n5|!ReferenceError|n5","133":"!ReferenceError|s{\"x\":1}|!ReferenceError|s{\"x\":1}","134":"!ReferenceError|snumber|!ReferenceError|snumber","135":"!ReferenceError|n120|!ReferenceError|n120","136":"!ReferenceError|sx|!ReferenceError|sx","137":"!ReferenceError|sX|!ReferenceError|sX","138":"!ReferenceError|n2|!ReferenceError|n2","139":"!ReferenceError|btrue|!ReferenceError|btrue","140":"!ReferenceError|snumber|!ReferenceError|snumber"};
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
// str-length
function lc_121(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v121.length;
    got.push(attempt(f));
    const v121 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(121, lc_121());
// str-eq
function lc_122(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v122 === "x";
    got.push(attempt(f));
    const v122 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(122, lc_122());
// str-ne
function lc_123(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v123 as string) !== "y";
    got.push(attempt(f));
    const v123 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(123, lc_123());
// str-get
function lc_124(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (rec as any)[v124];
    got.push(attempt(f));
    const v124 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(124, lc_124());
// str-set
function lc_125(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v125] = 1);
    got.push(attempt(f));
    const v125 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(125, lc_125());
// str-set-new
function lc_126(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (({} as any)[v126] = 1);
    got.push(attempt(f));
    const v126 = "w";
    got.push(attempt(f));
  }
  return got;
}
check(126, lc_126());
// str-update
function lc_127(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (rec as any)[v127]++;
    got.push(attempt(f));
    const v127 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(127, lc_127());
// str-compound
function lc_128(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v128] += 1);
    got.push(attempt(f));
    const v128 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(128, lc_128());
// str-delete
function lc_129(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => delete (rec as any)[v129];
    got.push(attempt(f));
    const v129 = "nope";
    got.push(attempt(f));
  }
  return got;
}
check(129, lc_129());
// str-in
function lc_130(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v130 in rec;
    got.push(attempt(f));
    const v130 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(130, lc_130());
// str-callkey
function lc_131(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (table as any)[v131](3, 4);
    got.push(attempt(f));
    const v131 = "add";
    got.push(attempt(f));
  }
  return got;
}
check(131, lc_131());
// str-optkey
function lc_132(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (rec as any)?.[v132];
    got.push(attempt(f));
    const v132 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(132, lc_132());
// str-literal-key
function lc_133(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => JSON.stringify({ [v133]: 1 });
    got.push(attempt(f));
    const v133 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(133, lc_133());
// str-pattern-key
function lc_134(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const { [v134]: q } = rec as any; return typeof q; })();
    got.push(attempt(f));
    const v134 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(134, lc_134());
// str-charcode
function lc_135(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v135.charCodeAt(0);
    got.push(attempt(f));
    const v135 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(135, lc_135());
// str-index
function lc_136(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v136[0];
    got.push(attempt(f));
    const v136 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(136, lc_136());
// str-upper
function lc_137(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v137.toUpperCase();
    got.push(attempt(f));
    const v137 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(137, lc_137());
// str-spread
function lc_138(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [...v138].length;
    got.push(attempt(f));
    const v138 = "xy";
    got.push(attempt(f));
  }
  return got;
}
check(138, lc_138());
// str-hasown
function lc_139(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Object.hasOwn(rec, v139);
    got.push(attempt(f));
    const v139 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(139, lc_139());
// str-reflect
function lc_140(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof Reflect.get(rec, v140);
    got.push(attempt(f));
    const v140 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(140, lc_140());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
