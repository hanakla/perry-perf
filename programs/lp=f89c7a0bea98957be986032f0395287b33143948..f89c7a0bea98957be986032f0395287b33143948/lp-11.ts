const want: Record<number, string> = {"201":"n1|!ReferenceError|n1","202":"bfalse|!ReferenceError|bfalse","203":"n6|!ReferenceError|n6","204":"btrue|!ReferenceError|btrue","205":"n5|!ReferenceError|n5","206":"btrue|!ReferenceError|btrue","207":"n1|!ReferenceError|n1","208":"scut|!ReferenceError|scut","209":"sa|!ReferenceError|sa","210":"n5|!ReferenceError|n5","211":"sm|!ReferenceError|sm","212":"n1|!ReferenceError|n1","213":"sobject|!ReferenceError|sobject","214":"n1|!ReferenceError|n1","215":"btrue|!ReferenceError|btrue","216":"sobject|!ReferenceError|sobject","217":"sobject|!ReferenceError|sobject","218":"sobject|!ReferenceError|sobject","219":"btrue|!ReferenceError|btrue","220":"n2|!ReferenceError|n2"};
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
// set-size
function lp_201(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v201 = new Set([1]);
          got.push(show(v201.size));
          break;
        default:
          got.push(show(v201.size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(201, lp_201());
// weakmap
function lp_202(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v202 = new WeakMap();
          got.push(show(v202.has({})));
          break;
        default:
          got.push(show(v202.has({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(202, lp_202());
// big-add
function lp_203(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v203 = 5n;
          got.push(show(v203 + 1n));
          break;
        default:
          got.push(show(v203 + 1n));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(203, lp_203());
// big-eq
function lp_204(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v204 = 5n;
          got.push(show(v204 === 5n));
          break;
        default:
          got.push(show(v204 === 5n));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(204, lp_204());
// big-value
function lp_205(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v205 = 5n;
          got.push(show(v205));
          break;
        default:
          got.push(show(v205));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(205, lp_205());
// re-test
function lp_206(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v206 = /a/;
          got.push(show(v206.test("a")));
          break;
        default:
          got.push(show(v206.test("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(206, lp_206());
// re-exec
function lp_207(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v207 = /a/;
          got.push(show(v207.exec("a")!.length));
          break;
        default:
          got.push(show(v207.exec("a")!.length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(207, lp_207());
// re-replace
function lp_208(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v208 = /a/;
          got.push(show("cat".replace(v208, "u")));
          break;
        default:
          got.push(show("cat".replace(v208, "u")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(208, lp_208());
// re-source
function lp_209(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v209 = /a/;
          got.push(show(v209.source));
          break;
        default:
          got.push(show(v209.source));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(209, lp_209());
// date
function lp_210(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v210 = new Date(5);
          got.push(show(v210.getTime()));
          break;
        default:
          got.push(show(v210.getTime()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(210, lp_210());
// err
function lp_211(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v211 = new Error("m");
          got.push(show(v211.message));
          break;
        default:
          got.push(show(v211.message));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(211, lp_211());
// proxy
function lp_212(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v212 = new Proxy({ x: 1 }, {});
          got.push(show(v212.x));
          break;
        default:
          got.push(show(v212.x));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(212, lp_212());
// weakref
function lp_213(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v213 = new WeakRef(table);
          got.push(show(typeof v213.deref()));
          break;
        default:
          got.push(show(typeof v213.deref()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(213, lp_213());
// b-keys
function lp_214(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v214 = Object.keys;
          got.push(show(v214({ a: 1 }).length));
          break;
        default:
          got.push(show(v214({ a: 1 }).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(214, lp_214());
// b-hasown
function lp_215(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v215 = Object.hasOwn;
          got.push(show(v215({ a: 1 }, "a")));
          break;
        default:
          got.push(show(v215({ a: 1 }, "a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(215, lp_215());
// b-defprop
function lp_216(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v216 = Object.defineProperty;
          got.push(show(typeof v216({}, "a", { value: 1 })));
          break;
        default:
          got.push(show(typeof v216({}, "a", { value: 1 })));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(216, lp_216());
// b-freeze
function lp_217(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v217 = Object.freeze;
          got.push(show(typeof v217({})));
          break;
        default:
          got.push(show(typeof v217({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(217, lp_217());
// b-assign
function lp_218(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v218 = Object.assign;
          got.push(show(typeof v218({}, {})));
          break;
        default:
          got.push(show(typeof v218({}, {})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(218, lp_218());
// b-isarray
function lp_219(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v219 = Array.isArray;
          got.push(show(v219([])));
          break;
        default:
          got.push(show(v219([])));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(219, lp_219());
// b-arrayfrom
function lp_220(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v220 = Array.from;
          got.push(show(v220([1, 2]).length));
          break;
        default:
          got.push(show(v220([1, 2]).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(220, lp_220());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
