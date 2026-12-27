const want: Record<number, string> = {"1":"!ReferenceError|n7|!ReferenceError","2":"!ReferenceError|nNaN|!ReferenceError","3":"!ReferenceError|n7|!ReferenceError","4":"!ReferenceError|n7|!ReferenceError","5":"!ReferenceError|n7|!ReferenceError","6":"!ReferenceError|n7|!ReferenceError","7":"!ReferenceError|n10|!ReferenceError","8":"!ReferenceError|n7|!ReferenceError","9":"!ReferenceError|n7|!ReferenceError","10":"!ReferenceError|n7|!ReferenceError","11":"!ReferenceError|n7|!ReferenceError","12":"!ReferenceError|n7|!ReferenceError","13":"!ReferenceError|n7|!ReferenceError","14":"!ReferenceError|n2|!ReferenceError","15":"!ReferenceError|n2|!ReferenceError","16":"!ReferenceError|n2|!ReferenceError","17":"!ReferenceError|n13|!ReferenceError","18":"!ReferenceError|n2|!ReferenceError","19":"!ReferenceError|n7|!ReferenceError","20":"!ReferenceError|n7|!ReferenceError"};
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
// call-decl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v1 = named;
          got.push(show(v1(3, 4)));
          break;
        default:
          got.push(show(v1(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(1, got);
}
// call-decl-1
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v2 = named;
          got.push(show(v2(3)));
          break;
        default:
          got.push(show(v2(3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(2, got);
}
// call-decl-3
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v3 = named;
          got.push(show(v3(3, 4, 5)));
          break;
        default:
          got.push(show(v3(3, 4, 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(3, got);
}
// call-args-first
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v4 = named;
          got.push(show(v4(mark(), 4)));
          break;
        default:
          got.push(show(v4(mark(), 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(4, got);
}
// call-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v5 = (a: any, b: any) => a + b;
          got.push(show(v5(3, 4)));
          break;
        default:
          got.push(show(v5(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(5, got);
}
// call-arrow-args
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v6 = (a: any, b: any) => a + b;
          got.push(show(v6(mark(), 4)));
          break;
        default:
          got.push(show(v6(mark(), 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(6, got);
}
// call-block-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v7 = (a: any, b: any) => { const t = a * 2; return t + b; };
          got.push(show(v7(3, 4)));
          break;
        default:
          got.push(show(v7(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(7, got);
}
// call-fnexpr
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v8 = function (a: any, b: any) { return a + b; };
          got.push(show(v8(3, 4)));
          break;
        default:
          got.push(show(v8(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(8, got);
}
// call-const-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v9 = () => 7;
          got.push(show(v9()));
          break;
        default:
          got.push(show(v9()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(9, got);
}
// call-method-value
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v10 = table.add;
          got.push(show(v10(3, 4)));
          break;
        default:
          got.push(show(v10(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(10, got);
}
// call-opt
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v11 = named;
          got.push(show(v11?.(3, 4)));
          break;
        default:
          got.push(show(v11?.(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(11, got);
}
// spread-decl
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v12 = named;
          got.push(show(v12(...pair)));
          break;
        default:
          got.push(show(v12(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(12, got);
}
// spread-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v13 = (a: any, b: any) => a + b;
          got.push(show(v13(...pair)));
          break;
        default:
          got.push(show(v13(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(13, got);
}
// spread-rest
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v14 = restful;
          got.push(show(v14(...pair)));
          break;
        default:
          got.push(show(v14(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(14, got);
}
// spread-mixed
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v15 = named;
          got.push(show(v15(1, ...one)));
          break;
        default:
          got.push(show(v15(1, ...one)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(15, got);
}
// call-rest
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v16 = restful;
          got.push(show(v16(3, 4)));
          break;
        default:
          got.push(show(v16(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(16, got);
}
// call-default
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v17 = defaulted;
          got.push(show(v17(3)));
          break;
        default:
          got.push(show(v17(3)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(17, got);
}
// call-args-obj
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v18 = counting;
          got.push(show(v18(3, 4)));
          break;
        default:
          got.push(show(v18(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(18, got);
}
// dot-call
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v19 = named;
          got.push(show(v19.call(null, 3, 4)));
          break;
        default:
          got.push(show(v19.call(null, 3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(19, got);
}
// dot-apply
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v20 = named;
          got.push(show(v20.apply(null, pair as any)));
          break;
        default:
          got.push(show(v20.apply(null, pair as any)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(20, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
