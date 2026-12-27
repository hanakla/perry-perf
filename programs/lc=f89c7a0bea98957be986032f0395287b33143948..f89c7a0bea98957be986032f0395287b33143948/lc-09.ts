const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError|n2","162":"!ReferenceError|n1|!ReferenceError|n1","163":"!ReferenceError|btrue|!ReferenceError|btrue","164":"!ReferenceError|uundefined|!ReferenceError|uundefined","165":"!ReferenceError|n10|!ReferenceError|n10","166":"!ReferenceError|n30|!ReferenceError|n30","167":"!ReferenceError|n3|!ReferenceError|n3","168":"!ReferenceError|n5|!ReferenceError|n5","169":"!ReferenceError|n4|!ReferenceError|n4","170":"!ReferenceError|n30|!ReferenceError|n30","171":"!ReferenceError|n3|!ReferenceError|n3","172":"!ReferenceError|s11,21,31|!ReferenceError|s11,21,31","173":"!ReferenceError|n60|!ReferenceError|n60","174":"!ReferenceError|n60|!ReferenceError|n60","175":"!ReferenceError|n60|!ReferenceError|n60","176":"!ReferenceError|n30|!ReferenceError|n30","177":"!ReferenceError|btrue|!ReferenceError|btrue","178":"!ReferenceError|n20|!ReferenceError|n20","179":"!ReferenceError|n3|!ReferenceError|n3","180":"!ReferenceError|btrue|!ReferenceError|btrue"};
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
// undef-if
function lc_161(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v161) return 1; return 2; })();
    got.push(attempt(f));
    const v161 = undefined;
    got.push(attempt(f));
  }
  return got;
}
check(161, lc_161());
// undef-coal
function lc_162(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v162 ?? 1;
    got.push(attempt(f));
    const v162 = undefined;
    got.push(attempt(f));
  }
  return got;
}
check(162, lc_162());
// undef-not
function lc_163(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => !v163;
    got.push(attempt(f));
    const v163 = undefined;
    got.push(attempt(f));
  }
  return got;
}
check(163, lc_163());
// null-opt
function lc_164(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v164?.x;
    got.push(attempt(f));
    const v164 = null as any;
    got.push(attempt(f));
  }
  return got;
}
check(164, lc_164());
// arr-0
function lc_165(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v165[0];
    got.push(attempt(f));
    const v165 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(165, lc_165());
// arr-2
function lc_166(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v166[2];
    got.push(attempt(f));
    const v166 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(166, lc_166());
// arr-length
function lc_167(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v167.length;
    got.push(attempt(f));
    const v167 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(167, lc_167());
// arr-set
function lc_168(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v168[1] = 5);
    got.push(attempt(f));
    const v168 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(168, lc_168());
// arr-push
function lc_169(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v169.push(4);
    got.push(attempt(f));
    const v169 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(169, lc_169());
// arr-pop
function lc_170(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v170.pop();
    got.push(attempt(f));
    const v170 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(170, lc_170());
// arr-spread
function lc_171(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [...v171].length;
    got.push(attempt(f));
    const v171 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(171, lc_171());
// arr-map
function lc_172(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v172.map((x) => x + 1).join();
    got.push(attempt(f));
    const v172 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(172, lc_172());
// arr-foreach
function lc_173(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
    got.push(attempt(f));
    const v173 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(173, lc_173());
// arr-forof
function lc_174(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (const x of v174) s += x; return s; })();
    got.push(attempt(f));
    const v174 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(174, lc_174());
// arr-for
function lc_175(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
    got.push(attempt(f));
    const v175 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(175, lc_175());
// arr-destruct
function lc_176(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const [a, b] = v176; return a + b; })();
    got.push(attempt(f));
    const v176 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(176, lc_176());
// arr-includes
function lc_177(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v177.includes(20);
    got.push(attempt(f));
    const v177 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(177, lc_177());
// arr-var-index
function lc_178(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v178[one[0]];
    got.push(attempt(f));
    const v178 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(178, lc_178());
// arr-2d
function lc_179(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v179[1][0];
    got.push(attempt(f));
    const v179 = [[1, 2], [3, 4]];
    got.push(attempt(f));
  }
  return got;
}
check(179, lc_179());
// arr-isarray
function lc_180(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Array.isArray(v180);
    got.push(attempt(f));
    const v180 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(180, lc_180());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
