import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"368":"!ReferenceError|n0|!ReferenceError|n-1","369":"!ReferenceError|n1|!ReferenceError|n1","370":"!ReferenceError|n1|!ReferenceError|n1","371":"!ReferenceError|n1|!ReferenceError|n1","372":"!ReferenceError|n4|!ReferenceError|n4","373":"!ReferenceError|n4|!ReferenceError|n4","374":"!ReferenceError|n4|!ReferenceError|n4","375":"!ReferenceError|btrue|!ReferenceError|btrue","376":"!ReferenceError|n3/1|!ReferenceError|n3/1","377":"!ReferenceError|n1|!ReferenceError|n1","378":"!ReferenceError|n1|!ReferenceError|n1","379":"!ReferenceError|n30|!ReferenceError|n30","380":"!ReferenceError|n2.5|!ReferenceError|n2.5","381":"!ReferenceError|sb|!ReferenceError|sb","382":"!ReferenceError|btrue|!ReferenceError|btrue","383":"!ReferenceError|n10|!ReferenceError|n10","384":"!ReferenceError|n1|!ReferenceError|n1","385":"!ReferenceError|n60|!ReferenceError|n60","386":"!ReferenceError|n100|!ReferenceError|n100","387":"!ReferenceError|n1|!ReferenceError|n1"};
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
// k-dec
function lc_368(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => --(rec as any)[v368];
    got.push(attempt(f));
    const v368 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(368, lc_368());
// k-num
function lc_369(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v369] = 1);
    got.push(attempt(f));
    const v369 = 7;
    got.push(attempt(f));
  }
  return got;
}
check(369, lc_369());
// k-array
function lc_370(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((scratch as any)[v370] = 1);
    got.push(attempt(f));
    const v370 = "zz";
    got.push(attempt(f));
  }
  return got;
}
check(370, lc_370());
// k-stmt
function lc_371(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { (rec as any)[v371] = 1; return 1; })();
    got.push(attempt(f));
    const v371 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(371, lc_371());
// k-this
function lc_372(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 });
    got.push(attempt(f));
    const v372 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(372, lc_372());
// k-class
function lc_373(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (class { [v373] = 4; })()["x" as never];
    got.push(attempt(f));
    const v373 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(373, lc_373());
// k-method
function lc_374(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({ [v374]() { return 4; } } as any).x();
    got.push(attempt(f));
    const v374 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(374, lc_374());
// k-reflect-set
function lc_375(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Reflect.set(rec, v375, 1);
    got.push(attempt(f));
    const v375 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(375, lc_375());
// k-value-order
function lc_376(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v376] = mark());
    got.push(attempt(f));
    const v376 = "x";
    got.push(attempt(f));
  }
  return got;
}
check(376, lc_376());
// k-sym
function lc_377(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((({} as any)[v377]) = 1);
    got.push(attempt(f));
    const v377 = Symbol.iterator;
    got.push(attempt(f));
  }
  return got;
}
check(377, lc_377());
// k-tpl
function lc_378(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ((rec as any)[v378] = 1);
    got.push(attempt(f));
    const v378 = `x`;
    got.push(attempt(f));
  }
  return got;
}
check(378, lc_378());
// a-sum
function lc_379(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v379[0] + v379[1];
    got.push(attempt(f));
    const v379 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(379, lc_379());
// a-float
function lc_380(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v380[1];
    got.push(attempt(f));
    const v380 = [1.5, 2.5];
    got.push(attempt(f));
  }
  return got;
}
check(380, lc_380());
// a-strvar
function lc_381(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v381[one[0]];
    got.push(attempt(f));
    const v381 = ["a", "b"];
    got.push(attempt(f));
  }
  return got;
}
check(381, lc_381());
// a-bool
function lc_382(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v382[0];
    got.push(attempt(f));
    const v382 = [true, false];
    got.push(attempt(f));
  }
  return got;
}
check(382, lc_382());
// a-at
function lc_383(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v383.at(0);
    got.push(attempt(f));
    const v383 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(383, lc_383());
// a-indexof
function lc_384(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v384.indexOf(20);
    got.push(attempt(f));
    const v384 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(384, lc_384());
// a-loop3
function lc_385(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })();
    got.push(attempt(f));
    const v385 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(385, lc_385());
// a-mask
function lc_386(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })();
    got.push(attempt(f));
    const v386 = [10, 20, 30, 40];
    got.push(attempt(f));
  }
  return got;
}
check(386, lc_386());
// a-if
function lc_387(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { if (v387[0] === 10) return 1; return 2; })();
    got.push(attempt(f));
    const v387 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(387, lc_387());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
