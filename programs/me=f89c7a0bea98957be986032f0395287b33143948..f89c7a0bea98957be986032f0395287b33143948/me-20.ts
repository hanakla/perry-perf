import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"381":"!ReferenceError|sb|!ReferenceError","382":"!ReferenceError|btrue|!ReferenceError","383":"!ReferenceError|n10|!ReferenceError","384":"!ReferenceError|n1|!ReferenceError","385":"!ReferenceError|n60|!ReferenceError","386":"!ReferenceError|n100|!ReferenceError","387":"!ReferenceError|n1|!ReferenceError","388":"!ReferenceError|n10|!ReferenceError","389":"!ReferenceError|uundefined|!ReferenceError","390":"!ReferenceError|n10|!ReferenceError","391":"!ReferenceError|n-40|!ReferenceError","392":"!ReferenceError|n10|!ReferenceError","393":"!ReferenceError|s10,20|!ReferenceError","394":"!ReferenceError|n10|!ReferenceError","395":"!ReferenceError|n10|!ReferenceError","396":"!ReferenceError|n10|!ReferenceError","397":"!ReferenceError|n1|!ReferenceError","398":"!ReferenceError|n6|!ReferenceError","399":"!ReferenceError|n1|!ReferenceError","400":"!ReferenceError|n7|!ReferenceError"};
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
// a-strvar
class Me_381 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v381 = ["a", "b"];
        return v381[one[0]];
      default:
        return v381[one[0]];
    }
  }
}
const me_381 = new Me_381();
check(381, [attempt(() => me_381.run(1)), attempt(() => me_381.run(0)), attempt(() => me_381.run(1))]);
// a-bool
class Me_382 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v382 = [true, false];
        return v382[0];
      default:
        return v382[0];
    }
  }
}
const me_382 = new Me_382();
check(382, [attempt(() => me_382.run(1)), attempt(() => me_382.run(0)), attempt(() => me_382.run(1))]);
// a-at
class Me_383 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v383 = [10, 20, 30];
        return v383.at(0);
      default:
        return v383.at(0);
    }
  }
}
const me_383 = new Me_383();
check(383, [attempt(() => me_383.run(1)), attempt(() => me_383.run(0)), attempt(() => me_383.run(1))]);
// a-indexof
class Me_384 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v384 = [10, 20, 30];
        return v384.indexOf(20);
      default:
        return v384.indexOf(20);
    }
  }
}
const me_384 = new Me_384();
check(384, [attempt(() => me_384.run(1)), attempt(() => me_384.run(0)), attempt(() => me_384.run(1))]);
// a-loop3
class Me_385 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v385 = [10, 20, 30];
        return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
      default:
        return (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
    }
  }
}
const me_385 = new Me_385();
check(385, [attempt(() => me_385.run(1)), attempt(() => me_385.run(0)), attempt(() => me_385.run(1))]);
// a-mask
class Me_386 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v386 = [10, 20, 30, 40];
        return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
      default:
        return (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
    }
  }
}
const me_386 = new Me_386();
check(386, [attempt(() => me_386.run(1)), attempt(() => me_386.run(0)), attempt(() => me_386.run(1))]);
// a-if
class Me_387 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v387 = [10, 20, 30];
        return (() => { if (v387[0] === 10) return 1; return 2; })();
      default:
        return (() => { if (v387[0] === 10) return 1; return 2; })();
    }
  }
}
const me_387 = new Me_387();
check(387, [attempt(() => me_387.run(1)), attempt(() => me_387.run(0)), attempt(() => me_387.run(1))]);
// a-stmt
class Me_388 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v388 = [10, 20, 30];
        return (() => { const q = v388[0]; return q; })();
      default:
        return (() => { const q = v388[0]; return q; })();
    }
  }
}
const me_388 = new Me_388();
check(388, [attempt(() => me_388.run(1)), attempt(() => me_388.run(0)), attempt(() => me_388.run(1))]);
// a-oob
class Me_389 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v389 = [10, 20, 30];
        return v389[5];
      default:
        return v389[5];
    }
  }
}
const me_389 = new Me_389();
check(389, [attempt(() => me_389.run(1)), attempt(() => me_389.run(0)), attempt(() => me_389.run(1))]);
// a-one
class Me_390 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v390 = [10];
        return v390[0];
      default:
        return v390[0];
    }
  }
}
const me_390 = new Me_390();
check(390, [attempt(() => me_390.run(1)), attempt(() => me_390.run(0)), attempt(() => me_390.run(1))]);
// a-neg
class Me_391 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v391 = [10, -20];
        return v391[1]! * 2;
      default:
        return v391[1]! * 2;
    }
  }
}
const me_391 = new Me_391();
check(391, [attempt(() => me_391.run(1)), attempt(() => me_391.run(0)), attempt(() => me_391.run(1))]);
// a-in-call
class Me_392 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v392 = [10, 20];
        return id(v392[0]);
      default:
        return id(v392[0]);
    }
  }
}
const me_392 = new Me_392();
check(392, [attempt(() => me_392.run(1)), attempt(() => me_392.run(0)), attempt(() => me_392.run(1))]);
// a-map-var
class Me_393 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v393 = [10, 20, 30];
        return pair.map((_, i) => v393[i]).join();
      default:
        return pair.map((_, i) => v393[i]).join();
    }
  }
}
const me_393 = new Me_393();
check(393, [attempt(() => me_393.run(1)), attempt(() => me_393.run(0)), attempt(() => me_393.run(1))]);
// a-frozen
class Me_394 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v394 = Object.freeze([10, 20]);
        return v394[0];
      default:
        return v394[0];
    }
  }
}
const me_394 = new Me_394();
check(394, [attempt(() => me_394.run(1)), attempt(() => me_394.run(0)), attempt(() => me_394.run(1))]);
// a-asconst
class Me_395 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v395 = [10, 20] as const;
        return v395[0];
      default:
        return v395[0];
    }
  }
}
const me_395 = new Me_395();
check(395, [attempt(() => me_395.run(1)), attempt(() => me_395.run(0)), attempt(() => me_395.run(1))]);
// a-destruct-param
class Me_396 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v396 = [10, 20];
        return (([p]: number[]) => p)(v396);
      default:
        return (([p]: number[]) => p)(v396);
    }
  }
}
const me_396 = new Me_396();
check(396, [attempt(() => me_396.run(1)), attempt(() => me_396.run(0)), attempt(() => me_396.run(1))]);
// c-stmt
class Me_397 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v397 = named;
        return (() => { v397(3, 4); return 1; })();
      default:
        return (() => { v397(3, 4); return 1; })();
    }
  }
}
const me_397 = new Me_397();
check(397, [attempt(() => me_397.run(1)), attempt(() => me_397.run(0)), attempt(() => me_397.run(1))]);
// c-nested
class Me_398 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v398 = named;
        return v398(v398(1, 2), 3);
      default:
        return v398(v398(1, 2), 3);
    }
  }
}
const me_398 = new Me_398();
check(398, [attempt(() => me_398.run(1)), attempt(() => me_398.run(0)), attempt(() => me_398.run(1))]);
// c-if
class Me_399 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v399 = named;
        return (() => { if (v399(1, 2)) return 1; return 2; })();
      default:
        return (() => { if (v399(1, 2)) return 1; return 2; })();
    }
  }
}
const me_399 = new Me_399();
check(399, [attempt(() => me_399.run(1)), attempt(() => me_399.run(0)), attempt(() => me_399.run(1))]);
// c-arg
class Me_400 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v400 = named;
        return id(v400(3, 4));
      default:
        return id(v400(3, 4));
    }
  }
}
const me_400 = new Me_400();
check(400, [attempt(() => me_400.run(1)), attempt(() => me_400.run(0)), attempt(() => me_400.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
