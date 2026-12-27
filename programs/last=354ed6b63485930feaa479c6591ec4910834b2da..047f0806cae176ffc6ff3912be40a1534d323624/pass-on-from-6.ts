// The operations that pass a value on, over an element that may be absent.
const nums = [1, 2, 3]; const u8 = new Uint8Array(2); const f64 = new Float64Array(2);
const T = (v: any): string => v === undefined ? "undefined" : typeof v === "object" ? JSON.stringify(v) : typeof v + ":" + String(v);
function syncReturn(a: number[], i: number) { return a[i]; }
function syncLocal(i: number) { const a = [1, 2, 3]; return a[i]; }
function syncBytes(i: number) { const a = new Uint8Array(2); return a[i]; }
function* yielded(i: number) { const a = [1, 2, 3]; yield a[i]; yield* [a[i]]; const got: any = yield a[i] ?? 5; return got; }
function* yieldedBytes(i: number) { const a = new Float64Array(2); yield a[i]; return a[i]; }
function* yieldedParam(a: number[], i: number) { yield a[i]; return a[i]; }
async function* asyncYield(i: number) { const a = [1, 2, 3]; yield a[i]; return a[i]; }
async function* asyncYieldBytes(i: number) { const a = new Uint8Array(2); yield a[i]; await 0; yield a[i]; return a[i]; }
function callee(v: any) { return T(v); }
function typed(v: number) { return T(v); }
class Holder { n: number = 0; m: any; set(v: number) { this.n = v; return T(this.n); } constructor(v: number) { this.m = v; } }
class Field { n: number; constructor(v: number) { this.n = v; } }
function later(v: number, f: (x: number) => any) { return f(v); }
async function all(a: number[], i: number) { return Promise.all([a[i], 1]); }
async function resolved(i: number) { const a = [1, 2, 3]; return Promise.resolve(a[i]); }
async function thrown(i: number) { const a = [1, 2, 3]; try { await 0; throw a[i]; } catch (e) { return T(e); } }
async function defaulted(i: number) { const a = [1, 2, 3]; await 0; const f = (x: number = 9) => x; return f(a[i]); }
async function pattern(i: number) { const a = [1, 2, 3]; await 0; const [x = 8] = [a[i]]; return x; }
async function spread(i: number) { const a = [1, 2, 3]; await 0; return T([...[a[i]]].length) + T(Math.max(...[a[i]])); }
async function main() {
  for (const i of [1, 7]) {
    line("return", syncReturn(nums, i)); line("local", syncLocal(i)); line("bytes", syncBytes(i));
    const y = yielded(i); line("yield", y.next().value); line("yield*", y.next().value); line("yield??", y.next().value); line("sent", y.next(nums[i]).value);
    const b = yieldedBytes(i); line("yieldbytes", b.next().value); line("genreturn", b.next().value);
    const p = yieldedParam(nums, i); line("yieldparam", p.next().value); line("genparam", p.next().value);
    const g = asyncYield(i); line("ayield", (await g.next()).value); line("areturn", (await g.next()).value);
    const h = asyncYieldBytes(i); line("ayieldbytes", (await h.next()).value); line("ayieldbytes2", (await h.next()).value); line("areturnbytes", (await h.next()).value);
    line("arg", callee(nums[i])); line("typedarg", typed(nums[i])); line("argbytes", typed(u8[i + 1])); line("argdoubles", typed(f64[i + 1]));
    const o: any = { n: 0 }; o.n = nums[i]; line("field", o.n);
    const q = { n: 0 }; q.n = nums[i]; line("numfield", q.n);
    const k = new Holder(nums[i]); line("ctor", k.m); line("method", k.set(nums[i])); line("newfield", new Field(nums[i]).n);
    const c = [0, 0]; c[0] = nums[i]; line("element", c[0]); c.push(nums[i]); line("push", c[2]); c.unshift(f64[i + 1]); line("unshift", c[0]);
    const m = new Map<string, number>(); m.set("a", nums[i]); line("map", m.get("a")); const s = new Set<number>(); s.add(nums[i]); line("set", [...s][0]);
    line("callback", later(nums[i], (x) => x)); line("arrow", ((a: number[]) => a[i])(nums));
    line("filled", new Array<number>(2).fill(nums[i])[0]); line("concat", ([] as number[]).concat(nums[i])[0]); line("of", Array.of(nums[i])[0]);
    line("all", (await all(nums, i))[0]); line("resolved", await resolved(i)); line("thrown", await thrown(i)); line("default", await defaulted(i)); line("pattern", await pattern(i)); line("spread", await spread(i));
  }
}
const want: string[] = ["return number:2", "local number:2", "bytes number:0", "yield number:2", "yield* number:2", "yield?? number:2", "sent number:2", "yieldbytes number:0", "genreturn number:0", "yieldparam number:2", "genparam number:2", "ayield number:2", "areturn number:2", "ayieldbytes number:0", "ayieldbytes2 number:0", "areturnbytes number:0", "arg string:number:2", "typedarg string:number:2", "argbytes string:undefined", "argdoubles string:undefined", "field number:2", "numfield number:2", "ctor number:2", "method string:number:2", "newfield number:2", "element number:2", "push number:2", "unshift undefined", "map number:2", "set number:2", "callback number:2", "arrow number:2", "filled number:2", "concat number:2", "of number:2", "all number:2", "resolved number:2", "thrown string:number:2", "default number:2", "pattern number:2", "spread string:number:1number:2", "return undefined", "local undefined", "bytes undefined", "yield undefined", "yield* undefined", "yield?? number:5", "sent undefined", "yieldbytes undefined", "genreturn undefined", "yieldparam undefined", "genparam undefined", "ayield undefined", "areturn undefined", "ayieldbytes undefined", "ayieldbytes2 undefined", "areturnbytes undefined", "arg string:undefined", "typedarg string:undefined", "argbytes string:undefined", "argdoubles string:undefined", "field undefined", "numfield undefined", "ctor undefined", "method string:undefined", "newfield undefined", "element undefined", "push undefined", "unshift undefined", "map undefined", "set undefined", "callback undefined", "arrow undefined", "filled undefined", "concat undefined", "of undefined", "all undefined", "resolved undefined", "thrown string:undefined", "default number:9", "pattern number:8", "spread string:number:1number:NaN"];
const got: string[] = [];
function line(n: string, v: any) { got.push(n + " " + T(v)); }
main().then(() => { const bad = got.filter((g, i) => g !== want[i]); console.log(bad.length + " wrong of " + got.length + ": " + bad.slice(6, 6+6).join(", ")); });
