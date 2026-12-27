const want: Record<number, string> = {"1":"n7|!ReferenceError|n7","2":"nNaN|!ReferenceError|nNaN","3":"n7|!ReferenceError|n7","4":"n7|!ReferenceError|n7","5":"n7|!ReferenceError|n7","6":"n7|!ReferenceError|n7","7":"n10|!ReferenceError|n10","8":"n7|!ReferenceError|n7","9":"n7|!ReferenceError|n7","10":"n7|!ReferenceError|n7","11":"n7|!ReferenceError|n7","12":"n7|!ReferenceError|n7","13":"n7|!ReferenceError|n7","14":"n2|!ReferenceError|n2","15":"n2|!ReferenceError|n2","16":"n2|!ReferenceError|n2","17":"n13|!ReferenceError|n13","18":"n2|!ReferenceError|n2","19":"n7|!ReferenceError|n7","20":"n7|!ReferenceError|n7"};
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
function lp_1(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(1, lp_1());
// call-decl-1
function lp_2(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(2, lp_2());
// call-decl-3
function lp_3(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(3, lp_3());
// call-args-first
function lp_4(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(4, lp_4());
// call-arrow
function lp_5(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(5, lp_5());
// call-arrow-args
function lp_6(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(6, lp_6());
// call-block-arrow
function lp_7(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(7, lp_7());
// call-fnexpr
function lp_8(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(8, lp_8());
// call-const-arrow
function lp_9(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(9, lp_9());
// call-method-value
function lp_10(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(10, lp_10());
// call-opt
function lp_11(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(11, lp_11());
// spread-decl
function lp_12(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(12, lp_12());
// spread-arrow
function lp_13(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(13, lp_13());
// spread-rest
function lp_14(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(14, lp_14());
// spread-mixed
function lp_15(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(15, lp_15());
// call-rest
function lp_16(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(16, lp_16());
// call-default
function lp_17(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(17, lp_17());
// call-args-obj
function lp_18(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(18, lp_18());
// dot-call
function lp_19(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(19, lp_19());
// dot-apply
function lp_20(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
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
  return got;
}
check(20, lp_20());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
