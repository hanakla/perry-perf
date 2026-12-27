import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError","182":"!ReferenceError|n30|!ReferenceError","183":"!ReferenceError|n7|!ReferenceError","184":"!ReferenceError|n2|!ReferenceError","185":"!ReferenceError|n0|!ReferenceError","186":"!ReferenceError|sb|!ReferenceError","187":"!ReferenceError|n1|!ReferenceError","188":"!ReferenceError|n2|!ReferenceError","189":"!ReferenceError|n7|!ReferenceError","190":"!ReferenceError|n2|!ReferenceError","191":"!ReferenceError|n0|!ReferenceError","192":"!ReferenceError|n2|!ReferenceError","193":"!ReferenceError|n2|!ReferenceError","194":"!ReferenceError|n1|!ReferenceError","195":"!ReferenceError|btrue|!ReferenceError","196":"!ReferenceError|n3|!ReferenceError","197":"!ReferenceError|n3|!ReferenceError","198":"!ReferenceError|n1|!ReferenceError","199":"!ReferenceError|btrue|!ReferenceError","200":"!ReferenceError|n2|!ReferenceError"};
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
// arr-join
class Me_181 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v181 = [10, 20, 30];
        return v181.join("-");
      default:
        return v181.join("-");
    }
  }
}
const me_181 = new Me_181();
check(181, [attempt(() => me_181.run(1)), attempt(() => me_181.run(0)), attempt(() => me_181.run(1))]);
// arr-mathmax
class Me_182 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v182 = [10, 20, 30];
        return Math.max(...v182);
      default:
        return Math.max(...v182);
    }
  }
}
const me_182 = new Me_182();
check(182, [attempt(() => me_182.run(1)), attempt(() => me_182.run(0)), attempt(() => me_182.run(1))]);
// arr-callspread
class Me_183 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v183 = [3, 4];
        return named(...(v183 as [number, number]));
      default:
        return named(...(v183 as [number, number]));
    }
  }
}
const me_183 = new Me_183();
check(183, [attempt(() => me_183.run(1)), attempt(() => me_183.run(0)), attempt(() => me_183.run(1))]);
// arr-pushspread
class Me_184 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v184 = [3, 4];
        return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
      default:
        return (() => { const q: number[] = []; q.push(...v184); return q.length; })();
    }
  }
}
const me_184 = new Me_184();
check(184, [attempt(() => me_184.run(1)), attempt(() => me_184.run(0)), attempt(() => me_184.run(1))]);
// arr-empty
class Me_185 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v185 = [] as any[];
        return v185.length;
      default:
        return v185.length;
    }
  }
}
const me_185 = new Me_185();
check(185, [attempt(() => me_185.run(1)), attempt(() => me_185.run(0)), attempt(() => me_185.run(1))]);
// arr-strings
class Me_186 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v186 = ["a", "b"];
        return v186[1];
      default:
        return v186[1];
    }
  }
}
const me_186 = new Me_186();
check(186, [attempt(() => me_186.run(1)), attempt(() => me_186.run(0)), attempt(() => me_186.run(1))]);
// u8-0
class Me_187 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v187 = new Uint8Array([1, 2]);
        return v187[0];
      default:
        return v187[0];
    }
  }
}
const me_187 = new Me_187();
check(187, [attempt(() => me_187.run(1)), attempt(() => me_187.run(0)), attempt(() => me_187.run(1))]);
// u8-length
class Me_188 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v188 = new Uint8Array([1, 2]);
        return v188.length;
      default:
        return v188.length;
    }
  }
}
const me_188 = new Me_188();
check(188, [attempt(() => me_188.run(1)), attempt(() => me_188.run(0)), attempt(() => me_188.run(1))]);
// u8-set
class Me_189 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v189 = new Uint8Array([1, 2]);
        return (v189[0] = 7);
      default:
        return (v189[0] = 7);
    }
  }
}
const me_189 = new Me_189();
check(189, [attempt(() => me_189.run(1)), attempt(() => me_189.run(0)), attempt(() => me_189.run(1))]);
// u8-bytelen
class Me_190 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v190 = new Uint8Array([1, 2]);
        return v190.byteLength;
      default:
        return v190.byteLength;
    }
  }
}
const me_190 = new Me_190();
check(190, [attempt(() => me_190.run(1)), attempt(() => me_190.run(0)), attempt(() => me_190.run(1))]);
// f64-0
class Me_191 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v191 = new Float64Array(2);
        return v191[0];
      default:
        return v191[0];
    }
  }
}
const me_191 = new Me_191();
check(191, [attempt(() => me_191.run(1)), attempt(() => me_191.run(0)), attempt(() => me_191.run(1))]);
// map-get
class Me_192 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v192 = new Map([[1, 2]]);
        return v192.get(1);
      default:
        return v192.get(1);
    }
  }
}
const me_192 = new Me_192();
check(192, [attempt(() => me_192.run(1)), attempt(() => me_192.run(0)), attempt(() => me_192.run(1))]);
// map-set
class Me_193 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v193 = new Map([[1, 2]]);
        return v193.set(3, 4).size;
      default:
        return v193.set(3, 4).size;
    }
  }
}
const me_193 = new Me_193();
check(193, [attempt(() => me_193.run(1)), attempt(() => me_193.run(0)), attempt(() => me_193.run(1))]);
// map-size
class Me_194 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v194 = new Map([[1, 2]]);
        return v194.size;
      default:
        return v194.size;
    }
  }
}
const me_194 = new Me_194();
check(194, [attempt(() => me_194.run(1)), attempt(() => me_194.run(0)), attempt(() => me_194.run(1))]);
// map-has
class Me_195 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v195 = new Map([[1, 2]]);
        return v195.has(1);
      default:
        return v195.has(1);
    }
  }
}
const me_195 = new Me_195();
check(195, [attempt(() => me_195.run(1)), attempt(() => me_195.run(0)), attempt(() => me_195.run(1))]);
// map-forof
class Me_196 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v196 = new Map([[1, 2]]);
        return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
      default:
        return (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
    }
  }
}
const me_196 = new Me_196();
check(196, [attempt(() => me_196.run(1)), attempt(() => me_196.run(0)), attempt(() => me_196.run(1))]);
// map-foreach
class Me_197 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v197 = new Map([[1, 2]]);
        return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
      default:
        return (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
    }
  }
}
const me_197 = new Me_197();
check(197, [attempt(() => me_197.run(1)), attempt(() => me_197.run(0)), attempt(() => me_197.run(1))]);
// map-clear
class Me_198 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v198 = new Map([[1, 2]]);
        return (v198.clear(), 1);
      default:
        return (v198.clear(), 1);
    }
  }
}
const me_198 = new Me_198();
check(198, [attempt(() => me_198.run(1)), attempt(() => me_198.run(0)), attempt(() => me_198.run(1))]);
// set-has
class Me_199 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v199 = new Set([1]);
        return v199.has(1);
      default:
        return v199.has(1);
    }
  }
}
const me_199 = new Me_199();
check(199, [attempt(() => me_199.run(1)), attempt(() => me_199.run(0)), attempt(() => me_199.run(1))]);
// set-add
class Me_200 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v200 = new Set([1]);
        return v200.add(2).size;
      default:
        return v200.add(2).size;
    }
  }
}
const me_200 = new Me_200();
check(200, [attempt(() => me_200.run(1)), attempt(() => me_200.run(0)), attempt(() => me_200.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
