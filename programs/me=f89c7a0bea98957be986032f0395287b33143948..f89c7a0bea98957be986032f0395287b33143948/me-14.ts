import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"261":"!ReferenceError|n1|!ReferenceError","262":"!ReferenceError|n1|!ReferenceError","263":"!ReferenceError|n1|!ReferenceError","264":"!ReferenceError|n1|!ReferenceError","265":"!ReferenceError|n1|!ReferenceError","266":"!ReferenceError|n1|!ReferenceError","267":"!ReferenceError|n1|!ReferenceError","268":"!ReferenceError|n1|!ReferenceError","269":"!ReferenceError|n1|!ReferenceError","270":"!ReferenceError|n1|!ReferenceError","271":"!ReferenceError|n7|!ReferenceError","272":"!ReferenceError|n4|!ReferenceError","273":"!ReferenceError|n1|!ReferenceError","274":"!ReferenceError|n1|!ReferenceError","275":"!ReferenceError|n3|!ReferenceError","276":"!ReferenceError|n1|!ReferenceError","277":"!ReferenceError|n1|!ReferenceError","278":"!ReferenceError|n1|!ReferenceError","279":"!ReferenceError|bfalse|!ReferenceError","280":"!ReferenceError|n1|!ReferenceError"};
const pair: readonly [number, number] = [3, 4];
const one: any = [1];
const scratch: number[] = [1, 2, 3];
const bytes = new Uint8Array([1, 2, 3]);
const rec: any = { x: 1, y: 2 };
const table = { add(a: any, b: any): any { return a + b; } };
let marks = 0;
async function attemptAsync(f: () => Promise<any>): Promise<string> { try { return show(await f()); } catch (e) { return "!" + (e as any)?.name; } }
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
const aliasKeys = Object.keys;
function typedAdd(a: number, b: number): number { return a + b; }
function typedLess(a: number, b: number): boolean { return a < b; }
function typedStr(a: string): string { return a + "z"; }
function* genFn(): any { yield 1; }
async function asyncFn(): Promise<number> { return 1; }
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
class Me_261 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v261 = 3;
        return (v261, 1);
      default:
        return (v261, 1);
    }
  }
}
const me_261 = new Me_261();
check(261, [attempt(() => me_261.run(1)), attempt(() => me_261.run(0)), attempt(() => me_261.run(1))]);
// comma-fn
class Me_262 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v262 = named;
        return (v262, 1);
      default:
        return (v262, 1);
    }
  }
}
const me_262 = new Me_262();
check(262, [attempt(() => me_262.run(1)), attempt(() => me_262.run(0)), attempt(() => me_262.run(1))]);
// comma-obj
class Me_263 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v263 = { x: 1 };
        return (v263, 1);
      default:
        return (v263, 1);
    }
  }
}
const me_263 = new Me_263();
check(263, [attempt(() => me_263.run(1)), attempt(() => me_263.run(0)), attempt(() => me_263.run(1))]);
// stmt
class Me_264 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v264 = 3;
        return (() => { v264; return 1; })();
      default:
        return (() => { v264; return 1; })();
    }
  }
}
const me_264 = new Me_264();
check(264, [attempt(() => me_264.run(1)), attempt(() => me_264.run(0)), attempt(() => me_264.run(1))]);
// stmt-fn
class Me_265 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v265 = named;
        return (() => { v265; return 1; })();
      default:
        return (() => { v265; return 1; })();
    }
  }
}
const me_265 = new Me_265();
check(265, [attempt(() => me_265.run(1)), attempt(() => me_265.run(0)), attempt(() => me_265.run(1))]);
// stmt-obj
class Me_266 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v266 = { x: 1 };
        return (() => { v266.x; return 1; })();
      default:
        return (() => { v266.x; return 1; })();
    }
  }
}
const me_266 = new Me_266();
check(266, [attempt(() => me_266.run(1)), attempt(() => me_266.run(0)), attempt(() => me_266.run(1))]);
// stmt-arr
class Me_267 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v267 = [1, 2];
        return (() => { v267.length; v267[0]; return 1; })();
      default:
        return (() => { v267.length; v267[0]; return 1; })();
    }
  }
}
const me_267 = new Me_267();
check(267, [attempt(() => me_267.run(1)), attempt(() => me_267.run(0)), attempt(() => me_267.run(1))]);
// stmt-unused-let
class Me_268 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v268 = 3;
        return (() => { const q = v268; return 1; })();
      default:
        return (() => { const q = v268; return 1; })();
    }
  }
}
const me_268 = new Me_268();
check(268, [attempt(() => me_268.run(1)), attempt(() => me_268.run(0)), attempt(() => me_268.run(1))]);
// stmt-unused-obj
class Me_269 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v269 = { x: 1 };
        return (() => { const q = v269; return 1; })();
      default:
        return (() => { const q = v269; return 1; })();
    }
  }
}
const me_269 = new Me_269();
check(269, [attempt(() => me_269.run(1)), attempt(() => me_269.run(0)), attempt(() => me_269.run(1))]);
// stmt-unused-fn
class Me_270 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v270 = named;
        return (() => { const q = v270; return 1; })();
      default:
        return (() => { const q = v270; return 1; })();
    }
  }
}
const me_270 = new Me_270();
check(270, [attempt(() => me_270.run(1)), attempt(() => me_270.run(0)), attempt(() => me_270.run(1))]);
// copy-call
class Me_271 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v271 = named;
        return (() => { const q = v271; return q(3, 4); })();
      default:
        return (() => { const q = v271; return q(3, 4); })();
    }
  }
}
const me_271 = new Me_271();
check(271, [attempt(() => me_271.run(1)), attempt(() => me_271.run(0)), attempt(() => me_271.run(1))]);
// copy-num
class Me_272 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v272 = 3;
        return (() => { const q = v272; return q + 1; })();
      default:
        return (() => { const q = v272; return q + 1; })();
    }
  }
}
const me_272 = new Me_272();
check(272, [attempt(() => me_272.run(1)), attempt(() => me_272.run(0)), attempt(() => me_272.run(1))]);
// lit-arr
class Me_273 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v273 = 3;
        return [v273].length;
      default:
        return [v273].length;
    }
  }
}
const me_273 = new Me_273();
check(273, [attempt(() => me_273.run(1)), attempt(() => me_273.run(0)), attempt(() => me_273.run(1))]);
// lit-arr0
class Me_274 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v274 = 3;
        return [v274, 1][1];
      default:
        return [v274, 1][1];
    }
  }
}
const me_274 = new Me_274();
check(274, [attempt(() => me_274.run(1)), attempt(() => me_274.run(0)), attempt(() => me_274.run(1))]);
// lit-obj
class Me_275 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v275 = 3;
        return ({ a: v275 }).a;
      default:
        return ({ a: v275 }).a;
    }
  }
}
const me_275 = new Me_275();
check(275, [attempt(() => me_275.run(1)), attempt(() => me_275.run(0)), attempt(() => me_275.run(1))]);
// lit-obj-other
class Me_276 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v276 = 3;
        return ({ a: v276, b: 1 }).b;
      default:
        return ({ a: v276, b: 1 }).b;
    }
  }
}
const me_276 = new Me_276();
check(276, [attempt(() => me_276.run(1)), attempt(() => me_276.run(0)), attempt(() => me_276.run(1))]);
// lit-obj-short-unused
class Me_277 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v277 = 3;
        return (() => { const q = { a: v277 }; return 1; })();
      default:
        return (() => { const q = { a: v277 }; return 1; })();
    }
  }
}
const me_277 = new Me_277();
check(277, [attempt(() => me_277.run(1)), attempt(() => me_277.run(0)), attempt(() => me_277.run(1))]);
// lit-arr-unused
class Me_278 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v278 = 3;
        return (() => { const q = [v278]; return 1; })();
      default:
        return (() => { const q = [v278]; return 1; })();
    }
  }
}
const me_278 = new Me_278();
check(278, [attempt(() => me_278.run(1)), attempt(() => me_278.run(0)), attempt(() => me_278.run(1))]);
// and-false
class Me_279 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v279 = 3;
        return (v279 && false);
      default:
        return (v279 && false);
    }
  }
}
const me_279 = new Me_279();
check(279, [attempt(() => me_279.run(1)), attempt(() => me_279.run(0)), attempt(() => me_279.run(1))]);
// tern-same
class Me_280 {
  run(at: number): any {
    switch (at) {
      case 0:
        const v280 = 3;
        return (v280 ? 1 : 1);
      default:
        return (v280 ? 1 : 1);
    }
  }
}
const me_280 = new Me_280();
check(280, [attempt(() => me_280.run(1)), attempt(() => me_280.run(0)), attempt(() => me_280.run(1))]);
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
