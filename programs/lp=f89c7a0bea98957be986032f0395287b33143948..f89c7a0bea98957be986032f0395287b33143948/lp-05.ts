import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"388":"n10|!ReferenceError|n10","389":"uundefined|!ReferenceError|uundefined","390":"n10|!ReferenceError|n10","391":"n-40|!ReferenceError|n-40","392":"n10|!ReferenceError|n10","393":"s10,20|!ReferenceError|s10,20","394":"n10|!ReferenceError|n10","395":"n10|!ReferenceError|n10","396":"n10|!ReferenceError|n10","397":"n1|!ReferenceError|n1","398":"n6|!ReferenceError|n6","399":"n1|!ReferenceError|n1","400":"n7|!ReferenceError|n7","401":"n2|!ReferenceError|n2","402":"n0|!ReferenceError|n0","403":"uundefined|!ReferenceError|uundefined","404":"n7|!ReferenceError|n7","405":"n7|!ReferenceError|n7","406":"btrue|!ReferenceError|btrue","407":"saz|!ReferenceError|saz"};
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
// a-stmt
function lp_388(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v388 = [10, 20, 30];
          got.push(show((() => { const q = v388[0]; return q; })()));
          break;
        default:
          got.push(show((() => { const q = v388[0]; return q; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(388, lp_388());
// a-oob
function lp_389(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v389 = [10, 20, 30];
          got.push(show(v389[5]));
          break;
        default:
          got.push(show(v389[5]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(389, lp_389());
// a-one
function lp_390(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v390 = [10];
          got.push(show(v390[0]));
          break;
        default:
          got.push(show(v390[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(390, lp_390());
// a-neg
function lp_391(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v391 = [10, -20];
          got.push(show(v391[1]! * 2));
          break;
        default:
          got.push(show(v391[1]! * 2));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(391, lp_391());
// a-in-call
function lp_392(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v392 = [10, 20];
          got.push(show(id(v392[0])));
          break;
        default:
          got.push(show(id(v392[0])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(392, lp_392());
// a-map-var
function lp_393(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v393 = [10, 20, 30];
          got.push(show(pair.map((_, i) => v393[i]).join()));
          break;
        default:
          got.push(show(pair.map((_, i) => v393[i]).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(393, lp_393());
// a-frozen
function lp_394(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v394 = Object.freeze([10, 20]);
          got.push(show(v394[0]));
          break;
        default:
          got.push(show(v394[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(394, lp_394());
// a-asconst
function lp_395(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v395 = [10, 20] as const;
          got.push(show(v395[0]));
          break;
        default:
          got.push(show(v395[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(395, lp_395());
// a-destruct-param
function lp_396(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v396 = [10, 20];
          got.push(show((([p]: number[]) => p)(v396)));
          break;
        default:
          got.push(show((([p]: number[]) => p)(v396)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(396, lp_396());
// c-stmt
function lp_397(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v397 = named;
          got.push(show((() => { v397(3, 4); return 1; })()));
          break;
        default:
          got.push(show((() => { v397(3, 4); return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(397, lp_397());
// c-nested
function lp_398(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v398 = named;
          got.push(show(v398(v398(1, 2), 3)));
          break;
        default:
          got.push(show(v398(v398(1, 2), 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(398, lp_398());
// c-if
function lp_399(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v399 = named;
          got.push(show((() => { if (v399(1, 2)) return 1; return 2; })()));
          break;
        default:
          got.push(show((() => { if (v399(1, 2)) return 1; return 2; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(399, lp_399());
// c-arg
function lp_400(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v400 = named;
          got.push(show(id(v400(3, 4))));
          break;
        default:
          got.push(show(id(v400(3, 4))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(400, lp_400());
// c-arrow-in
function lp_401(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v401 = named;
          got.push(show([1].map((x) => v401(x, 1))[0]));
          break;
        default:
          got.push(show([1].map((x) => v401(x, 1))[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(401, lp_401());
// c-noargs
function lp_402(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v402 = counting;
          got.push(show(v402()));
          break;
        default:
          got.push(show(v402()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(402, lp_402());
// c-void
function lp_403(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v403 = empty;
          got.push(show(v403(1)));
          break;
        default:
          got.push(show(v403(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(403, lp_403());
// c-let
function lp_404(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v404 = named;
          got.push(show(v404(3, 4)));
          break;
        default:
          got.push(show(v404(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(404, lp_404());
// c-paramtype
function lp_405(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v405 = typedAdd;
          got.push(show(v405(3, 4)));
          break;
        default:
          got.push(show(v405(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(405, lp_405());
// c-typed-bool
function lp_406(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v406 = typedLess;
          got.push(show(v406(3, 4)));
          break;
        default:
          got.push(show(v406(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(406, lp_406());
// c-typed-str
function lp_407(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v407 = typedStr;
          got.push(show(v407("a")));
          break;
        default:
          got.push(show(v407("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(407, lp_407());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
