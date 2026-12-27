import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"101":"!ReferenceError|n15|!ReferenceError","102":"!ReferenceError|n3|!ReferenceError","103":"!ReferenceError|n3|!ReferenceError","104":"!ReferenceError|n3|!ReferenceError","105":"!ReferenceError|s3.0|!ReferenceError","106":"!ReferenceError|n3|!ReferenceError","107":"!ReferenceError|s3|!ReferenceError","108":"!ReferenceError|btrue|!ReferenceError","109":"!ReferenceError|n3|!ReferenceError","110":"!ReferenceError|n1|!ReferenceError","111":"!ReferenceError|n1|!ReferenceError","112":"!ReferenceError|n2|!ReferenceError","113":"!ReferenceError|n9|!ReferenceError","114":"!ReferenceError|n3|!ReferenceError","115":"!ReferenceError|n3|!ReferenceError","116":"!ReferenceError|n8|!ReferenceError","117":"!ReferenceError|sx|!ReferenceError","118":"!ReferenceError|sxb|!ReferenceError","119":"!ReferenceError|sbx|!ReferenceError","120":"!ReferenceError|snx|!ReferenceError"};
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
// num-imul
class Me_101 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v101 = 3;
        return Math.imul(v101, 5);
      default:
        return Math.imul(v101, 5);
    }
  }
}
const me_101 = new Me_101();
check(101, [attempt(() => me_101.run(1)), attempt(() => me_101.run(0)), attempt(() => me_101.run(1))]);
// num-math
class Me_102 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v102 = 3;
        return Math.max(v102, 1);
      default:
        return Math.max(v102, 1);
    }
  }
}
const me_102 = new Me_102();
check(102, [attempt(() => me_102.run(1)), attempt(() => me_102.run(0)), attempt(() => me_102.run(1))]);
// num-floor
class Me_103 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v103 = 3;
        return Math.floor(v103);
      default:
        return Math.floor(v103);
    }
  }
}
const me_103 = new Me_103();
check(103, [attempt(() => me_103.run(1)), attempt(() => me_103.run(0)), attempt(() => me_103.run(1))]);
// num-abs
class Me_104 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v104 = 3;
        return Math.abs(v104);
      default:
        return Math.abs(v104);
    }
  }
}
const me_104 = new Me_104();
check(104, [attempt(() => me_104.run(1)), attempt(() => me_104.run(0)), attempt(() => me_104.run(1))]);
// num-tofixed
class Me_105 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v105 = 3;
        return v105.toFixed(1);
      default:
        return v105.toFixed(1);
    }
  }
}
const me_105 = new Me_105();
check(105, [attempt(() => me_105.run(1)), attempt(() => me_105.run(0)), attempt(() => me_105.run(1))]);
// num-number
class Me_106 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v106 = 3;
        return Number(v106);
      default:
        return Number(v106);
    }
  }
}
const me_106 = new Me_106();
check(106, [attempt(() => me_106.run(1)), attempt(() => me_106.run(0)), attempt(() => me_106.run(1))]);
// num-string
class Me_107 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v107 = 3;
        return String(v107);
      default:
        return String(v107);
    }
  }
}
const me_107 = new Me_107();
check(107, [attempt(() => me_107.run(1)), attempt(() => me_107.run(0)), attempt(() => me_107.run(1))]);
// num-isint
class Me_108 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v108 = 3;
        return Number.isInteger(v108);
      default:
        return Number.isInteger(v108);
    }
  }
}
const me_108 = new Me_108();
check(108, [attempt(() => me_108.run(1)), attempt(() => me_108.run(0)), attempt(() => me_108.run(1))]);
// num-loop
class Me_109 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v109 = 3;
        return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
      default:
        return (() => { let s = 0; for (let i = 0; i < v109; i++) s += i; return s; })();
    }
  }
}
const me_109 = new Me_109();
check(109, [attempt(() => me_109.run(1)), attempt(() => me_109.run(0)), attempt(() => me_109.run(1))]);
// num-switch
class Me_110 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v110 = 3;
        return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
      default:
        return (() => { switch (3 as number) { case v110: return 1; default: return 2; } })();
    }
  }
}
const me_110 = new Me_110();
check(110, [attempt(() => me_110.run(1)), attempt(() => me_110.run(0)), attempt(() => me_110.run(1))]);
// num-switch2
class Me_111 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v111 = 3;
        return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
      default:
        return (() => { switch (v111 as number) { case 3: return 1; default: return 2; } })();
    }
  }
}
const me_111 = new Me_111();
check(111, [attempt(() => me_111.run(1)), attempt(() => me_111.run(0)), attempt(() => me_111.run(1))]);
// num-u8
class Me_112 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v112 = 1;
        return bytes[v112];
      default:
        return bytes[v112];
    }
  }
}
const me_112 = new Me_112();
check(112, [attempt(() => me_112.run(1)), attempt(() => me_112.run(0)), attempt(() => me_112.run(1))]);
// num-u8set
class Me_113 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v113 = 1;
        return (bytes[v113] = 9);
      default:
        return (bytes[v113] = 9);
    }
  }
}
const me_113 = new Me_113();
check(113, [attempt(() => me_113.run(1)), attempt(() => me_113.run(0)), attempt(() => me_113.run(1))]);
// num-newarr
class Me_114 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v114 = 3;
        return new Array(v114).length;
      default:
        return new Array(v114).length;
    }
  }
}
const me_114 = new Me_114();
check(114, [attempt(() => me_114.run(1)), attempt(() => me_114.run(0)), attempt(() => me_114.run(1))]);
// num-newu8
class Me_115 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v115 = 3;
        return new Uint8Array(v115).length;
      default:
        return new Uint8Array(v115).length;
    }
  }
}
const me_115 = new Me_115();
check(115, [attempt(() => me_115.run(1)), attempt(() => me_115.run(0)), attempt(() => me_115.run(1))]);
// num-pow
class Me_116 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v116 = 3;
        return 2 ** v116;
      default:
        return 2 ** v116;
    }
  }
}
const me_116 = new Me_116();
check(116, [attempt(() => me_116.run(1)), attempt(() => me_116.run(0)), attempt(() => me_116.run(1))]);
// str-value
class Me_117 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v117 = "x";
        return v117;
      default:
        return v117;
    }
  }
}
const me_117 = new Me_117();
check(117, [attempt(() => me_117.run(1)), attempt(() => me_117.run(0)), attempt(() => me_117.run(1))]);
// str-add
class Me_118 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v118 = "x";
        return v118 + "b";
      default:
        return v118 + "b";
    }
  }
}
const me_118 = new Me_118();
check(118, [attempt(() => me_118.run(1)), attempt(() => me_118.run(0)), attempt(() => me_118.run(1))]);
// str-addl
class Me_119 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v119 = "x";
        return "b" + v119;
      default:
        return "b" + v119;
    }
  }
}
const me_119 = new Me_119();
check(119, [attempt(() => me_119.run(1)), attempt(() => me_119.run(0)), attempt(() => me_119.run(1))]);
// str-tpl
class Me_120 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v120 = "x";
        return `n${v120}`;
      default:
        return `n${v120}`;
    }
  }
}
const me_120 = new Me_120();
check(120, [attempt(() => me_120.run(1)), attempt(() => me_120.run(0)), attempt(() => me_120.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
