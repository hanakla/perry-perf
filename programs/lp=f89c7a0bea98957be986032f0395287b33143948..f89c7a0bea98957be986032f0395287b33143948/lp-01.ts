import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"308":"n1|!ReferenceError|n1","309":"n1|!ReferenceError|n1","310":"sobject|!ReferenceError|sobject","311":"sobject|!ReferenceError|sobject","312":"sobject|!ReferenceError|sobject","313":"n1|!ReferenceError|n1","314":"sobject|!ReferenceError|sobject","315":"sobject|!ReferenceError|sobject","316":"btrue|!ReferenceError|btrue","317":"bfalse|!ReferenceError|bfalse","318":"n1|!ReferenceError|n1","319":"sobject|!ReferenceError|sobject","320":"n1|!ReferenceError|n1","321":"n1|!ReferenceError|n1","322":"n1|!ReferenceError|n1","323":"n1|!ReferenceError|n1","324":"n3|!ReferenceError|n3","325":"n1|!ReferenceError|n1","326":"n8|!ReferenceError|n8","327":"n4|!ReferenceError|n4"};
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
// o-entries
function lp_308(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v308 = Object.entries;
          got.push(show(v308({ a: 1 }).length));
          break;
        default:
          got.push(show(v308({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(308, lp_308());
// o-values
function lp_309(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v309 = Object.values;
          got.push(show(v309({ a: 1 }).length));
          break;
        default:
          got.push(show(v309({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(309, lp_309());
// o-create
function lp_310(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v310 = Object.create;
          got.push(show(typeof v310(null)));
          break;
        default:
          got.push(show(typeof v310(null)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(310, lp_310());
// o-proto
function lp_311(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v311 = Object.getPrototypeOf;
          got.push(show(typeof v311({})));
          break;
        default:
          got.push(show(typeof v311({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(311, lp_311());
// o-setproto
function lp_312(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v312 = Object.setPrototypeOf;
          got.push(show(typeof v312({}, null)));
          break;
        default:
          got.push(show(typeof v312({}, null)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(312, lp_312());
// o-names
function lp_313(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v313 = Object.getOwnPropertyNames;
          got.push(show(v313({ a: 1 }).length));
          break;
        default:
          got.push(show(v313({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(313, lp_313());
// o-desc
function lp_314(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v314 = Object.getOwnPropertyDescriptor;
          got.push(show(typeof v314({ a: 1 }, "a")));
          break;
        default:
          got.push(show(typeof v314({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(314, lp_314());
// o-from
function lp_315(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v315 = Object.fromEntries;
          got.push(show(typeof v315([])));
          break;
        default:
          got.push(show(typeof v315([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(315, lp_315());
// o-is
function lp_316(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v316 = Object.is;
          got.push(show(v316(1, 1)));
          break;
        default:
          got.push(show(v316(1, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(316, lp_316());
// o-frozen
function lp_317(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v317 = Object.isFrozen;
          got.push(show(v317({})));
          break;
        default:
          got.push(show(v317({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(317, lp_317());
// o-args
function lp_318(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v318 = Object.keys;
          got.push(show(v318({ a: mark() }).length));
          break;
        default:
          got.push(show(v318({ a: mark() }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(318, lp_318());
// o-spread
function lp_319(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v319 = Object.assign;
          got.push(show(typeof v319(...([{}, {}] as [any, any]))));
          break;
        default:
          got.push(show(typeof v319(...([{}, {}] as [any, any]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(319, lp_319());
// o-alias2
function lp_320(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v320 = aliasKeys;
          got.push(show(v320({ a: 1 }).length));
          break;
        default:
          got.push(show(v320({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(320, lp_320());
// o-call
function lp_321(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v321 = Object.keys;
          got.push(show(v321.call(null, { a: 1 }).length));
          break;
        default:
          got.push(show(v321.call(null, { a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(321, lp_321());
// o-pass
function lp_322(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v322 = Object.keys;
          got.push(show(id(v322)({ a: 1 }).length));
          break;
        default:
          got.push(show(id(v322)({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(322, lp_322());
// m-min
function lp_323(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v323 = Math.min;
          got.push(show(v323(1, 2)));
          break;
        default:
          got.push(show(v323(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(323, lp_323());
// m-max3
function lp_324(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v324 = Math.max;
          got.push(show(v324(1, 2, 3)));
          break;
        default:
          got.push(show(v324(1, 2, 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(324, lp_324());
// m-abs
function lp_325(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v325 = Math.abs;
          got.push(show(v325(-1)));
          break;
        default:
          got.push(show(v325(-1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(325, lp_325());
// m-pow
function lp_326(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v326 = Math.pow;
          got.push(show(v326(2, 3)));
          break;
        default:
          got.push(show(v326(2, 3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(326, lp_326());
// m-max-spread
function lp_327(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v327 = Math.max;
          got.push(show(v327(...pair)));
          break;
        default:
          got.push(show(v327(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(327, lp_327());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
