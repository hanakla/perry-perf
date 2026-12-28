// Sources: what is read directly, and what must keep the iterator steps.
function two(s: any): string { const [a, b = "d"] = s; return `${typeof a}:${String(a)}|${typeof b}:${String(b)}`; }
function setOf(s: Set<any>): string { const [a, b = "d"] = s; return `${String(a)}|${String(b)}`; }
function strOf(s: string): string { const [a, b = "d"] = s; return `${a}|${b}`; }
const t = (f: () => string): string => { try { return f(); } catch (e) { return (e as Error).name; } };
class Rev extends Set<any> { *[Symbol.iterator](): any { yield "rev1"; yield "rev2"; } }
class Plain extends Set<any> {}
class Vals extends Set<any> { values(): any { return [9, 8][Symbol.iterator](); } }
function* gen() { try { yield 1; yield 2; yield 3; } finally { console.log("closed"); } }
const lying: any = [1, 2];
console.log(two(new Set([1])), two(new Rev([1, 2])), two(new Plain([1, 2])), two(new Vals([1, 2])));
console.log(two(gen()), two(new Map([[1, 2], [3, 4]])), two(new Uint8Array([7, 8])), two([5]), two([, 6]));
console.log(t(() => two(null)), t(() => two(undefined)), t(() => two(5)), t(() => two({})), t(() => two(true)), t(() => two(Symbol.iterator)));
console.log(setOf(lying), setOf("xy" as any), strOf(lying), strOf(new Set([3, 4]) as any), t(() => setOf(null as any)), t(() => strOf(3 as any)));
console.log(setOf(new Rev([1])), setOf(new Plain([1])), setOf(new Vals([1])));
// Reassigning the source, and the same name twice.
let src: any = new Set([1, 2]), other: any;
[src, other] = src; console.log(src, other);
src = "pq"; [src, other] = src; console.log(src, other);
let dup: any; [dup, dup] = new Set([1, 2]); console.log(dup);
[dup, dup] = "yz"; console.log(dup);
// Holes at the front, compaction, many elements.
const big = new Set<number>(); for (let i = 0; i < 200; i++) big.add(i);
for (let i = 0; i < 150; i++) big.delete(i);
const [p0, , p2, , , , , , , , , , , , , , p16] = big; console.log(p0, p2, p16);
// Defaults that run code, in every position.
const seen: string[] = [];
function def(s: Set<any> | null, n: any, add: any): any { seen.push(String(n)); if (s) { s.delete(n); s.add(add); } return "D" + String(n); }
function run(s: Set<any>): string { const [a = def(s, 2, 20), b = def(s, 3, 30), c = def(null, 0, 0)] = s; return [a, b, c, [...s].join()].join(" "); }
console.log(run(new Set([undefined, 2, 3])), "/", run(new Set([1, undefined, 3])), "/", run(new Set([1, 2])), "/", run(new Set()), "/", seen.join());
// Closures, loops, generators, async.
const fs: any[] = []; for (const s of [new Set([1, 2]), "ab", [3, 4]] as any[]) { const [x, y] = s; fs.push(() => `${x}${y}`); }
console.log(fs.map((f) => f()).join());
function* g2(s: any): any { const [a, b] = s; yield a; const [c] = b; yield c; }
console.log([...g2(new Set(["k", "long string value"]))].join());
async function as(s: Set<any>, u: string) { const [a, b] = s; await null; const [c, d = await Promise.resolve("w")] = u; return [a, b, c, d].map(String).join(); }
as(new Set([{ toString: () => "obj" }, 2]), "z").then((v) => console.log(v));
const [, ...restS] = new Set([1, 2, 3]); const [, ...restT] = "a😀c"; console.log(restS, restT);
let m1: any = {}; [m1.x, m1.y = 4] = new Set([1]) as any; [m1.z] = "q"; console.log(JSON.stringify(m1));
const [[n1, n2], [n3]] = new Set(["ab", "c"]); console.log(n1, n2, n3);
