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
class Me_141 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v141 = "x";
        return v141 + 1 + "a" + v141;
      default:
        return v141 + 1 + "a" + v141;
    }
  }
}
const me_141 = new Me_141();
check(141, [attempt(() => me_141.run(1)), attempt(() => me_141.run(0)), attempt(() => me_141.run(1))]);
// str-forin
class Me_142 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v142 = "x";
        return (() => { let n = 0; for (const c of v142) n++; return n; })();
      default:
        return (() => { let n = 0; for (const c of v142) n++; return n; })();
    }
  }
}
const me_142 = new Me_142();
check(142, [attempt(() => me_142.run(1)), attempt(() => me_142.run(0)), attempt(() => me_142.run(1))]);
// str-cmp
class Me_143 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v143 = "x";
        return v143 < "y";
      default:
        return v143 < "y";
    }
  }
}
const me_143 = new Me_143();
check(143, [attempt(() => me_143.run(1)), attempt(() => me_143.run(0)), attempt(() => me_143.run(1))]);
// str-arrkey
class Me_144 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v144 = "1";
        return (pair as any)[v144];
      default:
        return (pair as any)[v144];
    }
  }
}
const me_144 = new Me_144();
check(144, [attempt(() => me_144.run(1)), attempt(() => me_144.run(0)), attempt(() => me_144.run(1))]);
// str-classget
class Me_145 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v145 = "x";
        return (point as any)[v145];
      default:
        return (point as any)[v145];
    }
  }
}
const me_145 = new Me_145();
check(145, [attempt(() => me_145.run(1)), attempt(() => me_145.run(0)), attempt(() => me_145.run(1))]);
// str-classset
class Me_146 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v146 = "x";
        return ((point as any)[v146] = 2);
      default:
        return ((point as any)[v146] = 2);
    }
  }
}
const me_146 = new Me_146();
check(146, [attempt(() => me_146.run(1)), attempt(() => me_146.run(0)), attempt(() => me_146.run(1))]);
// str-localset
class Me_147 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v147 = "x";
        return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
      default:
        return (() => { const o: any = { x: 0 }; o[v147] = 5; return o.x; })();
    }
  }
}
const me_147 = new Me_147();
check(147, [attempt(() => me_147.run(1)), attempt(() => me_147.run(0)), attempt(() => me_147.run(1))]);
// sym-value
class Me_148 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v148 = Symbol.iterator;
        return typeof v148;
      default:
        return typeof v148;
    }
  }
}
const me_148 = new Me_148();
check(148, [attempt(() => me_148.run(1)), attempt(() => me_148.run(0)), attempt(() => me_148.run(1))]);
// sym-key
class Me_149 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v149 = Symbol.iterator;
        return typeof (pair as any)[v149];
      default:
        return typeof (pair as any)[v149];
    }
  }
}
const me_149 = new Me_149();
check(149, [attempt(() => me_149.run(1)), attempt(() => me_149.run(0)), attempt(() => me_149.run(1))]);
// bool-not
class Me_150 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v150 = true;
        return !v150;
      default:
        return !v150;
    }
  }
}
const me_150 = new Me_150();
check(150, [attempt(() => me_150.run(1)), attempt(() => me_150.run(0)), attempt(() => me_150.run(1))]);
// bool-and
class Me_151 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v151 = true;
        return v151 && 1;
      default:
        return v151 && 1;
    }
  }
}
const me_151 = new Me_151();
check(151, [attempt(() => me_151.run(1)), attempt(() => me_151.run(0)), attempt(() => me_151.run(1))]);
// bool-or
class Me_152 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v152 = true;
        return v152 || 1;
      default:
        return v152 || 1;
    }
  }
}
const me_152 = new Me_152();
check(152, [attempt(() => me_152.run(1)), attempt(() => me_152.run(0)), attempt(() => me_152.run(1))]);
// bool-tern
class Me_153 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v153 = true;
        return (v153 ? 1 : 2);
      default:
        return (v153 ? 1 : 2);
    }
  }
}
const me_153 = new Me_153();
check(153, [attempt(() => me_153.run(1)), attempt(() => me_153.run(0)), attempt(() => me_153.run(1))]);
// bool-eq
class Me_154 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v154 = true;
        return v154 === true;
      default:
        return v154 === true;
    }
  }
}
const me_154 = new Me_154();
check(154, [attempt(() => me_154.run(1)), attempt(() => me_154.run(0)), attempt(() => me_154.run(1))]);
// bool-if
class Me_155 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v155 = false;
        return (() => { if (v155) return 1; return 2; })();
      default:
        return (() => { if (v155) return 1; return 2; })();
    }
  }
}
const me_155 = new Me_155();
check(155, [attempt(() => me_155.run(1)), attempt(() => me_155.run(0)), attempt(() => me_155.run(1))]);
// bool-while
class Me_156 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v156 = false;
        return (() => { while (v156) {} return 2; })();
      default:
        return (() => { while (v156) {} return 2; })();
    }
  }
}
const me_156 = new Me_156();
check(156, [attempt(() => me_156.run(1)), attempt(() => me_156.run(0)), attempt(() => me_156.run(1))]);
// null-eq
class Me_157 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v157 = null;
        return v157 === null;
      default:
        return v157 === null;
    }
  }
}
const me_157 = new Me_157();
check(157, [attempt(() => me_157.run(1)), attempt(() => me_157.run(0)), attempt(() => me_157.run(1))]);
// null-coal
class Me_158 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v158 = null;
        return v158 ?? 1;
      default:
        return v158 ?? 1;
    }
  }
}
const me_158 = new Me_158();
check(158, [attempt(() => me_158.run(1)), attempt(() => me_158.run(0)), attempt(() => me_158.run(1))]);
// null-loose
class Me_159 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v159 = null;
        return v159 == undefined;
      default:
        return v159 == undefined;
    }
  }
}
const me_159 = new Me_159();
check(159, [attempt(() => me_159.run(1)), attempt(() => me_159.run(0)), attempt(() => me_159.run(1))]);
// undef-eq
class Me_160 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v160 = undefined;
        return v160 === undefined;
      default:
        return v160 === undefined;
    }
  }
}
const me_160 = new Me_160();
check(160, [attempt(() => me_160.run(1)), attempt(() => me_160.run(0)), attempt(() => me_160.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
