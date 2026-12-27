import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"368":"!ReferenceError|n0|!ReferenceError","369":"!ReferenceError|n1|!ReferenceError","370":"!ReferenceError|n1|!ReferenceError","371":"!ReferenceError|n1|!ReferenceError","372":"!ReferenceError|n4|!ReferenceError","373":"!ReferenceError|n4|!ReferenceError","374":"!ReferenceError|n4|!ReferenceError","375":"!ReferenceError|btrue|!ReferenceError","376":"!ReferenceError|n3|!ReferenceError","377":"!ReferenceError|n1|!ReferenceError","378":"!ReferenceError|n1|!ReferenceError","379":"!ReferenceError|n30|!ReferenceError","380":"!ReferenceError|n2.5|!ReferenceError","381":"!ReferenceError|sb|!ReferenceError","382":"!ReferenceError|btrue|!ReferenceError","383":"!ReferenceError|n10|!ReferenceError","384":"!ReferenceError|n1|!ReferenceError","385":"!ReferenceError|n60|!ReferenceError","386":"!ReferenceError|n100|!ReferenceError","387":"!ReferenceError|n1|!ReferenceError"};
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
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v368 = "x";
          got.push(show(--(rec as any)[v368]));
          break;
        default:
          got.push(show(--(rec as any)[v368]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(368, got);
}
// k-num
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v369 = 7;
          got.push(show(((rec as any)[v369] = 1)));
          break;
        default:
          got.push(show(((rec as any)[v369] = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(369, got);
}
// k-array
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v370 = "zz";
          got.push(show(((scratch as any)[v370] = 1)));
          break;
        default:
          got.push(show(((scratch as any)[v370] = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(370, got);
}
// k-stmt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v371 = "x";
          got.push(show((() => { (rec as any)[v371] = 1; return 1; })()));
          break;
        default:
          got.push(show((() => { (rec as any)[v371] = 1; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(371, got);
}
// k-this
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v372 = "x";
          got.push(show((function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 })));
          break;
        default:
          got.push(show((function (this: any) { this[v372] = 4; return this.x; }).call({ x: 1 })));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(372, got);
}
// k-class
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v373 = "x";
          got.push(show(new (class { [v373] = 4; })()["x" as never]));
          break;
        default:
          got.push(show(new (class { [v373] = 4; })()["x" as never]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(373, got);
}
// k-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v374 = "x";
          got.push(show(({ [v374]() { return 4; } } as any).x()));
          break;
        default:
          got.push(show(({ [v374]() { return 4; } } as any).x()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(374, got);
}
// k-reflect-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v375 = "x";
          got.push(show(Reflect.set(rec, v375, 1)));
          break;
        default:
          got.push(show(Reflect.set(rec, v375, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(375, got);
}
// k-value-order
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v376 = "x";
          got.push(show(((rec as any)[v376] = mark())));
          break;
        default:
          got.push(show(((rec as any)[v376] = mark())));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(376, got);
}
// k-sym
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v377 = Symbol.iterator;
          got.push(show(((({} as any)[v377]) = 1)));
          break;
        default:
          got.push(show(((({} as any)[v377]) = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(377, got);
}
// k-tpl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v378 = `x`;
          got.push(show(((rec as any)[v378] = 1)));
          break;
        default:
          got.push(show(((rec as any)[v378] = 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(378, got);
}
// a-sum
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v379 = [10, 20, 30];
          got.push(show(v379[0] + v379[1]));
          break;
        default:
          got.push(show(v379[0] + v379[1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(379, got);
}
// a-float
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v380 = [1.5, 2.5];
          got.push(show(v380[1]));
          break;
        default:
          got.push(show(v380[1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(380, got);
}
// a-strvar
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v381 = ["a", "b"];
          got.push(show(v381[one[0]]));
          break;
        default:
          got.push(show(v381[one[0]]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(381, got);
}
// a-bool
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v382 = [true, false];
          got.push(show(v382[0]));
          break;
        default:
          got.push(show(v382[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(382, got);
}
// a-at
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v383 = [10, 20, 30];
          got.push(show(v383.at(0)));
          break;
        default:
          got.push(show(v383.at(0)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(383, got);
}
// a-indexof
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v384 = [10, 20, 30];
          got.push(show(v384.indexOf(20)));
          break;
        default:
          got.push(show(v384.indexOf(20)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(384, got);
}
// a-loop3
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v385 = [10, 20, 30];
          got.push(show((() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (let i = 0; i < 3; i++) s += v385[i]!; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(385, got);
}
// a-mask
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v386 = [10, 20, 30, 40];
          got.push(show((() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (let i = 0; i < 4; i++) s += v386[i & 3]!; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(386, got);
}
// a-if
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v387 = [10, 20, 30];
          got.push(show((() => { if (v387[0] === 10) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v387[0] === 10) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(387, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
