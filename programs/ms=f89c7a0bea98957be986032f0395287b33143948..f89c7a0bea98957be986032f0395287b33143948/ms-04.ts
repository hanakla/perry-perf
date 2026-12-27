const want: Record<number, string> = {"61":"!ReferenceError|n1|!ReferenceError","62":"!ReferenceError|n1|!ReferenceError","63":"!ReferenceError|s{\"x\":1}|!ReferenceError","64":"!ReferenceError|n3|!ReferenceError","65":"!ReferenceError|btrue|!ReferenceError","66":"!ReferenceError|bfalse|!ReferenceError","67":"!ReferenceError|bfalse|!ReferenceError","68":"!ReferenceError|n1|!ReferenceError","69":"!ReferenceError|bfalse|!ReferenceError","70":"!ReferenceError|btrue|!ReferenceError","71":"!ReferenceError|snumber|!ReferenceError","72":"!ReferenceError|sstring|!ReferenceError","73":"!ReferenceError|sfunction|!ReferenceError","74":"!ReferenceError|sfunction|!ReferenceError","75":"!ReferenceError|sobject|!ReferenceError","76":"!ReferenceError|sfunction|!ReferenceError","77":"!ReferenceError|btrue|!ReferenceError","78":"!ReferenceError|btrue|!ReferenceError","79":"!ReferenceError|sundefined|!ReferenceError","80":"!ReferenceError|n3|!ReferenceError"};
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
// obj-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v61 = { x: 1 };
          got.push(show(({ ...v61 }).x));
          break;
        default:
          got.push(show(({ ...v61 }).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(61, got);
}
// obj-keys
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v62 = { x: 1 };
          got.push(show(Object.keys(v62).length));
          break;
        default:
          got.push(show(Object.keys(v62).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(62, got);
}
// obj-json
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v63 = { x: 1 };
          got.push(show(JSON.stringify(v63)));
          break;
        default:
          got.push(show(JSON.stringify(v63)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(63, got);
}
// obj-class-field
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v64 = { Inner: Point };
          got.push(show(new v64.Inner(3).x));
          break;
        default:
          got.push(show(new v64.Inner(3).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(64, got);
}
// obj-eq-self
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v65 = { x: 1 };
          got.push(show(v65 === v65));
          break;
        default:
          got.push(show(v65 === v65));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(65, got);
}
// obj-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v66 = { x: 1 };
          got.push(show((v66 as any) === table));
          break;
        default:
          got.push(show((v66 as any) === table));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(66, got);
}
// obj-eq-null
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v67 = { x: 1 };
          got.push(show((v67 as any) === null));
          break;
        default:
          got.push(show((v67 as any) === null));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(67, got);
}
// obj-truthy
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v68 = { x: 1 };
          got.push(show((v68 ? 1 : 2)));
          break;
        default:
          got.push(show((v68 ? 1 : 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(68, got);
}
// obj-not
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v69 = { x: 1 };
          got.push(show(!v69));
          break;
        default:
          got.push(show(!v69));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(69, got);
}
// obj-in
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v70 = { x: 1 };
          got.push(show("x" in v70));
          break;
        default:
          got.push(show("x" in v70));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(70, got);
}
// typeof-num
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v71 = 3;
          got.push(show(typeof v71));
          break;
        default:
          got.push(show(typeof v71));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(71, got);
}
// typeof-str
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v72 = "s";
          got.push(show(typeof v72));
          break;
        default:
          got.push(show(typeof v72));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(72, got);
}
// typeof-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v73 = named;
          got.push(show(typeof v73));
          break;
        default:
          got.push(show(typeof v73));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(73, got);
}
// typeof-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v74 = () => 1;
          got.push(show(typeof v74));
          break;
        default:
          got.push(show(typeof v74));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(74, got);
}
// typeof-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v75 = { x: 1 };
          got.push(show(typeof v75));
          break;
        default:
          got.push(show(typeof v75));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(75, got);
}
// typeof-class
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v76 = Point;
          got.push(show(typeof v76));
          break;
        default:
          got.push(show(typeof v76));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(76, got);
}
// typeof-eq
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v77 = named;
          got.push(show(typeof v77 === "function"));
          break;
        default:
          got.push(show(typeof v77 === "function"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(77, got);
}
// typeof-eq-num
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v78 = 3;
          got.push(show(typeof v78 === "number"));
          break;
        default:
          got.push(show(typeof v78 === "number"));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(78, got);
}
// typeof-undef
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v79 = undefined;
          got.push(show(typeof v79));
          break;
        default:
          got.push(show(typeof v79));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(79, got);
}
// num-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v80 = 3;
          got.push(show(v80));
          break;
        default:
          got.push(show(v80));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(80, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
