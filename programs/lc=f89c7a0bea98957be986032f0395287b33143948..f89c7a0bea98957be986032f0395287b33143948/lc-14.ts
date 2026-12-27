const want: Record<number, string> = {"261":"!ReferenceError|n1|!ReferenceError|n1","262":"!ReferenceError|n1|!ReferenceError|n1","263":"!ReferenceError|n1|!ReferenceError|n1","264":"!ReferenceError|n1|!ReferenceError|n1","265":"!ReferenceError|n1|!ReferenceError|n1","266":"!ReferenceError|n1|!ReferenceError|n1","267":"!ReferenceError|n1|!ReferenceError|n1","268":"!ReferenceError|n1|!ReferenceError|n1","269":"!ReferenceError|n1|!ReferenceError|n1","270":"!ReferenceError|n1|!ReferenceError|n1","271":"!ReferenceError|n7|!ReferenceError|n7","272":"!ReferenceError|n4|!ReferenceError|n4","273":"!ReferenceError|n1|!ReferenceError|n1","274":"!ReferenceError|n1|!ReferenceError|n1","275":"!ReferenceError|n3|!ReferenceError|n3","276":"!ReferenceError|n1|!ReferenceError|n1","277":"!ReferenceError|n1|!ReferenceError|n1","278":"!ReferenceError|n1|!ReferenceError|n1","279":"!ReferenceError|bfalse|!ReferenceError|bfalse","280":"!ReferenceError|n1|!ReferenceError|n1"};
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
// comma
function lc_261(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v261, 1);
    got.push(attempt(f));
    const v261 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(261, lc_261());
// comma-fn
function lc_262(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v262, 1);
    got.push(attempt(f));
    const v262 = named;
    got.push(attempt(f));
  }
  return got;
}
check(262, lc_262());
// comma-obj
function lc_263(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v263, 1);
    got.push(attempt(f));
    const v263 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(263, lc_263());
// stmt
function lc_264(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { v264; return 1; })();
    got.push(attempt(f));
    const v264 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(264, lc_264());
// stmt-fn
function lc_265(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { v265; return 1; })();
    got.push(attempt(f));
    const v265 = named;
    got.push(attempt(f));
  }
  return got;
}
check(265, lc_265());
// stmt-obj
function lc_266(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { v266.x; return 1; })();
    got.push(attempt(f));
    const v266 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(266, lc_266());
// stmt-arr
function lc_267(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { v267.length; v267[0]; return 1; })();
    got.push(attempt(f));
    const v267 = [1, 2];
    got.push(attempt(f));
  }
  return got;
}
check(267, lc_267());
// stmt-unused-let
function lc_268(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v268; return 1; })();
    got.push(attempt(f));
    const v268 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(268, lc_268());
// stmt-unused-obj
function lc_269(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v269; return 1; })();
    got.push(attempt(f));
    const v269 = { x: 1 };
    got.push(attempt(f));
  }
  return got;
}
check(269, lc_269());
// stmt-unused-fn
function lc_270(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v270; return 1; })();
    got.push(attempt(f));
    const v270 = named;
    got.push(attempt(f));
  }
  return got;
}
check(270, lc_270());
// copy-call
function lc_271(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v271; return q(3, 4); })();
    got.push(attempt(f));
    const v271 = named;
    got.push(attempt(f));
  }
  return got;
}
check(271, lc_271());
// copy-num
function lc_272(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = v272; return q + 1; })();
    got.push(attempt(f));
    const v272 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(272, lc_272());
// lit-arr
function lc_273(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [v273].length;
    got.push(attempt(f));
    const v273 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(273, lc_273());
// lit-arr0
function lc_274(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => [v274, 1][1];
    got.push(attempt(f));
    const v274 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(274, lc_274());
// lit-obj
function lc_275(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({ a: v275 }).a;
    got.push(attempt(f));
    const v275 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(275, lc_275());
// lit-obj-other
function lc_276(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => ({ a: v276, b: 1 }).b;
    got.push(attempt(f));
    const v276 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(276, lc_276());
// lit-obj-short-unused
function lc_277(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = { a: v277 }; return 1; })();
    got.push(attempt(f));
    const v277 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(277, lc_277());
// lit-arr-unused
function lc_278(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (() => { const q = [v278]; return 1; })();
    got.push(attempt(f));
    const v278 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(278, lc_278());
// and-false
function lc_279(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v279 && false);
    got.push(attempt(f));
    const v279 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(279, lc_279());
// tern-same
function lc_280(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 2; at++) {
    const f = (): any => (v280 ? 1 : 1);
    got.push(attempt(f));
    const v280 = 3;
    got.push(attempt(f));
  }
  return got;
}
check(280, lc_280());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
