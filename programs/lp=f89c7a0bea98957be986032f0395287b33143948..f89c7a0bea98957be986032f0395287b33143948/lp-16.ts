const want: Record<number, string> = {"301":"sxy|!ReferenceError|sxy","302":"n3|!ReferenceError|n3","303":"n1|!ReferenceError|n1","304":"n1|!ReferenceError|n1","305":"btrue|!ReferenceError|btrue","306":"n7|!ReferenceError|n7","307":"n1|!ReferenceError|n1"};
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
// let-stradd
function lp_301(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v301 = "x";
          got.push(show((v301 += "y")));
          break;
        default:
          got.push(show((v301 += "y")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(301, lp_301());
// let-nullish
function lp_302(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v302 = 3;
          got.push(show((v302 ??= 1)));
          break;
        default:
          got.push(show((v302 ??= 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(302, lp_302());
// let-or
function lp_303(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v303 = 0;
          got.push(show((v303 ||= 1)));
          break;
        default:
          got.push(show((v303 ||= 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(303, lp_303());
// let-inc-stmt
function lp_304(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v304 = 3;
          got.push(show((() => { v304++; return 1; })()));
          break;
        default:
          got.push(show((() => { v304++; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(304, lp_304());
// let-noinit
function lp_305(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v305 = undefined;
          got.push(show(v305 === undefined));
          break;
        default:
          got.push(show(v305 === undefined));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(305, lp_305());
// let-call
function lp_306(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v306 = named;
          got.push(show(v306(3, 4)));
          break;
        default:
          got.push(show(v306(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(306, lp_306());
// let-destruct
function lp_307(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v307 = 3;
          got.push(show((() => { [v307] = [8]; return 1; })()));
          break;
        default:
          got.push(show((() => { [v307] = [8]; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(307, lp_307());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
