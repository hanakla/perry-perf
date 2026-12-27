const want: Record<number, string> = {"181":"!ReferenceError|s10-20-30|!ReferenceError|s10-20-30","182":"!ReferenceError|n30|!ReferenceError|n30","183":"!ReferenceError|n7|!ReferenceError|n7","184":"!ReferenceError|n2|!ReferenceError|n2","185":"!ReferenceError|n0|!ReferenceError|n0","186":"!ReferenceError|sb|!ReferenceError|sb","187":"!ReferenceError|n1|!ReferenceError|n1","188":"!ReferenceError|n2|!ReferenceError|n2","189":"!ReferenceError|n7|!ReferenceError|n7","190":"!ReferenceError|n2|!ReferenceError|n2","191":"!ReferenceError|n0|!ReferenceError|n0","192":"!ReferenceError|n2|!ReferenceError|n2","193":"!ReferenceError|n2|!ReferenceError|n2","194":"!ReferenceError|n1|!ReferenceError|n1","195":"!ReferenceError|btrue|!ReferenceError|btrue","196":"!ReferenceError|n3|!ReferenceError|n3","197":"!ReferenceError|n3|!ReferenceError|n3","198":"!ReferenceError|n1|!ReferenceError|n1","199":"!ReferenceError|btrue|!ReferenceError|btrue","200":"!ReferenceError|n2|!ReferenceError|n2"};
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
// arr-join
function lc_181(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v181.join("-");
    got.push(attempt(f));
    const v181 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(181, lc_181());
// arr-mathmax
function lc_182(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => Math.max(...v182);
    got.push(attempt(f));
    const v182 = [10, 20, 30];
    got.push(attempt(f));
  }
  return got;
}
check(182, lc_182());
// arr-callspread
function lc_183(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => named(...(v183 as [number, number]));
    got.push(attempt(f));
    const v183 = [3, 4];
    got.push(attempt(f));
  }
  return got;
}
check(183, lc_183());
// arr-pushspread
function lc_184(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q: number[] = []; q.push(...v184); return q.length; })();
    got.push(attempt(f));
    const v184 = [3, 4];
    got.push(attempt(f));
  }
  return got;
}
check(184, lc_184());
// arr-empty
function lc_185(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v185.length;
    got.push(attempt(f));
    const v185 = [] as any[];
    got.push(attempt(f));
  }
  return got;
}
check(185, lc_185());
// arr-strings
function lc_186(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v186[1];
    got.push(attempt(f));
    const v186 = ["a", "b"];
    got.push(attempt(f));
  }
  return got;
}
check(186, lc_186());
// u8-0
function lc_187(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v187[0];
    got.push(attempt(f));
    const v187 = new Uint8Array([1, 2]);
    got.push(attempt(f));
  }
  return got;
}
check(187, lc_187());
// u8-length
function lc_188(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v188.length;
    got.push(attempt(f));
    const v188 = new Uint8Array([1, 2]);
    got.push(attempt(f));
  }
  return got;
}
check(188, lc_188());
// u8-set
function lc_189(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v189[0] = 7);
    got.push(attempt(f));
    const v189 = new Uint8Array([1, 2]);
    got.push(attempt(f));
  }
  return got;
}
check(189, lc_189());
// u8-bytelen
function lc_190(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v190.byteLength;
    got.push(attempt(f));
    const v190 = new Uint8Array([1, 2]);
    got.push(attempt(f));
  }
  return got;
}
check(190, lc_190());
// f64-0
function lc_191(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v191[0];
    got.push(attempt(f));
    const v191 = new Float64Array(2);
    got.push(attempt(f));
  }
  return got;
}
check(191, lc_191());
// map-get
function lc_192(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v192.get(1);
    got.push(attempt(f));
    const v192 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(192, lc_192());
// map-set
function lc_193(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v193.set(3, 4).size;
    got.push(attempt(f));
    const v193 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(193, lc_193());
// map-size
function lc_194(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v194.size;
    got.push(attempt(f));
    const v194 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(194, lc_194());
// map-has
function lc_195(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v195.has(1);
    got.push(attempt(f));
    const v195 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(195, lc_195());
// map-forof
function lc_196(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })();
    got.push(attempt(f));
    const v196 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(196, lc_196());
// map-foreach
function lc_197(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })();
    got.push(attempt(f));
    const v197 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(197, lc_197());
// map-clear
function lc_198(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v198.clear(), 1);
    got.push(attempt(f));
    const v198 = new Map([[1, 2]]);
    got.push(attempt(f));
  }
  return got;
}
check(198, lc_198());
// set-has
function lc_199(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v199.has(1);
    got.push(attempt(f));
    const v199 = new Set([1]);
    got.push(attempt(f));
  }
  return got;
}
check(199, lc_199());
// set-add
function lc_200(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => v200.add(2).size;
    got.push(attempt(f));
    const v200 = new Set([1]);
    got.push(attempt(f));
  }
  return got;
}
check(200, lc_200());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
