import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"368":"n0|!ReferenceError|n-1","369":"n1|!ReferenceError|n1","370":"n1|!ReferenceError|n1","371":"n1|!ReferenceError|n1","372":"n4|!ReferenceError|n4","373":"n4|!ReferenceError|n4","374":"n4|!ReferenceError|n4","375":"btrue|!ReferenceError|btrue","376":"n3|!ReferenceError|n3","377":"n1|!ReferenceError|n1","378":"n1|!ReferenceError|n1","379":"n30|!ReferenceError|n30","380":"n2.5|!ReferenceError|n2.5","381":"sb|!ReferenceError|sb","382":"btrue|!ReferenceError|btrue","383":"n10|!ReferenceError|n10","384":"n1|!ReferenceError|n1","385":"n60|!ReferenceError|n60","386":"n100|!ReferenceError|n100","387":"n1|!ReferenceError|n1"};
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
function lp_368(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(368, lp_368());
// k-num
function lp_369(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(369, lp_369());
// k-array
function lp_370(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(370, lp_370());
// k-stmt
function lp_371(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(371, lp_371());
// k-this
function lp_372(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(372, lp_372());
// k-class
function lp_373(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(373, lp_373());
// k-method
function lp_374(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(374, lp_374());
// k-reflect-set
function lp_375(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(375, lp_375());
// k-value-order
function lp_376(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(376, lp_376());
// k-sym
function lp_377(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(377, lp_377());
// k-tpl
function lp_378(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(378, lp_378());
// a-sum
function lp_379(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(379, lp_379());
// a-float
function lp_380(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(380, lp_380());
// a-strvar
function lp_381(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(381, lp_381());
// a-bool
function lp_382(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(382, lp_382());
// a-at
function lp_383(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(383, lp_383());
// a-indexof
function lp_384(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(384, lp_384());
// a-loop3
function lp_385(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(385, lp_385());
// a-mask
function lp_386(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(386, lp_386());
// a-if
function lp_387(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(387, lp_387());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
