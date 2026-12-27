const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError|n1","62":"!ReferenceError|n1|!ReferenceError|n1","63":"!ReferenceError|s{\"x\":1}|!ReferenceError|s{\"x\":1}","64":"!ReferenceError|n3|!ReferenceError|n3","65":"!ReferenceError|btrue|!ReferenceError|btrue","66":"!ReferenceError|bfalse|!ReferenceError|bfalse","67":"!ReferenceError|bfalse|!ReferenceError|bfalse","68":"!ReferenceError|n1|!ReferenceError|n1","69":"!ReferenceError|bfalse|!ReferenceError|bfalse","70":"!ReferenceError|btrue|!ReferenceError|btrue","71":"!ReferenceError|snumber|!ReferenceError|snumber","72":"!ReferenceError|sstring|!ReferenceError|sstring","73":"!ReferenceError|sfunction|!ReferenceError|sfunction","74":"!ReferenceError|sfunction|!ReferenceError|sfunction","75":"!ReferenceError|sobject|!ReferenceError|sobject","76":"!ReferenceError|sfunction|!ReferenceError|sfunction","77":"!ReferenceError|btrue|!ReferenceError|btrue","78":"!ReferenceError|btrue|!ReferenceError|btrue","79":"!ReferenceError|sundefined|!ReferenceError|sundefined","80":"!ReferenceError|n3|!ReferenceError|n3"};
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
// obj-spread
function lc_61(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({ ...v61 }).x;
    got.push(attempt(f));
    const v61 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(61, lc_61());
// obj-keys
function lc_62(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Object.keys(v62).length;
    got.push(attempt(f));
    const v62 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(62, lc_62());
// obj-json
function lc_63(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => JSON.stringify(v63);
    got.push(attempt(f));
    const v63 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(63, lc_63());
// obj-class-field
function lc_64(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v64.Inner(3).x;
    got.push(attempt(f));
    const v64 = { Inner: Point };
    got.push(attempt(f));
  }
  return got;
}
check(64, lc_64());
// obj-eq-self
function lc_65(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v65 === v65;
    got.push(attempt(f));
    const v65 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(65, lc_65());
// obj-eq
function lc_66(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v66 as any) === table;
    got.push(attempt(f));
    const v66 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(66, lc_66());
// obj-eq-null
function lc_67(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v67 as any) === null;
    got.push(attempt(f));
    const v67 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(67, lc_67());
// obj-truthy
function lc_68(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v68 ? 1 : 2);
    got.push(attempt(f));
    const v68 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(68, lc_68());
// obj-not
function lc_69(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => !v69;
    got.push(attempt(f));
    const v69 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(69, lc_69());
// obj-in
function lc_70(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => "x" in v70;
    got.push(attempt(f));
    const v70 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(70, lc_70());
// typeof-num
function lc_71(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v71;
    got.push(attempt(f));
    const v71 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(71, lc_71());
// typeof-str
function lc_72(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v72;
    got.push(attempt(f));
    const v72 = "s";
    got.push(attempt(f));
  }
  return got;
}
check(72, lc_72());
// typeof-fn
function lc_73(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v73;
    got.push(attempt(f));
    const v73 = named;
    got.push(attempt(f));
  }
  return got;
}
check(73, lc_73());
// typeof-arrow
function lc_74(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v74;
    got.push(attempt(f));
    const v74 = () => 1;
    got.push(attempt(f));
  }
  return got;
}
check(74, lc_74());
// typeof-obj
function lc_75(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v75;
    got.push(attempt(f));
    const v75 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(75, lc_75());
// typeof-class
function lc_76(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v76;
    got.push(attempt(f));
    const v76 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(76, lc_76());
// typeof-eq
function lc_77(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v77 === "function";
    got.push(attempt(f));
    const v77 = named;
    got.push(attempt(f));
  }
  return got;
}
check(77, lc_77());
// typeof-eq-num
function lc_78(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v78 === "number";
    got.push(attempt(f));
    const v78 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(78, lc_78());
// typeof-undef
function lc_79(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v79;
    got.push(attempt(f));
    const v79 = undefined;
    got.push(attempt(f));
  }
  return got;
}
check(79, lc_79());
// num-value
function lc_80(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v80;
    got.push(attempt(f));
    const v80 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(80, lc_80());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
