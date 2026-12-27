const want: Record<number, string> = {"261":"n1|!ReferenceError|n1","262":"n1|!ReferenceError|n1","263":"n1|!ReferenceError|n1","264":"n1|!ReferenceError|n1","265":"n1|!ReferenceError|n1","266":"n1|!ReferenceError|n1","267":"n1|!ReferenceError|n1","268":"n1|!ReferenceError|n1","269":"n1|!ReferenceError|n1","270":"n1|!ReferenceError|n1","271":"n7|!ReferenceError|n7","272":"n4|!ReferenceError|n4","273":"n1|!ReferenceError|n1","274":"n1|!ReferenceError|n1","275":"n3|!ReferenceError|n3","276":"n1|!ReferenceError|n1","277":"n1|!ReferenceError|n1","278":"n1|!ReferenceError|n1","279":"bfalse|!ReferenceError|bfalse","280":"n1|!ReferenceError|n1"};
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
function lp_261(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v261 = 3;
          got.push(show((v261, 1)));
          break;
        default:
          got.push(show((v261, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(261, lp_261());
// comma-fn
function lp_262(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v262 = named;
          got.push(show((v262, 1)));
          break;
        default:
          got.push(show((v262, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(262, lp_262());
// comma-obj
function lp_263(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v263 = { x: 1 };
          got.push(show((v263, 1)));
          break;
        default:
          got.push(show((v263, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(263, lp_263());
// stmt
function lp_264(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v264 = 3;
          got.push(show((() => { v264; return 1; })()));
          break;
        default:
          got.push(show((() => { v264; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(264, lp_264());
// stmt-fn
function lp_265(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v265 = named;
          got.push(show((() => { v265; return 1; })()));
          break;
        default:
          got.push(show((() => { v265; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(265, lp_265());
// stmt-obj
function lp_266(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v266 = { x: 1 };
          got.push(show((() => { v266.x; return 1; })()));
          break;
        default:
          got.push(show((() => { v266.x; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(266, lp_266());
// stmt-arr
function lp_267(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v267 = [1, 2];
          got.push(show((() => { v267.length; v267[0]; return 1; })()));
          break;
        default:
          got.push(show((() => { v267.length; v267[0]; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(267, lp_267());
// stmt-unused-let
function lp_268(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v268 = 3;
          got.push(show((() => { const q = v268; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v268; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(268, lp_268());
// stmt-unused-obj
function lp_269(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v269 = { x: 1 };
          got.push(show((() => { const q = v269; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v269; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(269, lp_269());
// stmt-unused-fn
function lp_270(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v270 = named;
          got.push(show((() => { const q = v270; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = v270; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(270, lp_270());
// copy-call
function lp_271(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v271 = named;
          got.push(show((() => { const q = v271; return q(3, 4); })()));
          break;
        default:
          got.push(show((() => { const q = v271; return q(3, 4); })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(271, lp_271());
// copy-num
function lp_272(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v272 = 3;
          got.push(show((() => { const q = v272; return q + 1; })()));
          break;
        default:
          got.push(show((() => { const q = v272; return q + 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(272, lp_272());
// lit-arr
function lp_273(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v273 = 3;
          got.push(show([v273].length));
          break;
        default:
          got.push(show([v273].length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(273, lp_273());
// lit-arr0
function lp_274(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v274 = 3;
          got.push(show([v274, 1][1]));
          break;
        default:
          got.push(show([v274, 1][1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(274, lp_274());
// lit-obj
function lp_275(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v275 = 3;
          got.push(show(({ a: v275 }).a));
          break;
        default:
          got.push(show(({ a: v275 }).a));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(275, lp_275());
// lit-obj-other
function lp_276(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v276 = 3;
          got.push(show(({ a: v276, b: 1 }).b));
          break;
        default:
          got.push(show(({ a: v276, b: 1 }).b));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(276, lp_276());
// lit-obj-short-unused
function lp_277(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v277 = 3;
          got.push(show((() => { const q = { a: v277 }; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = { a: v277 }; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(277, lp_277());
// lit-arr-unused
function lp_278(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v278 = 3;
          got.push(show((() => { const q = [v278]; return 1; })()));
          break;
        default:
          got.push(show((() => { const q = [v278]; return 1; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(278, lp_278());
// and-false
function lp_279(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v279 = 3;
          got.push(show((v279 && false)));
          break;
        default:
          got.push(show((v279 && false)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(279, lp_279());
// tern-same
function lp_280(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v280 = 3;
          got.push(show((v280 ? 1 : 1)));
          break;
        default:
          got.push(show((v280 ? 1 : 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(280, lp_280());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
