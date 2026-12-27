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
async function as_261(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v261 = 3;
      return (v261, 1);
    default:
      return (v261, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_261(at))); check(261, got); }
// comma-fn
async function as_262(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v262 = named;
      return (v262, 1);
    default:
      return (v262, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_262(at))); check(262, got); }
// comma-obj
async function as_263(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v263 = { x: 1 };
      return (v263, 1);
    default:
      return (v263, 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_263(at))); check(263, got); }
// stmt
async function as_264(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v264 = 3;
      return (() => { v264; return 1; })();
    default:
      return (() => { v264; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_264(at))); check(264, got); }
// stmt-fn
async function as_265(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v265 = named;
      return (() => { v265; return 1; })();
    default:
      return (() => { v265; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_265(at))); check(265, got); }
// stmt-obj
async function as_266(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v266 = { x: 1 };
      return (() => { v266.x; return 1; })();
    default:
      return (() => { v266.x; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_266(at))); check(266, got); }
// stmt-arr
async function as_267(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v267 = [1, 2];
      return (() => { v267.length; v267[0]; return 1; })();
    default:
      return (() => { v267.length; v267[0]; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_267(at))); check(267, got); }
// stmt-unused-let
async function as_268(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v268 = 3;
      return (() => { const q = v268; return 1; })();
    default:
      return (() => { const q = v268; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_268(at))); check(268, got); }
// stmt-unused-obj
async function as_269(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v269 = { x: 1 };
      return (() => { const q = v269; return 1; })();
    default:
      return (() => { const q = v269; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_269(at))); check(269, got); }
// stmt-unused-fn
async function as_270(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v270 = named;
      return (() => { const q = v270; return 1; })();
    default:
      return (() => { const q = v270; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_270(at))); check(270, got); }
// copy-call
async function as_271(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v271 = named;
      return (() => { const q = v271; return q(3, 4); })();
    default:
      return (() => { const q = v271; return q(3, 4); })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_271(at))); check(271, got); }
// copy-num
async function as_272(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v272 = 3;
      return (() => { const q = v272; return q + 1; })();
    default:
      return (() => { const q = v272; return q + 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_272(at))); check(272, got); }
// lit-arr
async function as_273(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v273 = 3;
      return [v273].length;
    default:
      return [v273].length;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_273(at))); check(273, got); }
// lit-arr0
async function as_274(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v274 = 3;
      return [v274, 1][1];
    default:
      return [v274, 1][1];
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_274(at))); check(274, got); }
// lit-obj
async function as_275(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v275 = 3;
      return ({ a: v275 }).a;
    default:
      return ({ a: v275 }).a;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_275(at))); check(275, got); }
// lit-obj-other
async function as_276(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v276 = 3;
      return ({ a: v276, b: 1 }).b;
    default:
      return ({ a: v276, b: 1 }).b;
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_276(at))); check(276, got); }
// lit-obj-short-unused
async function as_277(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v277 = 3;
      return (() => { const q = { a: v277 }; return 1; })();
    default:
      return (() => { const q = { a: v277 }; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_277(at))); check(277, got); }
// lit-arr-unused
async function as_278(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v278 = 3;
      return (() => { const q = [v278]; return 1; })();
    default:
      return (() => { const q = [v278]; return 1; })();
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_278(at))); check(278, got); }
// and-false
async function as_279(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v279 = 3;
      return (v279 && false);
    default:
      return (v279 && false);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_279(at))); check(279, got); }
// tern-same
async function as_280(at: number): Promise<any> {
  await 0;
  switch (at) {
    case 0:
      const v280 = 3;
      return (v280 ? 1 : 1);
    default:
      return (v280 ? 1 : 1);
  }
}
{ const got: string[] = []; for (const at of [1, 0, 1]) got.push(await attemptAsync(() => as_280(at))); check(280, got); }
console.log("cases " + count);
console.log(bad === "" ? "ok" : "bad" + ids + " |" + bad);
