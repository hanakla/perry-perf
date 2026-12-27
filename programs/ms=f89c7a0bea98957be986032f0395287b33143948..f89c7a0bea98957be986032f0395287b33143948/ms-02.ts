const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError","22":"!ReferenceError|n7|!ReferenceError","23":"!ReferenceError|n7|!ReferenceError","24":"!ReferenceError|n7|!ReferenceError","25":"!ReferenceError|n2|!ReferenceError","26":"!ReferenceError|snamed|!ReferenceError","27":"!ReferenceError|s2,3|!ReferenceError","28":"!ReferenceError|s2,1|!ReferenceError","29":"!ReferenceError|n3|!ReferenceError","30":"!ReferenceError|n7|!ReferenceError","31":"!ReferenceError|n2|!ReferenceError","32":"!ReferenceError|n2|!ReferenceError","33":"!ReferenceError|n1|!ReferenceError","34":"!ReferenceError|n5|!ReferenceError","35":"!ReferenceError|n2|!ReferenceError","36":"!ReferenceError|n1|!ReferenceError","37":"!ReferenceError|n3|!ReferenceError","38":"!ReferenceError|n4|!ReferenceError","39":"!ReferenceError|n7|!ReferenceError","40":"!ReferenceError|sobject|!ReferenceError"};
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
// dot-bind
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v21 = named;
          got.push(show(v21.bind(null, 3)(4)));
          break;
        default:
          got.push(show(v21.bind(null, 3)(4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(21, got);
}
// arrow-dot-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v22 = (a: any, b: any) => a + b;
          got.push(show(v22.call(null, 3, 4)));
          break;
        default:
          got.push(show(v22.call(null, 3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(22, got);
}
// arrow-dot-apply
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v23 = (a: any, b: any) => a + b;
          got.push(show(v23.apply(null, pair as any)));
          break;
        default:
          got.push(show(v23.apply(null, pair as any)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(23, got);
}
// reflect-apply
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v24 = named;
          got.push(show(Reflect.apply(v24, null, pair)));
          break;
        default:
          got.push(show(Reflect.apply(v24, null, pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(24, got);
}
// fn-length
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v25 = named;
          got.push(show(v25.length));
          break;
        default:
          got.push(show(v25.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(25, got);
}
// fn-name
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v26 = named;
          got.push(show(v26.name));
          break;
        default:
          got.push(show(v26.name));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(26, got);
}
// as-callback
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v27 = named2;
          got.push(show([1, 2].map(v27 as any).join()));
          break;
        default:
          got.push(show([1, 2].map(v27 as any).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(27, got);
}
// sort-callback
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v28 = (a: any, b: any) => b - a;
          got.push(show([1, 2].sort(v28).join()));
          break;
        default:
          got.push(show([1, 2].sort(v28).join()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(28, got);
}
// tag
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v29 = tagger;
          got.push(show(v29`a${1}b`));
          break;
        default:
          got.push(show(v29`a${1}b`));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(29, got);
}
// alias-of-alias
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v30 = aliasNamed;
          got.push(show(v30(3, 4)));
          break;
        default:
          got.push(show(v30(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(30, got);
}
// new-class
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v31 = Point;
          got.push(show(new (v31 as any)(2).x));
          break;
        default:
          got.push(show(new (v31 as any)(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(31, got);
}
// new-class-bare
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v32 = Point;
          got.push(show(new v32(2).x));
          break;
        default:
          got.push(show(new v32(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(32, got);
}
// new-class-spread
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v33 = Point;
          got.push(show(new v33(...(one as [number])).x));
          break;
        default:
          got.push(show(new v33(...(one as [number])).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(33, got);
}
// new-classexpr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v34 = class { x = 5; };
          got.push(show(new v34().x));
          break;
        default:
          got.push(show(new v34().x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(34, got);
}
// new-fn
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v35 = OldPoint;
          got.push(show(new (v35 as any)(2).x));
          break;
        default:
          got.push(show(new (v35 as any)(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(35, got);
}
// new-noargs
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v36 = Point;
          got.push(show((new (v36 as any), 1)));
          break;
        default:
          got.push(show((new (v36 as any), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(36, got);
}
// static-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v37 = Point;
          got.push(show(v37.make(3).x));
          break;
        default:
          got.push(show(v37.make(3).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(37, got);
}
// static-field
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v38 = Point;
          got.push(show(v38.count));
          break;
        default:
          got.push(show(v38.count));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(38, got);
}
// static-pure
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v39 = Point;
          got.push(show(v39.seven()));
          break;
        default:
          got.push(show(v39.seven()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(39, got);
}
// proto
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v40 = Point;
          got.push(show(typeof v40.prototype));
          break;
        default:
          got.push(show(typeof v40.prototype));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(40, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
