import fs from 'node:fs';
import path from 'node:path';
const want: Record<number, string> = {"328":"sobject|!ReferenceError|sobject","329":"sobject|!ReferenceError|sobject","330":"sobject|!ReferenceError|sobject","331":"s1|!ReferenceError|s1","332":"s/c|!ReferenceError|s/c","333":"s1|!ReferenceError|s1","334":"n2|!ReferenceError|n2","335":"sA|!ReferenceError|sA","336":"n2|!ReferenceError|n2","337":"sobject|!ReferenceError|sobject","338":"btrue|!ReferenceError|btrue","339":"sx|!ReferenceError|sx","340":"btrue|!ReferenceError|btrue","341":"btrue|!ReferenceError|btrue","342":"sa/b|!ReferenceError|sa/b","343":"sb|!ReferenceError|sb","344":"n5|!ReferenceError|n5","345":"n5|!ReferenceError|n5","346":"bfalse|!ReferenceError|bfalse","347":"sfunction|!ReferenceError|sfunction"};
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
// w-headers
function lp_328(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v328 = globalThis.Headers;
          got.push(show(typeof new v328()));
          break;
        default:
          got.push(show(typeof new v328()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(328, lp_328());
// w-request
function lp_329(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v329 = globalThis.Request;
          got.push(show(typeof new v329("http://a.b/")));
          break;
        default:
          got.push(show(typeof new v329("http://a.b/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(329, lp_329());
// w-response
function lp_330(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v330 = globalThis.Response;
          got.push(show(typeof new v330("x")));
          break;
        default:
          got.push(show(typeof new v330("x")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(330, lp_330());
// w-usp
function lp_331(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v331 = URLSearchParams;
          got.push(show(new v331("a=1").get("a")));
          break;
        default:
          got.push(show(new v331("a=1").get("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(331, lp_331());
// w-url
function lp_332(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v332 = URL;
          got.push(show(new v332("http://a.b/c").pathname));
          break;
        default:
          got.push(show(new v332("http://a.b/c").pathname));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(332, lp_332());
// w-gusp
function lp_333(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v333 = globalThis.URLSearchParams;
          got.push(show(new v333("a=1").get("a")));
          break;
        default:
          got.push(show(new v333("a=1").get("a")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(333, lp_333());
// w-enc
function lp_334(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v334 = globalThis.TextEncoder;
          got.push(show(new v334().encode("ab").length));
          break;
        default:
          got.push(show(new v334().encode("ab").length));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(334, lp_334());
// w-dec
function lp_335(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v335 = globalThis.TextDecoder;
          got.push(show(new v335().decode(new Uint8Array([65]))));
          break;
        default:
          got.push(show(new v335().decode(new Uint8Array([65]))));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(335, lp_335());
// w-blob
function lp_336(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v336 = globalThis.Blob;
          got.push(show(new v336(["ab"]).size));
          break;
        default:
          got.push(show(new v336(["ab"]).size));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(336, lp_336());
// w-json
function lp_337(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v337 = Response.json;
          got.push(show(typeof v337({})));
          break;
        default:
          got.push(show(typeof v337({})));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(337, lp_337());
// w-url-static
function lp_338(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v338 = URL;
          got.push(show(v338.canParse("http://a.b")));
          break;
        default:
          got.push(show(v338.canParse("http://a.b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(338, lp_338());
// w-event
function lp_339(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v339 = Event;
          got.push(show(new v339("x").type));
          break;
        default:
          got.push(show(new v339("x").type));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(339, lp_339());
// n-exists
function lp_340(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v340 = fs.existsSync;
          got.push(show(v340("/")));
          break;
        default:
          got.push(show(v340("/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(340, lp_340());
// n-fs
function lp_341(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v341 = fs;
          got.push(show(v341.existsSync("/")));
          break;
        default:
          got.push(show(v341.existsSync("/")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(341, lp_341());
// n-join
function lp_342(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v342 = path.join;
          got.push(show(v342("a", "b")));
          break;
        default:
          got.push(show(v342("a", "b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(342, lp_342());
// n-path
function lp_343(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v343 = path;
          got.push(show(v343.basename("/a/b")));
          break;
        default:
          got.push(show(v343.basename("/a/b")));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(343, lp_343());
// ce-static
function lp_344(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v344 = class { static s = 5; };
          got.push(show(v344.s));
          break;
        default:
          got.push(show(v344.s));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(344, lp_344());
// ce-static-method
function lp_345(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v345 = class { static m(): number { return 5; } };
          got.push(show(v345.m()));
          break;
        default:
          got.push(show(v345.m()));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(345, lp_345());
// ce-instanceof
function lp_346(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v346 = class { x = 5; };
          got.push(show(({} as any) instanceof v346));
          break;
        default:
          got.push(show(({} as any) instanceof v346));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(346, lp_346());
// ce-typeof
function lp_347(): string[] {
  const got: string[] = [];
  for (let at = 0; at < 3; at++) {
    try {
      switch (at) {
        case 0:
        case 2:
          const v347 = class { x = 5; };
          got.push(show(typeof v347));
          break;
        default:
          got.push(show(typeof v347));
      }
    } catch (e) {
      got.push("!" + (e as any)?.name);
    }
  }
  return got;
}
check(347, lp_347());
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
