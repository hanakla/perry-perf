const want: Record<number, string> = {"241":"btrue|!ReferenceError|btrue","242":"s[object Number]|!ReferenceError|s[object Number]","243":"sA|!ReferenceError|sA","244":"sfunction|!ReferenceError|sfunction","245":"sobject|!ReferenceError|sobject","246":"ssymbol|!ReferenceError|ssymbol","247":"sfunction|!ReferenceError|sfunction","248":"n2|!ReferenceError|n2","249":"sfunction|!ReferenceError|sfunction","250":"n3|!ReferenceError|n3","251":"n1|!ReferenceError|n1","252":"n1|!ReferenceError|n1","253":"n1|!ReferenceError|n1","254":"n1|!ReferenceError|n1","255":"n1|!ReferenceError|n1","256":"n1|!ReferenceError|n1","257":"n1|!ReferenceError|n1","258":"n11|!ReferenceError|n11","259":"n5|!ReferenceError|n5","260":"uundefined|!ReferenceError|uundefined"};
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
// b-hop
function lp_241(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v241 = Object.prototype.hasOwnProperty;
          got.push(show(v241.call({ a: 1 }, "a")));
          break;
        default:
          got.push(show(v241.call({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(241, lp_241());
// b-tostr
function lp_242(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v242 = Object.prototype.toString;
          got.push(show(v242.call(1)));
          break;
        default:
          got.push(show(v242.call(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(242, lp_242());
// b-fromcc
function lp_243(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v243 = String.fromCharCode;
          got.push(show(v243(65)));
          break;
        default:
          got.push(show(v243(65)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(243, lp_243());
// b-log
function lp_244(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v244 = console;
          got.push(show(typeof v244.log));
          break;
        default:
          got.push(show(typeof v244.log));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(244, lp_244());
// b-promise
function lp_245(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v245 = Promise;
          got.push(show(typeof v245.resolve(1)));
          break;
        default:
          got.push(show(typeof v245.resolve(1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(245, lp_245());
// b-symbol
function lp_246(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v246 = Symbol;
          got.push(show(typeof v246("a")));
          break;
        default:
          got.push(show(typeof v246("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(246, lp_246());
// p-proto-method
function lp_247(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v247 = Point.prototype;
          got.push(show(typeof v247.get));
          break;
        default:
          got.push(show(typeof v247.get));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(247, lp_247());
// p-proto-call
function lp_248(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v248 = Point.prototype.get;
          got.push(show(v248.call(point)));
          break;
        default:
          got.push(show(v248.call(point)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(248, lp_248());
// p-arr-proto
function lp_249(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v249 = Array.prototype;
          got.push(show(typeof v249.map));
          break;
        default:
          got.push(show(typeof v249.map));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(249, lp_249());
// pass-id
function lp_250(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v250 = 3;
          got.push(show(id(v250)));
          break;
        default:
          got.push(show(id(v250)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(250, lp_250());
// pass-ignored
function lp_251(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v251 = 3;
          got.push(show(ignore(v251)));
          break;
        default:
          got.push(show(ignore(v251)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(251, lp_251());
// pass-ignored-obj
function lp_252(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v252 = { x: 1 };
          got.push(show(ignore(v252)));
          break;
        default:
          got.push(show(ignore(v252)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(252, lp_252());
// pass-ignored-fn
function lp_253(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v253 = named;
          got.push(show(ignore(v253)));
          break;
        default:
          got.push(show(ignore(v253)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(253, lp_253());
// pass-ignored-2
function lp_254(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v254 = 3;
          got.push(show(second(v254, 1)));
          break;
        default:
          got.push(show(second(v254, 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(254, lp_254());
// pass-const-arrow
function lp_255(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v255 = 3;
          got.push(show(ignoreArrow(v255)));
          break;
        default:
          got.push(show(ignoreArrow(v255)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(255, lp_255());
// pass-method
function lp_256(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v256 = 3;
          got.push(show(point.ignore(v256)));
          break;
        default:
          got.push(show(point.ignore(v256)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(256, lp_256());
// pass-empty
function lp_257(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v257 = 3;
          got.push(show((empty(v257), 1)));
          break;
        default:
          got.push(show((empty(v257), 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(257, lp_257());
// pass-default
function lp_258(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v258 = 3;
          got.push(show(defaulted(1, v258)));
          break;
        default:
          got.push(show(defaulted(1, v258)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(258, lp_258());
// pass-ctor
function lp_259(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v259 = 3;
          got.push(show(new Point(v259).five()));
          break;
        default:
          got.push(show(new Point(v259).five()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(259, lp_259());
// void
function lp_260(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v260 = 3;
          got.push(show(void v260));
          break;
        default:
          got.push(show(void v260));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(260, lp_260());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
