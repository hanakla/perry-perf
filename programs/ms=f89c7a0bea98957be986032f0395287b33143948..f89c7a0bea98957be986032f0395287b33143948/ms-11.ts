const want: Record<number, string> = {"201":"!ReferenceError|n1|!ReferenceError","202":"!ReferenceError|bfalse|!ReferenceError","203":"!ReferenceError|n6|!ReferenceError","204":"!ReferenceError|btrue|!ReferenceError","205":"!ReferenceError|n5|!ReferenceError","206":"!ReferenceError|btrue|!ReferenceError","207":"!ReferenceError|n1|!ReferenceError","208":"!ReferenceError|scut|!ReferenceError","209":"!ReferenceError|sa|!ReferenceError","210":"!ReferenceError|n5|!ReferenceError","211":"!ReferenceError|sm|!ReferenceError","212":"!ReferenceError|n1|!ReferenceError","213":"!ReferenceError|sobject|!ReferenceError","214":"!ReferenceError|n1|!ReferenceError","215":"!ReferenceError|btrue|!ReferenceError","216":"!ReferenceError|sobject|!ReferenceError","217":"!ReferenceError|sobject|!ReferenceError","218":"!ReferenceError|sobject|!ReferenceError","219":"!ReferenceError|btrue|!ReferenceError","220":"!ReferenceError|n2|!ReferenceError"};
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
// set-size
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v201 = new Set([1]);
          got.push(show(v201.size));
          break;
        default:
          got.push(show(v201.size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(201, got);
}
// weakmap
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v202 = new WeakMap();
          got.push(show(v202.has({})));
          break;
        default:
          got.push(show(v202.has({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(202, got);
}
// big-add
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v203 = 5n;
          got.push(show(v203 + 1n));
          break;
        default:
          got.push(show(v203 + 1n));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(203, got);
}
// big-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v204 = 5n;
          got.push(show(v204 === 5n));
          break;
        default:
          got.push(show(v204 === 5n));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(204, got);
}
// big-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v205 = 5n;
          got.push(show(v205));
          break;
        default:
          got.push(show(v205));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(205, got);
}
// re-test
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v206 = /a/;
          got.push(show(v206.test("a")));
          break;
        default:
          got.push(show(v206.test("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(206, got);
}
// re-exec
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v207 = /a/;
          got.push(show(v207.exec("a")!.length));
          break;
        default:
          got.push(show(v207.exec("a")!.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(207, got);
}
// re-replace
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v208 = /a/;
          got.push(show("cat".replace(v208, "u")));
          break;
        default:
          got.push(show("cat".replace(v208, "u")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(208, got);
}
// re-source
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v209 = /a/;
          got.push(show(v209.source));
          break;
        default:
          got.push(show(v209.source));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(209, got);
}
// date
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v210 = new Date(5);
          got.push(show(v210.getTime()));
          break;
        default:
          got.push(show(v210.getTime()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(210, got);
}
// err
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v211 = new Error("m");
          got.push(show(v211.message));
          break;
        default:
          got.push(show(v211.message));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(211, got);
}
// proxy
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v212 = new Proxy({ x: 1 }, {});
          got.push(show(v212.x));
          break;
        default:
          got.push(show(v212.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(212, got);
}
// weakref
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v213 = new WeakRef(table);
          got.push(show(typeof v213.deref()));
          break;
        default:
          got.push(show(typeof v213.deref()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(213, got);
}
// b-keys
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v214 = Object.keys;
          got.push(show(v214({ a: 1 }).length));
          break;
        default:
          got.push(show(v214({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(214, got);
}
// b-hasown
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v215 = Object.hasOwn;
          got.push(show(v215({ a: 1 }, "a")));
          break;
        default:
          got.push(show(v215({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(215, got);
}
// b-defprop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v216 = Object.defineProperty;
          got.push(show(typeof v216({}, "a", { value: 1 })));
          break;
        default:
          got.push(show(typeof v216({}, "a", { value: 1 })));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(216, got);
}
// b-freeze
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v217 = Object.freeze;
          got.push(show(typeof v217({})));
          break;
        default:
          got.push(show(typeof v217({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(217, got);
}
// b-assign
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v218 = Object.assign;
          got.push(show(typeof v218({}, {})));
          break;
        default:
          got.push(show(typeof v218({}, {})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(218, got);
}
// b-isarray
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v219 = Array.isArray;
          got.push(show(v219([])));
          break;
        default:
          got.push(show(v219([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(219, got);
}
// b-arrayfrom
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v220 = Array.from;
          got.push(show(v220([1, 2]).length));
          break;
        default:
          got.push(show(v220([1, 2]).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(220, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
