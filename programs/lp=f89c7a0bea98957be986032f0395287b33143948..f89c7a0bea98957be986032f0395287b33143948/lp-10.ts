const want: Record<number, string> = {"181":"s10-20-30|!ReferenceError|s10-20-30","182":"n30|!ReferenceError|n30","183":"n7|!ReferenceError|n7","184":"n2|!ReferenceError|n2","185":"n0|!ReferenceError|n0","186":"sb|!ReferenceError|sb","187":"n1|!ReferenceError|n1","188":"n2|!ReferenceError|n2","189":"n7|!ReferenceError|n7","190":"n2|!ReferenceError|n2","191":"n0|!ReferenceError|n0","192":"n2|!ReferenceError|n2","193":"n2|!ReferenceError|n2","194":"n1|!ReferenceError|n1","195":"btrue|!ReferenceError|btrue","196":"n3|!ReferenceError|n3","197":"n3|!ReferenceError|n3","198":"n1|!ReferenceError|n1","199":"btrue|!ReferenceError|btrue","200":"n2|!ReferenceError|n2"};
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
function lp_181(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v181 = [10, 20, 30];
          got.push(show(v181.join("-")));
          break;
        default:
          got.push(show(v181.join("-")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(181, lp_181());
// arr-mathmax
function lp_182(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v182 = [10, 20, 30];
          got.push(show(Math.max(...v182)));
          break;
        default:
          got.push(show(Math.max(...v182)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(182, lp_182());
// arr-callspread
function lp_183(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v183 = [3, 4];
          got.push(show(named(...(v183 as [number, number]))));
          break;
        default:
          got.push(show(named(...(v183 as [number, number]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(183, lp_183());
// arr-pushspread
function lp_184(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v184 = [3, 4];
          got.push(show((() => { const q: number[] = []; q.push(...v184); return q.length; })()));
          break;
        default:
          got.push(show((() => { const q: number[] = []; q.push(...v184); return q.length; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(184, lp_184());
// arr-empty
function lp_185(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v185 = [] as any[];
          got.push(show(v185.length));
          break;
        default:
          got.push(show(v185.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(185, lp_185());
// arr-strings
function lp_186(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v186 = ["a", "b"];
          got.push(show(v186[1]));
          break;
        default:
          got.push(show(v186[1]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(186, lp_186());
// u8-0
function lp_187(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v187 = new Uint8Array([1, 2]);
          got.push(show(v187[0]));
          break;
        default:
          got.push(show(v187[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(187, lp_187());
// u8-length
function lp_188(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v188 = new Uint8Array([1, 2]);
          got.push(show(v188.length));
          break;
        default:
          got.push(show(v188.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(188, lp_188());
// u8-set
function lp_189(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v189 = new Uint8Array([1, 2]);
          got.push(show((v189[0] = 7)));
          break;
        default:
          got.push(show((v189[0] = 7)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(189, lp_189());
// u8-bytelen
function lp_190(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v190 = new Uint8Array([1, 2]);
          got.push(show(v190.byteLength));
          break;
        default:
          got.push(show(v190.byteLength));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(190, lp_190());
// f64-0
function lp_191(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v191 = new Float64Array(2);
          got.push(show(v191[0]));
          break;
        default:
          got.push(show(v191[0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(191, lp_191());
// map-get
function lp_192(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v192 = new Map([[1, 2]]);
          got.push(show(v192.get(1)));
          break;
        default:
          got.push(show(v192.get(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(192, lp_192());
// map-set
function lp_193(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v193 = new Map([[1, 2]]);
          got.push(show(v193.set(3, 4).size));
          break;
        default:
          got.push(show(v193.set(3, 4).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(193, lp_193());
// map-size
function lp_194(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v194 = new Map([[1, 2]]);
          got.push(show(v194.size));
          break;
        default:
          got.push(show(v194.size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(194, lp_194());
// map-has
function lp_195(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v195 = new Map([[1, 2]]);
          got.push(show(v195.has(1)));
          break;
        default:
          got.push(show(v195.has(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(195, lp_195());
// map-forof
function lp_196(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v196 = new Map([[1, 2]]);
          got.push(show((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; for (const [k, v] of v196) s += k + v; return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(196, lp_196());
// map-foreach
function lp_197(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v197 = new Map([[1, 2]]);
          got.push(show((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()));
          break;
        default:
          got.push(show((() => { let s = 0; v197.forEach((v, k) => { s += k + v; }); return s; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(197, lp_197());
// map-clear
function lp_198(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v198 = new Map([[1, 2]]);
          got.push(show((v198.clear(), 1)));
          break;
        default:
          got.push(show((v198.clear(), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(198, lp_198());
// set-has
function lp_199(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v199 = new Set([1]);
          got.push(show(v199.has(1)));
          break;
        default:
          got.push(show(v199.has(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(199, lp_199());
// set-add
function lp_200(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v200 = new Set([1]);
          got.push(show(v200.add(2).size));
          break;
        default:
          got.push(show(v200.add(2).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(200, lp_200());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
