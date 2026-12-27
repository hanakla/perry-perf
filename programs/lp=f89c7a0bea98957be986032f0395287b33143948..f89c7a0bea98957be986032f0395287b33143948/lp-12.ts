const want: Record<number, string> = {"221":"n2|!ReferenceError|n2","222":"n1|!ReferenceError|n1","223":"n12|!ReferenceError|n12","224":"n12|!ReferenceError|n12","225":"s12|!ReferenceError|s12","226":"s[1]|!ReferenceError|s[1]","227":"sobject|!ReferenceError|sobject","228":"n2|!ReferenceError|n2","229":"n2|!ReferenceError|n2","230":"btrue|!ReferenceError|btrue","231":"s[1]|!ReferenceError|s[1]","232":"n1|!ReferenceError|n1","233":"btrue|!ReferenceError|btrue","234":"n0|!ReferenceError|n0","235":"n3|!ReferenceError|n3","236":"sm|!ReferenceError|sm","237":"n3|!ReferenceError|n3","238":"s/c|!ReferenceError|s/c","239":"n5|!ReferenceError|n5","240":"n2|!ReferenceError|n2"};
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
// b-max
function lp_221(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v221 = Math.max;
          got.push(show(v221(1, 2)));
          break;
        default:
          got.push(show(v221(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(221, lp_221());
// b-floor
function lp_222(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v222 = Math.floor;
          got.push(show(v222(1.5)));
          break;
        default:
          got.push(show(v222(1.5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(222, lp_222());
// b-parseint
function lp_223(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v223 = parseInt;
          got.push(show(v223("12")));
          break;
        default:
          got.push(show(v223("12")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(223, lp_223());
// b-number
function lp_224(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v224 = Number;
          got.push(show(v224("12")));
          break;
        default:
          got.push(show(v224("12")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(224, lp_224());
// b-string
function lp_225(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v225 = String;
          got.push(show(v225(12)));
          break;
        default:
          got.push(show(v225(12)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(225, lp_225());
// b-stringify
function lp_226(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v226 = JSON.stringify;
          got.push(show(v226([1])));
          break;
        default:
          got.push(show(v226([1])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(226, lp_226());
// b-global
function lp_227(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v227 = globalThis;
          got.push(show(typeof v227.Math));
          break;
        default:
          got.push(show(typeof v227.Math));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(227, lp_227());
// b-global-max
function lp_228(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v228 = globalThis;
          got.push(show((v228 as any).Math.max(1, 2)));
          break;
        default:
          got.push(show((v228 as any).Math.max(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(228, lp_228());
// b-math
function lp_229(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v229 = Math;
          got.push(show(v229.max(1, 2)));
          break;
        default:
          got.push(show(v229.max(1, 2)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(229, lp_229());
// b-math-pi
function lp_230(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v230 = Math;
          got.push(show(v230.PI > 3));
          break;
        default:
          got.push(show(v230.PI > 3));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(230, lp_230());
// b-json
function lp_231(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v231 = JSON;
          got.push(show(v231.stringify([1])));
          break;
        default:
          got.push(show(v231.stringify([1])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(231, lp_231());
// b-object
function lp_232(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v232 = Object;
          got.push(show(v232.keys({ a: 1 }).length));
          break;
        default:
          got.push(show(v232.keys({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(232, lp_232());
// b-array
function lp_233(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v233 = Array;
          got.push(show(v233.isArray([])));
          break;
        default:
          got.push(show(v233.isArray([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(233, lp_233());
// b-newmap
function lp_234(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v234 = Map;
          got.push(show(new v234().size));
          break;
        default:
          got.push(show(new v234().size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(234, lp_234());
// b-newarr
function lp_235(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v235 = Array;
          got.push(show(new v235(3).length));
          break;
        default:
          got.push(show(new v235(3).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(235, lp_235());
// b-newerr
function lp_236(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v236 = Error;
          got.push(show(new v236("m").message));
          break;
        default:
          got.push(show(new v236("m").message));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(236, lp_236());
// b-newu8
function lp_237(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v237 = Uint8Array;
          got.push(show(new v237(3).length));
          break;
        default:
          got.push(show(new v237(3).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(237, lp_237());
// b-newurl
function lp_238(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v238 = globalThis.URL;
          got.push(show(new v238("http://a.b/c").pathname));
          break;
        default:
          got.push(show(new v238("http://a.b/c").pathname));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(238, lp_238());
// b-newdate
function lp_239(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v239 = Date;
          got.push(show(new v239(5).getTime()));
          break;
        default:
          got.push(show(new v239(5).getTime()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(239, lp_239());
// b-slice
function lp_240(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v240 = Array.prototype.slice;
          got.push(show(v240.call(pair).length));
          break;
        default:
          got.push(show(v240.call(pair).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(240, lp_240());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
