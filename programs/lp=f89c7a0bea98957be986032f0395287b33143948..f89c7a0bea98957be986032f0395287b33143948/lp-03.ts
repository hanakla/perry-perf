import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"348":"n5|!ReferenceError|n5","349":"n3|!ReferenceError|n3","350":"btrue|!ReferenceError|btrue","351":"n5|!ReferenceError|n5","352":"n5|!ReferenceError|n5","353":"n2|!ReferenceError|n2","354":"n5|!ReferenceError|n5","355":"n3|!ReferenceError|n3","356":"n5|!ReferenceError|n5","357":"n5|!ReferenceError|n5","358":"sfunction|!ReferenceError|sfunction","359":"bfalse|!ReferenceError|bfalse","360":"n5|!ReferenceError|n5","361":"btrue|!ReferenceError|btrue","362":"sfunction|!ReferenceError|sfunction","363":"n1|!ReferenceError|n1","364":"n6|!ReferenceError|n6","365":"n2|!ReferenceError|n2","366":"bfalse|!ReferenceError|bfalse","367":"n1|!ReferenceError|n1"};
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
// ce-extends
function lp_348(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v348 = class { x = 5; };
          got.push(show(new (class extends v348 {})().x));
          break;
        default:
          got.push(show(new (class extends v348 {})().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(348, lp_348());
// ce-args
function lp_349(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v349 = class { x: any; constructor(x: any) { this.x = x; } };
          got.push(show(new v349(mark()).x));
          break;
        default:
          got.push(show(new v349(mark()).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(349, lp_349());
// ce-value
function lp_350(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v350 = class { x = 5; };
          got.push(show(id(v350) !== null));
          break;
        default:
          got.push(show(id(v350) !== null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(350, lp_350());
// ce-named
function lp_351(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v351 = class Foo { x = 5; };
          got.push(show(new v351().x));
          break;
        default:
          got.push(show(new v351().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(351, lp_351());
// ce-method
function lp_352(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v352 = class { m(): number { return 5; } };
          got.push(show(new v352().m()));
          break;
        default:
          got.push(show(new v352().m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(352, lp_352());
// ce-spread
function lp_353(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v353 = class { x: any; constructor(...a: any[]) { this.x = a.length; } };
          got.push(show(new v353(...pair).x));
          break;
        default:
          got.push(show(new v353(...pair).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(353, lp_353());
// cd-new
function lp_354(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v354 { x = 5; }
          got.push(show(new v354().x));
          break;
        default:
          got.push(show(new v354().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(354, lp_354());
// cd-new-args
function lp_355(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v355 { x: any; constructor(x: any) { this.x = x; } }
          got.push(show(new v355(mark()).x));
          break;
        default:
          got.push(show(new v355(mark()).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(355, lp_355());
// cd-static
function lp_356(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v356 { static s = 5; }
          got.push(show(v356.s));
          break;
        default:
          got.push(show(v356.s));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(356, lp_356());
// cd-static-method
function lp_357(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v357 { static m(): number { return 5; } }
          got.push(show(v357.m()));
          break;
        default:
          got.push(show(v357.m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(357, lp_357());
// cd-typeof
function lp_358(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v358 { x = 5; }
          got.push(show(typeof v358));
          break;
        default:
          got.push(show(typeof v358));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(358, lp_358());
// cd-instanceof
function lp_359(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v359 { x = 5; }
          got.push(show(({} as any) instanceof v359));
          break;
        default:
          got.push(show(({} as any) instanceof v359));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(359, lp_359());
// cd-extends
function lp_360(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v360 { x = 5; }
          got.push(show(new (class extends v360 {})().x));
          break;
        default:
          got.push(show(new (class extends v360 {})().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(360, lp_360());
// cd-value
function lp_361(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v361 { x = 5; }
          got.push(show(id(v361) !== null));
          break;
        default:
          got.push(show(id(v361) !== null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(361, lp_361());
// cd-proto
function lp_362(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v362 { m(): number { return 5; } }
          got.push(show(typeof v362.prototype.m));
          break;
        default:
          got.push(show(typeof v362.prototype.m));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(362, lp_362());
// cd-unused
function lp_363(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v363 { x = 5; }
          got.push(show((v363, 1)));
          break;
        default:
          got.push(show((v363, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(363, lp_363());
// cd-static-set
function lp_364(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v364 { static s = 5; }
          got.push(show((v364.s = 6)));
          break;
        default:
          got.push(show((v364.s = 6)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(364, lp_364());
// cd-spread
function lp_365(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v365 { x: any; constructor(...a: any[]) { this.x = a.length; } }
          got.push(show(new v365(...pair).x));
          break;
        default:
          got.push(show(new v365(...pair).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(365, lp_365());
// cd-eq
function lp_366(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          class v366 { x = 5; }
          got.push(show((v366 as any) === table));
          break;
        default:
          got.push(show((v366 as any) === table));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(366, lp_366());
// k-or
function lp_367(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v367 = "x";
          got.push(show(((rec as any)[v367] ||= 1)));
          break;
        default:
          got.push(show(((rec as any)[v367] ||= 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(367, lp_367());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
