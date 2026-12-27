const want: Record<number, string> = {"41":"!ReferenceError|btrue|!ReferenceError|btrue","42":"!ReferenceError|btrue|!ReferenceError|btrue","43":"!ReferenceError|n2|!ReferenceError|n2","44":"!ReferenceError|n1|!ReferenceError|n1","45":"!ReferenceError|n2|!ReferenceError|n2","46":"!ReferenceError|n5|!ReferenceError|n5","47":"!ReferenceError|n2|!ReferenceError|n2","48":"!ReferenceError|n1|!ReferenceError|n1","49":"!ReferenceError|n1|!ReferenceError|n1","50":"!ReferenceError|n9|!ReferenceError|n9","51":"!ReferenceError|n7|!ReferenceError|n7","52":"!ReferenceError|n7|!ReferenceError|n7","53":"!ReferenceError|n1|!ReferenceError|n1","54":"!ReferenceError|n3|!ReferenceError|n3","55":"!ReferenceError|n9|!ReferenceError|n9","56":"!ReferenceError|n2|!ReferenceError|n2","57":"!ReferenceError|uundefined|!ReferenceError|uundefined","58":"!ReferenceError|n1|!ReferenceError|n1","59":"!ReferenceError|btrue|!ReferenceError|btrue","60":"!ReferenceError|n1|!ReferenceError|n1"};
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
function lc_41(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => point instanceof v41;
    got.push(attempt(f));
    const v41 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(41, lc_41());
// instanceof-left
function lc_42(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v42 instanceof Point;
    got.push(attempt(f));
    const v42 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(42, lc_42());
// extends
function lc_43(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (class extends v43 {})(2).x;
    got.push(attempt(f));
    const v43 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(43, lc_43());
// reflect-construct
function lc_44(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Reflect.construct(v44, one).x;
    got.push(attempt(f));
    const v44 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(44, lc_44());
// inst-method
function lc_45(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v45.get();
    got.push(attempt(f));
    const v45 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(45, lc_45());
// inst-pure-method
function lc_46(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v46.five();
    got.push(attempt(f));
    const v46 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(46, lc_46());
// inst-field
function lc_47(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v47.x;
    got.push(attempt(f));
    const v47 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(47, lc_47());
// inst-empty-method
function lc_48(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v48.nothing(), 1);
    got.push(attempt(f));
    const v48 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(48, lc_48());
// inst-getter
function lc_49(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v49.half;
    got.push(attempt(f));
    const v49 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(49, lc_49());
// inst-field-set
function lc_50(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v50.x = 9);
    got.push(attempt(f));
    const v50 = new Point(2);
    got.push(attempt(f));
  }
  return got;
}
check(50, lc_50());
// obj-method
function lc_51(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v51.add(3, 4);
    got.push(attempt(f));
    const v51 = { add(a: any, b: any) { return a + b; } };
    got.push(attempt(f));
  }
  return got;
}
check(51, lc_51());
// obj-arrow
function lc_52(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v52.add(3, 4);
    got.push(attempt(f));
    const v52 = { add: (a: any, b: any) => a + b };
    got.push(attempt(f));
  }
  return got;
}
check(52, lc_52());
// obj-prop
function lc_53(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v53.x;
    got.push(attempt(f));
    const v53 = { x: 1, y: 2 };
    got.push(attempt(f));
  }
  return got;
}
check(53, lc_53());
// obj-prop2
function lc_54(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v54.x + v54.y;
    got.push(attempt(f));
    const v54 = { x: 1, y: 2 };
    got.push(attempt(f));
  }
  return got;
}
check(54, lc_54());
// obj-set
function lc_55(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v55.x = 9);
    got.push(attempt(f));
    const v55 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(55, lc_55());
// obj-nested
function lc_56(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v56.x.y;
    got.push(attempt(f));
    const v56 = { x: { y: 2 } };
    got.push(attempt(f));
  }
  return got;
}
check(56, lc_56());
// obj-miss
function lc_57(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v57.zz;
    got.push(attempt(f));
    const v57 = { x: 1 } as any;
    got.push(attempt(f));
  }
  return got;
}
check(57, lc_57());
// obj-update
function lc_58(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v58.x++;
    got.push(attempt(f));
    const v58 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(58, lc_58());
// obj-delete
function lc_59(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => delete v59.x;
    got.push(attempt(f));
    const v59 = { x: 1 } as any;
    got.push(attempt(f));
  }
  return got;
}
check(59, lc_59());
// obj-destruct
function lc_60(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const { x } = v60; return x; })();
    got.push(attempt(f));
    const v60 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(60, lc_60());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
