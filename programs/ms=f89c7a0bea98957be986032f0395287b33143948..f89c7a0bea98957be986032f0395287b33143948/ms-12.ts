const want: Record<number, string> = {"221":"!ReferenceError|n2|!ReferenceError","222":"!ReferenceError|n1|!ReferenceError","223":"!ReferenceError|n12|!ReferenceError","224":"!ReferenceError|n12|!ReferenceError","225":"!ReferenceError|s12|!ReferenceError","226":"!ReferenceError|s[1]|!ReferenceError","227":"!ReferenceError|sobject|!ReferenceError","228":"!ReferenceError|n2|!ReferenceError","229":"!ReferenceError|n2|!ReferenceError","230":"!ReferenceError|btrue|!ReferenceError","231":"!ReferenceError|s[1]|!ReferenceError","232":"!ReferenceError|n1|!ReferenceError","233":"!ReferenceError|btrue|!ReferenceError","234":"!ReferenceError|n0|!ReferenceError","235":"!ReferenceError|n3|!ReferenceError","236":"!ReferenceError|sm|!ReferenceError","237":"!ReferenceError|n3|!ReferenceError","238":"!ReferenceError|s/c|!ReferenceError","239":"!ReferenceError|n5|!ReferenceError","240":"!ReferenceError|n2|!ReferenceError"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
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
// b-max
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v221 = Math.max;
          got.push(show(v221(1, 2)));
          break;
        default:
          got.push(show(v221(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(221, got);
}
// b-floor
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v222 = Math.floor;
          got.push(show(v222(1.5)));
          break;
        default:
          got.push(show(v222(1.5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(222, got);
}
// b-parseint
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v223 = parseInt;
          got.push(show(v223("12")));
          break;
        default:
          got.push(show(v223("12")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(223, got);
}
// b-number
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v224 = Number;
          got.push(show(v224("12")));
          break;
        default:
          got.push(show(v224("12")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(224, got);
}
// b-string
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v225 = String;
          got.push(show(v225(12)));
          break;
        default:
          got.push(show(v225(12)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(225, got);
}
// b-stringify
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v226 = JSON.stringify;
          got.push(show(v226([1])));
          break;
        default:
          got.push(show(v226([1])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(226, got);
}
// b-global
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v227 = globalThis;
          got.push(show(typeof v227.Math));
          break;
        default:
          got.push(show(typeof v227.Math));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(227, got);
}
// b-global-max
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v228 = globalThis;
          got.push(show((v228 as any).Math.max(1, 2)));
          break;
        default:
          got.push(show((v228 as any).Math.max(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(228, got);
}
// b-math
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v229 = Math;
          got.push(show(v229.max(1, 2)));
          break;
        default:
          got.push(show(v229.max(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(229, got);
}
// b-math-pi
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v230 = Math;
          got.push(show(v230.PI > 3));
          break;
        default:
          got.push(show(v230.PI > 3));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(230, got);
}
// b-json
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v231 = JSON;
          got.push(show(v231.stringify([1])));
          break;
        default:
          got.push(show(v231.stringify([1])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(231, got);
}
// b-object
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v232 = Object;
          got.push(show(v232.keys({ a: 1 }).length));
          break;
        default:
          got.push(show(v232.keys({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(232, got);
}
// b-array
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v233 = Array;
          got.push(show(v233.isArray([])));
          break;
        default:
          got.push(show(v233.isArray([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(233, got);
}
// b-newmap
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v234 = Map;
          got.push(show(new v234().size));
          break;
        default:
          got.push(show(new v234().size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(234, got);
}
// b-newarr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v235 = Array;
          got.push(show(new v235(3).length));
          break;
        default:
          got.push(show(new v235(3).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(235, got);
}
// b-newerr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v236 = Error;
          got.push(show(new v236("m").message));
          break;
        default:
          got.push(show(new v236("m").message));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(236, got);
}
// b-newu8
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v237 = Uint8Array;
          got.push(show(new v237(3).length));
          break;
        default:
          got.push(show(new v237(3).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(237, got);
}
// b-newurl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v238 = globalThis.URL;
          got.push(show(new v238("http://a.b/c").pathname));
          break;
        default:
          got.push(show(new v238("http://a.b/c").pathname));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(238, got);
}
// b-newdate
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v239 = Date;
          got.push(show(new v239(5).getTime()));
          break;
        default:
          got.push(show(new v239(5).getTime()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(239, got);
}
// b-slice
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v240 = Array.prototype.slice;
          got.push(show(v240.call(pair).length));
          break;
        default:
          got.push(show(v240.call(pair).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(240, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
