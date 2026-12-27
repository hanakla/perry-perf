const want: Record<number, string> = {"241":"!ReferenceError|btrue|!ReferenceError","242":"!ReferenceError|s[object Number]|!ReferenceError","243":"!ReferenceError|sA|!ReferenceError","244":"!ReferenceError|sfunction|!ReferenceError","245":"!ReferenceError|sobject|!ReferenceError","246":"!ReferenceError|ssymbol|!ReferenceError","247":"!ReferenceError|sfunction|!ReferenceError","248":"!ReferenceError|n2|!ReferenceError","249":"!ReferenceError|sfunction|!ReferenceError","250":"!ReferenceError|n3|!ReferenceError","251":"!ReferenceError|n1|!ReferenceError","252":"!ReferenceError|n1|!ReferenceError","253":"!ReferenceError|n1|!ReferenceError","254":"!ReferenceError|n1|!ReferenceError","255":"!ReferenceError|n1|!ReferenceError","256":"!ReferenceError|n1|!ReferenceError","257":"!ReferenceError|n1|!ReferenceError","258":"!ReferenceError|n11|!ReferenceError","259":"!ReferenceError|n5|!ReferenceError","260":"!ReferenceError|uundefined|!ReferenceError"};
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
// b-hop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v241 = Object.prototype.hasOwnProperty;
          got.push(show(v241.call({ a: 1 }, "a")));
          break;
        default:
          got.push(show(v241.call({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(241, got);
}
// b-tostr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v242 = Object.prototype.toString;
          got.push(show(v242.call(1)));
          break;
        default:
          got.push(show(v242.call(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(242, got);
}
// b-fromcc
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v243 = String.fromCharCode;
          got.push(show(v243(65)));
          break;
        default:
          got.push(show(v243(65)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(243, got);
}
// b-log
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v244 = console;
          got.push(show(typeof v244.log));
          break;
        default:
          got.push(show(typeof v244.log));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(244, got);
}
// b-promise
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v245 = Promise;
          got.push(show(typeof v245.resolve(1)));
          break;
        default:
          got.push(show(typeof v245.resolve(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(245, got);
}
// b-symbol
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v246 = Symbol;
          got.push(show(typeof v246("a")));
          break;
        default:
          got.push(show(typeof v246("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(246, got);
}
// p-proto-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v247 = Point.prototype;
          got.push(show(typeof v247.get));
          break;
        default:
          got.push(show(typeof v247.get));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(247, got);
}
// p-proto-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v248 = Point.prototype.get;
          got.push(show(v248.call(point)));
          break;
        default:
          got.push(show(v248.call(point)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(248, got);
}
// p-arr-proto
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v249 = Array.prototype;
          got.push(show(typeof v249.map));
          break;
        default:
          got.push(show(typeof v249.map));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(249, got);
}
// pass-id
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v250 = 3;
          got.push(show(id(v250)));
          break;
        default:
          got.push(show(id(v250)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(250, got);
}
// pass-ignored
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v251 = 3;
          got.push(show(ignore(v251)));
          break;
        default:
          got.push(show(ignore(v251)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(251, got);
}
// pass-ignored-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v252 = { x: 1 };
          got.push(show(ignore(v252)));
          break;
        default:
          got.push(show(ignore(v252)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(252, got);
}
// pass-ignored-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v253 = named;
          got.push(show(ignore(v253)));
          break;
        default:
          got.push(show(ignore(v253)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(253, got);
}
// pass-ignored-2
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v254 = 3;
          got.push(show(second(v254, 1)));
          break;
        default:
          got.push(show(second(v254, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(254, got);
}
// pass-const-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v255 = 3;
          got.push(show(ignoreArrow(v255)));
          break;
        default:
          got.push(show(ignoreArrow(v255)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(255, got);
}
// pass-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v256 = 3;
          got.push(show(point.ignore(v256)));
          break;
        default:
          got.push(show(point.ignore(v256)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(256, got);
}
// pass-empty
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v257 = 3;
          got.push(show((empty(v257), 1)));
          break;
        default:
          got.push(show((empty(v257), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(257, got);
}
// pass-default
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v258 = 3;
          got.push(show(defaulted(1, v258)));
          break;
        default:
          got.push(show(defaulted(1, v258)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(258, got);
}
// pass-ctor
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v259 = 3;
          got.push(show(new Point(v259).five()));
          break;
        default:
          got.push(show(new Point(v259).five()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(259, got);
}
// void
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v260 = 3;
          got.push(show(void v260));
          break;
        default:
          got.push(show(void v260));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(260, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
