const want: Record<number, string> = {"281":"n3|!ReferenceError|n3","282":"n1|!ReferenceError|n1","283":"n7|!ReferenceError|n7","284":"n3|!ReferenceError|n3","285":"n3|!ReferenceError|n3","286":"n1|!ReferenceError|n1","287":"n7|!ReferenceError|n7","288":"n3|!ReferenceError|n3","289":"!RangeError|!ReferenceError|!RangeError","290":"n7|!ReferenceError|n7","291":"n7|!ReferenceError|n7","292":"n7|!ReferenceError|n7","293":"n7|!ReferenceError|n7","294":"n7|!ReferenceError|n7","295":"n7|!ReferenceError|n7","296":"n5|!ReferenceError|n5","297":"n3|!ReferenceError|n3","298":"n4|!ReferenceError|n4","299":"n4|!ReferenceError|n4","300":"n4|!ReferenceError|n4"};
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
// default-param
function lp_281(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v281 = 3;
          got.push(show(((a: any = v281) => a)()));
          break;
        default:
          got.push(show(((a: any = v281) => a)()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(281, lp_281());
// default-param-unused
function lp_282(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v282 = 3;
          got.push(show(((a: any = v282) => 1)()));
          break;
        default:
          got.push(show(((a: any = v282) => 1)()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(282, lp_282());
// default-fn
function lp_283(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v283 = named;
          got.push(show(((f: any = v283) => f(3, 4))()));
          break;
        default:
          got.push(show(((f: any = v283) => f(3, 4))()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(283, lp_283());
// default-pattern
function lp_284(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v284 = 3;
          got.push(show((() => { const { a = v284 } = {} as any; return a; })()));
          break;
        default:
          got.push(show((() => { const { a = v284 } = {} as any; return a; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(284, lp_284());
// default-pattern-arr
function lp_285(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v285 = 3;
          got.push(show((() => { const [a = v285] = [] as any[]; return a; })()));
          break;
        default:
          got.push(show((() => { const [a = v285] = [] as any[]; return a; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(285, lp_285());
// error-cause
function lp_286(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v286 = { cause: 1 };
          got.push(show(new Error("x", v286).cause));
          break;
        default:
          got.push(show(new Error("x", v286).cause));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(286, lp_286());
// json-opt
function lp_287(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v287 = 2;
          got.push(show(JSON.stringify([1], null, v287).length));
          break;
        default:
          got.push(show(JSON.stringify([1], null, v287).length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(287, lp_287());
// gen
function lp_288(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v288 = 3;
          got.push(show([...(function* () { yield v288; })()][0]));
          break;
        default:
          got.push(show([...(function* () { yield v288; })()][0]));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(288, lp_288());
// throw
function lp_289(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v289 = new RangeError("m");
          got.push(show((() => { throw v289; })()));
          break;
        default:
          got.push(show((() => { throw v289; })()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(289, lp_289());
// paren-call
function lp_290(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v290 = named;
          got.push(show((v290)(3, 4)));
          break;
        default:
          got.push(show((v290)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(290, lp_290());
// seq-call
function lp_291(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v291 = named;
          got.push(show((0, v291)(3, 4)));
          break;
        default:
          got.push(show((0, v291)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(291, lp_291());
// tern-call
function lp_292(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v292 = named;
          got.push(show((one ? v292 : id)(3, 4)));
          break;
        default:
          got.push(show((one ? v292 : id)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(292, lp_292());
// as-call
function lp_293(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v293 = named;
          got.push(show((v293 as any)(3, 4)));
          break;
        default:
          got.push(show((v293 as any)(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(293, lp_293());
// fn-prop
function lp_294(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v294 = { f: named };
          got.push(show(v294.f(3, 4)));
          break;
        default:
          got.push(show(v294.f(3, 4)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(294, lp_294());
// fn-prop-spread
function lp_295(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v295 = { f: named };
          got.push(show(v295.f(...pair)));
          break;
        default:
          got.push(show(v295.f(...pair)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(295, lp_295());
// let-set
function lp_296(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v296 = 3;
          got.push(show((v296 = 5)));
          break;
        default:
          got.push(show((v296 = 5)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(296, lp_296());
// let-inc
function lp_297(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v297 = 3;
          got.push(show(v297++));
          break;
        default:
          got.push(show(v297++));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(297, lp_297());
// let-preinc
function lp_298(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v298 = 3;
          got.push(show(++v298));
          break;
        default:
          got.push(show(++v298));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(298, lp_298());
// let-add
function lp_299(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v299 = 3;
          got.push(show((v299 += 1)));
          break;
        default:
          got.push(show((v299 += 1)));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(299, lp_299());
// let-read
function lp_300(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          let v300 = 3;
          got.push(show(v300 + 1));
          break;
        default:
          got.push(show(v300 + 1));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(300, lp_300());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
