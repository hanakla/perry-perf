const want: Record<number, string> = {"21":"!ReferenceError|n7|!ReferenceError|n7","22":"!ReferenceError|n7|!ReferenceError|n7","23":"!ReferenceError|n7|!ReferenceError|n7","24":"!ReferenceError|n7|!ReferenceError|n7","25":"!ReferenceError|n2|!ReferenceError|n2","26":"!ReferenceError|snamed|!ReferenceError|snamed","27":"!ReferenceError|s2,3|!ReferenceError|s2,3","28":"!ReferenceError|s2,1|!ReferenceError|s2,1","29":"!ReferenceError|n3|!ReferenceError|n3","30":"!ReferenceError|n7|!ReferenceError|n7","31":"!ReferenceError|n2|!ReferenceError|n2","32":"!ReferenceError|n2|!ReferenceError|n2","33":"!ReferenceError|n1|!ReferenceError|n1","34":"!ReferenceError|n5|!ReferenceError|n5","35":"!ReferenceError|n2|!ReferenceError|n2","36":"!ReferenceError|n1|!ReferenceError|n1","37":"!ReferenceError|n3|!ReferenceError|n3","38":"!ReferenceError|n4|!ReferenceError|n4","39":"!ReferenceError|n7|!ReferenceError|n7","40":"!ReferenceError|sobject|!ReferenceError|sobject"};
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
function lc_21(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v21.bind(null, 3)(4);
    got.push(attempt(f));
    const v21 = named;
    got.push(attempt(f));
  }
  return got;
}
check(21, lc_21());
// arrow-dot-call
function lc_22(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v22.call(null, 3, 4);
    got.push(attempt(f));
    const v22 = (a: any, b: any) => a + b;
    got.push(attempt(f));
  }
  return got;
}
check(22, lc_22());
// arrow-dot-apply
function lc_23(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v23.apply(null, pair as any);
    got.push(attempt(f));
    const v23 = (a: any, b: any) => a + b;
    got.push(attempt(f));
  }
  return got;
}
check(23, lc_23());
// reflect-apply
function lc_24(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Reflect.apply(v24, null, pair);
    got.push(attempt(f));
    const v24 = named;
    got.push(attempt(f));
  }
  return got;
}
check(24, lc_24());
// fn-length
function lc_25(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v25.length;
    got.push(attempt(f));
    const v25 = named;
    got.push(attempt(f));
  }
  return got;
}
check(25, lc_25());
// fn-name
function lc_26(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v26.name;
    got.push(attempt(f));
    const v26 = named;
    got.push(attempt(f));
  }
  return got;
}
check(26, lc_26());
// as-callback
function lc_27(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [1, 2].map(v27 as any).join();
    got.push(attempt(f));
    const v27 = named2;
    got.push(attempt(f));
  }
  return got;
}
check(27, lc_27());
// sort-callback
function lc_28(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [1, 2].sort(v28).join();
    got.push(attempt(f));
    const v28 = (a: any, b: any) => b - a;
    got.push(attempt(f));
  }
  return got;
}
check(28, lc_28());
// tag
function lc_29(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v29`a${1}b`;
    got.push(attempt(f));
    const v29 = tagger;
    got.push(attempt(f));
  }
  return got;
}
check(29, lc_29());
// alias-of-alias
function lc_30(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v30(3, 4);
    got.push(attempt(f));
    const v30 = aliasNamed;
    got.push(attempt(f));
  }
  return got;
}
check(30, lc_30());
// new-class
function lc_31(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (v31 as any)(2).x;
    got.push(attempt(f));
    const v31 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(31, lc_31());
// new-class-bare
function lc_32(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v32(2).x;
    got.push(attempt(f));
    const v32 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(32, lc_32());
// new-class-spread
function lc_33(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v33(...(one as [number])).x;
    got.push(attempt(f));
    const v33 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(33, lc_33());
// new-classexpr
function lc_34(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new v34().x;
    got.push(attempt(f));
    const v34 = class { x = 5; };
    got.push(attempt(f));
  }
  return got;
}
check(34, lc_34());
// new-fn
function lc_35(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => new (v35 as any)(2).x;
    got.push(attempt(f));
    const v35 = OldPoint;
    got.push(attempt(f));
  }
  return got;
}
check(35, lc_35());
// new-noargs
function lc_36(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (new (v36 as any), 1);
    got.push(attempt(f));
    const v36 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(36, lc_36());
// static-method
function lc_37(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v37.make(3).x;
    got.push(attempt(f));
    const v37 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(37, lc_37());
// static-field
function lc_38(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v38.count;
    got.push(attempt(f));
    const v38 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(38, lc_38());
// static-pure
function lc_39(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v39.seven();
    got.push(attempt(f));
    const v39 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(39, lc_39());
// proto
function lc_40(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => typeof v40.prototype;
    got.push(attempt(f));
    const v40 = Point;
    got.push(attempt(f));
  }
  return got;
}
check(40, lc_40());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
