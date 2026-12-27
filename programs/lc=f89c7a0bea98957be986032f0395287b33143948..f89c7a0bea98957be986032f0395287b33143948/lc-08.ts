const want: Record<number, string> = {"141":"!ReferenceError|sx1ax|!ReferenceError|sx1ax","142":"!ReferenceError|n1|!ReferenceError|n1","143":"!ReferenceError|btrue|!ReferenceError|btrue","144":"!ReferenceError|n4|!ReferenceError|n4","145":"!ReferenceError|n2|!ReferenceError|n2","146":"!ReferenceError|n2|!ReferenceError|n2","147":"!ReferenceError|n5|!ReferenceError|n5","148":"!ReferenceError|ssymbol|!ReferenceError|ssymbol","149":"!ReferenceError|sfunction|!ReferenceError|sfunction","150":"!ReferenceError|bfalse|!ReferenceError|bfalse","151":"!ReferenceError|n1|!ReferenceError|n1","152":"!ReferenceError|btrue|!ReferenceError|btrue","153":"!ReferenceError|n1|!ReferenceError|n1","154":"!ReferenceError|btrue|!ReferenceError|btrue","155":"!ReferenceError|n2|!ReferenceError|n2","156":"!ReferenceError|n2|!ReferenceError|n2","157":"!ReferenceError|btrue|!ReferenceError|btrue","158":"!ReferenceError|n1|!ReferenceError|n1","159":"!ReferenceError|btrue|!ReferenceError|btrue","160":"!ReferenceError|btrue|!ReferenceError|btrue"};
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
function lc_141(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v141 + 1 + "a" + v141;
    got.push(attempt(f));
    const v141 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(141, lc_141());
// str-forin
function lc_142(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let n = 0; for (const c of v142) n++; return n; })();
    got.push(attempt(f));
    const v142 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(142, lc_142());
// str-cmp
function lc_143(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v143 < "y";
    got.push(attempt(f));
    const v143 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(143, lc_143());
// str-arrkey
function lc_144(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (pair as any)[v144];
    got.push(attempt(f));
    const v144 = "1";
    got.push(attempt(f));
  }
  return got;
}
check(144, lc_144());
// str-classget
function lc_145(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (point as any)[v145];
    got.push(attempt(f));
    const v145 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(145, lc_145());
// str-classset
function lc_146(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((point as any)[v146] = 2);
    got.push(attempt(f));
    const v146 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(146, lc_146());
// str-localset
function lc_147(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
    got.push(attempt(f));
    const v147 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(147, lc_147());
// sym-value
function lc_148(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v148;
    got.push(attempt(f));
    const v148 = Symbol.iterator;
    got.push(attempt(f));
  }
  return got;
}
check(148, lc_148());
// sym-key
function lc_149(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof (pair as any)[v149];
    got.push(attempt(f));
    const v149 = Symbol.iterator;
    got.push(attempt(f));
  }
  return got;
}
check(149, lc_149());
// bool-not
function lc_150(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => !v150;
    got.push(attempt(f));
    const v150 = true;
    got.push(attempt(f));
  }
  return got;
}
check(150, lc_150());
// bool-and
function lc_151(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v151 && 1;
    got.push(attempt(f));
    const v151 = true;
    got.push(attempt(f));
  }
  return got;
}
check(151, lc_151());
// bool-or
function lc_152(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v152 || 1;
    got.push(attempt(f));
    const v152 = true;
    got.push(attempt(f));
  }
  return got;
}
check(152, lc_152());
// bool-tern
function lc_153(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v153 ? 1 : 2);
    got.push(attempt(f));
    const v153 = true;
    got.push(attempt(f));
  }
  return got;
}
check(153, lc_153());
// bool-eq
function lc_154(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v154 === true;
    got.push(attempt(f));
    const v154 = true;
    got.push(attempt(f));
  }
  return got;
}
check(154, lc_154());
// bool-if
function lc_155(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v155) return 1; return 2; })();
    got.push(attempt(f));
    const v155 = false;
    got.push(attempt(f));
  }
  return got;
}
check(155, lc_155());
// bool-while
function lc_156(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { while (v156) {} return 2; })();
    got.push(attempt(f));
    const v156 = false;
    got.push(attempt(f));
  }
  return got;
}
check(156, lc_156());
// null-eq
function lc_157(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v157 === null;
    got.push(attempt(f));
    const v157 = null;
    got.push(attempt(f));
  }
  return got;
}
check(157, lc_157());
// null-coal
function lc_158(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v158 ?? 1;
    got.push(attempt(f));
    const v158 = null;
    got.push(attempt(f));
  }
  return got;
}
check(158, lc_158());
// null-loose
function lc_159(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v159 == undefined;
    got.push(attempt(f));
    const v159 = null;
    got.push(attempt(f));
  }
  return got;
}
check(159, lc_159());
// undef-eq
function lc_160(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v160 === undefined;
    got.push(attempt(f));
    const v160 = undefined;
    got.push(attempt(f));
  }
  return got;
}
check(160, lc_160());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
