// What each numeric expression gives when a element declared a number holds another kind of value.
class P { n: number = 1; }
const list: number[] = [1, 2];
function put(a: (number | object)[], v: any): void { a[1] = v; }
const show = (f: () => unknown): string => { try { const r = f(); return typeof r + ":" + (Object.is(r, -0) ? "-0" : String(r)); } catch (e) { return (e as Error).name; } };
const values: [string, any][] = [["object", { valueOf: () => 5, toString: () => "9" }], ["string", "5"], ["text", "ab"], ["undefined", undefined], ["null", null], ["true", true], ["bigint", 5n], ["symbol", Symbol("y")], ["array", [5]], ["long string", "a string on the heap"], ["number", 5]];
function f0(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] + 1; }
function f1(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return 1 + a[1]; }
function f2(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] + a[1]; }
function f3(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] * 2; }
function f4(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] - 1; }
function f5(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] / 2; }
function f6(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] % 2; }
function f7(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] ** 2; }
function f8(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return -a[1]; }
function f9(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return +a[1]; }
function f10(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] | 0; }
function f11(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return ~a[1]; }
function f12(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] >> 1; }
function f13(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] >>> 1; }
function f14(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] < 3; }
function f15(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] <= 5; }
function f16(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] > 3; }
function f17(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] === 5; }
function f18(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] == 5; }
function f19(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] !== undefined; }
function f20(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] ? 1 : 2; }
function f21(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1] ?? 7; }
function f22(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return Math.max(a[1], 1); }
function f23(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return Math.abs(a[1]); }
function f24(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return Math.floor(a[1]); }
function f25(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return Number.isNaN(a[1]); }
function f26(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return typeof a[1]; }
function f27(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return a[1].toFixed(1); }
function f28(v: unknown): unknown { const a: number[] = [1, 2]; put(a, v); return [1, 2, 3][a[1]]; }
const names = ['+1', '1+', '+n', '*2', '-1', '/2', '%2', '**2', 'neg', 'pos', '|0', '~', '>>1', '>>>1', '<3', '<=5', '>3', '===5', '==5', '!==u', '?', '??', 'max', 'abs', 'floor', 'isNaN', 'typeof', 'toFixed', 'index'];
const functions: ((v: any) => unknown)[] = [f0, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, f13, f14, f15, f16, f17, f18, f19, f20, f21, f22, f23, f24, f25, f26, f27, f28];
const kept = values.filter(([k]) => k === "long string");
const got: string[] = [];
for (const [, v] of kept) for (const f of functions) got.push(show(() => f(v)));
const node: string[] = ["string:a string on the heap1","string:1a string on the heap","string:a string on the heapa string on the heap","number:NaN","number:NaN","number:NaN","number:NaN","number:NaN","number:NaN","number:NaN","number:0","number:-1","number:0","number:0","boolean:false","boolean:false","boolean:false","boolean:false","boolean:false","boolean:true","number:1","string:a string on the heap","number:NaN","number:NaN","number:NaN","boolean:false","string:string","TypeError","undefined:undefined"];
const bad = names.map((name, i) => got[i] === node[i] ? "" : name + "=" + got[i].slice(0, 14)).filter((x) => x);
console.log(bad.length + " " + bad.join(" "));
