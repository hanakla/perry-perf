const want: Record<number, string> = {"41":"!ReferenceError|btrue|!ReferenceError","42":"!ReferenceError|btrue|!ReferenceError","43":"!ReferenceError|n2|!ReferenceError","44":"!ReferenceError|n1|!ReferenceError","45":"!ReferenceError|n2|!ReferenceError","46":"!ReferenceError|n5|!ReferenceError","47":"!ReferenceError|n2|!ReferenceError","48":"!ReferenceError|n1|!ReferenceError","49":"!ReferenceError|n1|!ReferenceError","50":"!ReferenceError|n9|!ReferenceError","51":"!ReferenceError|n7|!ReferenceError","52":"!ReferenceError|n7|!ReferenceError","53":"!ReferenceError|n1|!ReferenceError","54":"!ReferenceError|n3|!ReferenceError","55":"!ReferenceError|n9|!ReferenceError","56":"!ReferenceError|n2|!ReferenceError","57":"!ReferenceError|uundefined|!ReferenceError","58":"!ReferenceError|n1|!ReferenceError","59":"!ReferenceError|btrue|!ReferenceError","60":"!ReferenceError|n1|!ReferenceError"};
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
// instanceof-right
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v41 = Point;
          got.push(show(point instanceof v41));
          break;
        default:
          got.push(show(point instanceof v41));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(41, got);
}
// instanceof-left
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v42 = new Point(2);
          got.push(show(v42 instanceof Point));
          break;
        default:
          got.push(show(v42 instanceof Point));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(42, got);
}
// extends
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v43 = Point;
          got.push(show(new (class extends v43 {})(2).x));
          break;
        default:
          got.push(show(new (class extends v43 {})(2).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(43, got);
}
// reflect-construct
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v44 = Point;
          got.push(show(Reflect.construct(v44, one).x));
          break;
        default:
          got.push(show(Reflect.construct(v44, one).x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(44, got);
}
// inst-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v45 = new Point(2);
          got.push(show(v45.get()));
          break;
        default:
          got.push(show(v45.get()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(45, got);
}
// inst-pure-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v46 = new Point(2);
          got.push(show(v46.five()));
          break;
        default:
          got.push(show(v46.five()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(46, got);
}
// inst-field
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v47 = new Point(2);
          got.push(show(v47.x));
          break;
        default:
          got.push(show(v47.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(47, got);
}
// inst-empty-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v48 = new Point(2);
          got.push(show((v48.nothing(), 1)));
          break;
        default:
          got.push(show((v48.nothing(), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(48, got);
}
// inst-getter
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v49 = new Point(2);
          got.push(show(v49.half));
          break;
        default:
          got.push(show(v49.half));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(49, got);
}
// inst-field-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v50 = new Point(2);
          got.push(show((v50.x = 9)));
          break;
        default:
          got.push(show((v50.x = 9)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(50, got);
}
// obj-method
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v51 = { add(a: any, b: any) { return a + b; } };
          got.push(show(v51.add(3, 4)));
          break;
        default:
          got.push(show(v51.add(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(51, got);
}
// obj-arrow
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v52 = { add: (a: any, b: any) => a + b };
          got.push(show(v52.add(3, 4)));
          break;
        default:
          got.push(show(v52.add(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(52, got);
}
// obj-prop
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v53 = { x: 1, y: 2 };
          got.push(show(v53.x));
          break;
        default:
          got.push(show(v53.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(53, got);
}
// obj-prop2
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v54 = { x: 1, y: 2 };
          got.push(show(v54.x + v54.y));
          break;
        default:
          got.push(show(v54.x + v54.y));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(54, got);
}
// obj-set
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v55 = { x: 1 };
          got.push(show((v55.x = 9)));
          break;
        default:
          got.push(show((v55.x = 9)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(55, got);
}
// obj-nested
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v56 = { x: { y: 2 } };
          got.push(show(v56.x.y));
          break;
        default:
          got.push(show(v56.x.y));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(56, got);
}
// obj-miss
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v57 = { x: 1 } as any;
          got.push(show(v57.zz));
          break;
        default:
          got.push(show(v57.zz));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(57, got);
}
// obj-update
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v58 = { x: 1 };
          got.push(show(v58.x++));
          break;
        default:
          got.push(show(v58.x++));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(58, got);
}
// obj-delete
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v59 = { x: 1 } as any;
          got.push(show(delete v59.x));
          break;
        default:
          got.push(show(delete v59.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(59, got);
}
// obj-destruct
{
  const got: string[] = [];
  for (const at of [1, 0, 1]) {
    try {
      switch (at) {
        case 0:
          const v60 = { x: 1 };
          got.push(show((() => { const { x } = v60; return x; })()));
          break;
        default:
          got.push(show((() => { const { x } = v60; return x; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  check(60, got);
}
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
