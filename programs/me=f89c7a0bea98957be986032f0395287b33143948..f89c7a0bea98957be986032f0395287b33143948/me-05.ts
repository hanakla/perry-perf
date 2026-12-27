import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"81":"!ReferenceError|n4|!ReferenceError","82":"!ReferenceError|n6|!ReferenceError","83":"!ReferenceError|n3|!ReferenceError","84":"!ReferenceError|n1|!ReferenceError","85":"!ReferenceError|n8|!ReferenceError","86":"!ReferenceError|btrue|!ReferenceError","87":"!ReferenceError|bfalse|!ReferenceError","88":"!ReferenceError|btrue|!ReferenceError","89":"!ReferenceError|n-3|!ReferenceError","90":"!ReferenceError|n-4|!ReferenceError","91":"!ReferenceError|sn3|!ReferenceError","92":"!ReferenceError|n1|!ReferenceError","93":"!ReferenceError|n1|!ReferenceError","94":"!ReferenceError|btrue|!ReferenceError","95":"!ReferenceError|n0|!ReferenceError","96":"!ReferenceError|n0|!ReferenceError","97":"!ReferenceError|n3.5|!ReferenceError","98":"!ReferenceError|n4|!ReferenceError","99":"!ReferenceError|n5|!ReferenceError","100":"!ReferenceError|n1|!ReferenceError"};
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
// num-add
class Me_81 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v81 = 3;
        return v81 + 1;
      default:
        return v81 + 1;
    }
  }
}
const me_81 = new Me_81();
check(81, [attempt(() => me_81.run(1)), attempt(() => me_81.run(0)), attempt(() => me_81.run(1))]);
// num-mul
class Me_82 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v82 = 3;
        return v82 * 2;
      default:
        return v82 * 2;
    }
  }
}
const me_82 = new Me_82();
check(82, [attempt(() => me_82.run(1)), attempt(() => me_82.run(0)), attempt(() => me_82.run(1))]);
// num-or0
class Me_83 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v83 = 3;
        return v83 | 0;
      default:
        return v83 | 0;
    }
  }
}
const me_83 = new Me_83();
check(83, [attempt(() => me_83.run(1)), attempt(() => me_83.run(0)), attempt(() => me_83.run(1))]);
// num-and
class Me_84 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v84 = 3;
        return v84 & 1;
      default:
        return v84 & 1;
    }
  }
}
const me_84 = new Me_84();
check(84, [attempt(() => me_84.run(1)), attempt(() => me_84.run(0)), attempt(() => me_84.run(1))]);
// num-shift
class Me_85 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v85 = 3;
        return 1 << v85;
      default:
        return 1 << v85;
    }
  }
}
const me_85 = new Me_85();
check(85, [attempt(() => me_85.run(1)), attempt(() => me_85.run(0)), attempt(() => me_85.run(1))]);
// num-eq
class Me_86 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v86 = 3;
        return v86 === 3;
      default:
        return v86 === 3;
    }
  }
}
const me_86 = new Me_86();
check(86, [attempt(() => me_86.run(1)), attempt(() => me_86.run(0)), attempt(() => me_86.run(1))]);
// num-ne
class Me_87 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v87 = 3;
        return v87 !== 3;
      default:
        return v87 !== 3;
    }
  }
}
const me_87 = new Me_87();
check(87, [attempt(() => me_87.run(1)), attempt(() => me_87.run(0)), attempt(() => me_87.run(1))]);
// num-lt
class Me_88 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v88 = 3;
        return v88 < 4;
      default:
        return v88 < 4;
    }
  }
}
const me_88 = new Me_88();
check(88, [attempt(() => me_88.run(1)), attempt(() => me_88.run(0)), attempt(() => me_88.run(1))]);
// num-neg
class Me_89 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v89 = 3;
        return -v89;
      default:
        return -v89;
    }
  }
}
const me_89 = new Me_89();
check(89, [attempt(() => me_89.run(1)), attempt(() => me_89.run(0)), attempt(() => me_89.run(1))]);
// num-not
class Me_90 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v90 = 3;
        return ~v90;
      default:
        return ~v90;
    }
  }
}
const me_90 = new Me_90();
check(90, [attempt(() => me_90.run(1)), attempt(() => me_90.run(0)), attempt(() => me_90.run(1))]);
// num-tpl
class Me_91 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v91 = 3;
        return `n${v91}`;
      default:
        return `n${v91}`;
    }
  }
}
const me_91 = new Me_91();
check(91, [attempt(() => me_91.run(1)), attempt(() => me_91.run(0)), attempt(() => me_91.run(1))]);
// num-if
class Me_92 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v92 = 3;
        return (() => { if (v92) return 1; return 2; })();
      default:
        return (() => { if (v92) return 1; return 2; })();
    }
  }
}
const me_92 = new Me_92();
check(92, [attempt(() => me_92.run(1)), attempt(() => me_92.run(0)), attempt(() => me_92.run(1))]);
// num-ifcmp
class Me_93 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v93 = 3;
        return (() => { if (v93 === 3) return 1; return 2; })();
      default:
        return (() => { if (v93 === 3) return 1; return 2; })();
    }
  }
}
const me_93 = new Me_93();
check(93, [attempt(() => me_93.run(1)), attempt(() => me_93.run(0)), attempt(() => me_93.run(1))]);
// num-self
class Me_94 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v94 = 3;
        return v94 === v94;
      default:
        return v94 === v94;
    }
  }
}
const me_94 = new Me_94();
check(94, [attempt(() => me_94.run(1)), attempt(() => me_94.run(0)), attempt(() => me_94.run(1))]);
// num-sub-self
class Me_95 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v95 = 3;
        return v95 - v95;
      default:
        return v95 - v95;
    }
  }
}
const me_95 = new Me_95();
check(95, [attempt(() => me_95.run(1)), attempt(() => me_95.run(0)), attempt(() => me_95.run(1))]);
// num-mul0
class Me_96 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v96 = 3;
        return v96 * 0;
      default:
        return v96 * 0;
    }
  }
}
const me_96 = new Me_96();
check(96, [attempt(() => me_96.run(1)), attempt(() => me_96.run(0)), attempt(() => me_96.run(1))]);
// num-float
class Me_97 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v97 = 2.5;
        return v97 + 1;
      default:
        return v97 + 1;
    }
  }
}
const me_97 = new Me_97();
check(97, [attempt(() => me_97.run(1)), attempt(() => me_97.run(0)), attempt(() => me_97.run(1))]);
// num-index
class Me_98 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v98 = 1;
        return pair[v98];
      default:
        return pair[v98];
    }
  }
}
const me_98 = new Me_98();
check(98, [attempt(() => me_98.run(1)), attempt(() => me_98.run(0)), attempt(() => me_98.run(1))]);
// num-index-set
class Me_99 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v99 = 1;
        return (scratch[v99] = 5);
      default:
        return (scratch[v99] = 5);
    }
  }
}
const me_99 = new Me_99();
check(99, [attempt(() => me_99.run(1)), attempt(() => me_99.run(0)), attempt(() => me_99.run(1))]);
// num-mod
class Me_100 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v100 = 3;
        return 7 % v100;
      default:
        return 7 % v100;
    }
  }
}
const me_100 = new Me_100();
check(100, [attempt(() => me_100.run(1)), attempt(() => me_100.run(0)), attempt(() => me_100.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
