import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"161":"!ReferenceError|n2|!ReferenceError","162":"!ReferenceError|n1|!ReferenceError","163":"!ReferenceError|btrue|!ReferenceError","164":"!ReferenceError|uundefined|!ReferenceError","165":"!ReferenceError|n10|!ReferenceError","166":"!ReferenceError|n30|!ReferenceError","167":"!ReferenceError|n3|!ReferenceError","168":"!ReferenceError|n5|!ReferenceError","169":"!ReferenceError|n4|!ReferenceError","170":"!ReferenceError|n30|!ReferenceError","171":"!ReferenceError|n3|!ReferenceError","172":"!ReferenceError|s11,21,31|!ReferenceError","173":"!ReferenceError|n60|!ReferenceError","174":"!ReferenceError|n60|!ReferenceError","175":"!ReferenceError|n60|!ReferenceError","176":"!ReferenceError|n30|!ReferenceError","177":"!ReferenceError|btrue|!ReferenceError","178":"!ReferenceError|n20|!ReferenceError","179":"!ReferenceError|n3|!ReferenceError","180":"!ReferenceError|btrue|!ReferenceError"};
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
// undef-if
class Me_161 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v161 = undefined;
        return (() => { if (v161) return 1; return 2; })();
      default:
        return (() => { if (v161) return 1; return 2; })();
    }
  }
}
const me_161 = new Me_161();
check(161, [attempt(() => me_161.run(1)), attempt(() => me_161.run(0)), attempt(() => me_161.run(1))]);
// undef-coal
class Me_162 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v162 = undefined;
        return v162 ?? 1;
      default:
        return v162 ?? 1;
    }
  }
}
const me_162 = new Me_162();
check(162, [attempt(() => me_162.run(1)), attempt(() => me_162.run(0)), attempt(() => me_162.run(1))]);
// undef-not
class Me_163 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v163 = undefined;
        return !v163;
      default:
        return !v163;
    }
  }
}
const me_163 = new Me_163();
check(163, [attempt(() => me_163.run(1)), attempt(() => me_163.run(0)), attempt(() => me_163.run(1))]);
// null-opt
class Me_164 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v164 = null as any;
        return v164?.x;
      default:
        return v164?.x;
    }
  }
}
const me_164 = new Me_164();
check(164, [attempt(() => me_164.run(1)), attempt(() => me_164.run(0)), attempt(() => me_164.run(1))]);
// arr-0
class Me_165 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v165 = [10, 20, 30];
        return v165[0];
      default:
        return v165[0];
    }
  }
}
const me_165 = new Me_165();
check(165, [attempt(() => me_165.run(1)), attempt(() => me_165.run(0)), attempt(() => me_165.run(1))]);
// arr-2
class Me_166 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v166 = [10, 20, 30];
        return v166[2];
      default:
        return v166[2];
    }
  }
}
const me_166 = new Me_166();
check(166, [attempt(() => me_166.run(1)), attempt(() => me_166.run(0)), attempt(() => me_166.run(1))]);
// arr-length
class Me_167 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v167 = [10, 20, 30];
        return v167.length;
      default:
        return v167.length;
    }
  }
}
const me_167 = new Me_167();
check(167, [attempt(() => me_167.run(1)), attempt(() => me_167.run(0)), attempt(() => me_167.run(1))]);
// arr-set
class Me_168 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v168 = [10, 20, 30];
        return (v168[1] = 5);
      default:
        return (v168[1] = 5);
    }
  }
}
const me_168 = new Me_168();
check(168, [attempt(() => me_168.run(1)), attempt(() => me_168.run(0)), attempt(() => me_168.run(1))]);
// arr-push
class Me_169 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v169 = [10, 20, 30];
        return v169.push(4);
      default:
        return v169.push(4);
    }
  }
}
const me_169 = new Me_169();
check(169, [attempt(() => me_169.run(1)), attempt(() => me_169.run(0)), attempt(() => me_169.run(1))]);
// arr-pop
class Me_170 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v170 = [10, 20, 30];
        return v170.pop();
      default:
        return v170.pop();
    }
  }
}
const me_170 = new Me_170();
check(170, [attempt(() => me_170.run(1)), attempt(() => me_170.run(0)), attempt(() => me_170.run(1))]);
// arr-spread
class Me_171 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v171 = [10, 20, 30];
        return [...v171].length;
      default:
        return [...v171].length;
    }
  }
}
const me_171 = new Me_171();
check(171, [attempt(() => me_171.run(1)), attempt(() => me_171.run(0)), attempt(() => me_171.run(1))]);
// arr-map
class Me_172 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v172 = [10, 20, 30];
        return v172.map((x) => x + 1).join();
      default:
        return v172.map((x) => x + 1).join();
    }
  }
}
const me_172 = new Me_172();
check(172, [attempt(() => me_172.run(1)), attempt(() => me_172.run(0)), attempt(() => me_172.run(1))]);
// arr-foreach
class Me_173 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v173 = [10, 20, 30];
        return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
      default:
        return (() => { let s = 0; v173.forEach((x) => { s += x; }); return s; })();
    }
  }
}
const me_173 = new Me_173();
check(173, [attempt(() => me_173.run(1)), attempt(() => me_173.run(0)), attempt(() => me_173.run(1))]);
// arr-forof
class Me_174 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v174 = [10, 20, 30];
        return (() => { let s = 0; for (const x of v174) s += x; return s; })();
      default:
        return (() => { let s = 0; for (const x of v174) s += x; return s; })();
    }
  }
}
const me_174 = new Me_174();
check(174, [attempt(() => me_174.run(1)), attempt(() => me_174.run(0)), attempt(() => me_174.run(1))]);
// arr-for
class Me_175 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v175 = [10, 20, 30];
        return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
      default:
        return (() => { let s = 0; for (let i = 0; i < v175.length; i++) s += v175[i]; return s; })();
    }
  }
}
const me_175 = new Me_175();
check(175, [attempt(() => me_175.run(1)), attempt(() => me_175.run(0)), attempt(() => me_175.run(1))]);
// arr-destruct
class Me_176 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v176 = [10, 20, 30];
        return (() => { const [a, b] = v176; return a + b; })();
      default:
        return (() => { const [a, b] = v176; return a + b; })();
    }
  }
}
const me_176 = new Me_176();
check(176, [attempt(() => me_176.run(1)), attempt(() => me_176.run(0)), attempt(() => me_176.run(1))]);
// arr-includes
class Me_177 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v177 = [10, 20, 30];
        return v177.includes(20);
      default:
        return v177.includes(20);
    }
  }
}
const me_177 = new Me_177();
check(177, [attempt(() => me_177.run(1)), attempt(() => me_177.run(0)), attempt(() => me_177.run(1))]);
// arr-var-index
class Me_178 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v178 = [10, 20, 30];
        return v178[one[0]];
      default:
        return v178[one[0]];
    }
  }
}
const me_178 = new Me_178();
check(178, [attempt(() => me_178.run(1)), attempt(() => me_178.run(0)), attempt(() => me_178.run(1))]);
// arr-2d
class Me_179 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v179 = [[1, 2], [3, 4]];
        return v179[1][0];
      default:
        return v179[1][0];
    }
  }
}
const me_179 = new Me_179();
check(179, [attempt(() => me_179.run(1)), attempt(() => me_179.run(0)), attempt(() => me_179.run(1))]);
// arr-isarray
class Me_180 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v180 = [10, 20, 30];
        return Array.isArray(v180);
      default:
        return Array.isArray(v180);
    }
  }
}
const me_180 = new Me_180();
check(180, [attempt(() => me_180.run(1)), attempt(() => me_180.run(0)), attempt(() => me_180.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
