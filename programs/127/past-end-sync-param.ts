function show(v: any): string { return typeof v + ":" + String(v); }
function dump(v: any): string { return v === undefined ? "undefined" : Array.isArray(v) ? "[" + v.map(dump).join(",") + "]" : v !== null && typeof v === "object" ? "{" + Object.keys(v).map((k) => k + ":" + dump(v[k])).join(",") + "}" : show(v); }
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }

function lit_ret(I: number): any { const a = [10, 20, 30]; return a[I]; }
function lit_local(I: number): any { const a = [10, 20, 30]; const v = a[I]; return v; }
function lit_let(I: number): any { const a = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
function lit_nullish(I: number): any { const a = [10, 20, 30]; return a[I] ?? 7; }
function lit_or(I: number): any { const a = [10, 20, 30]; return a[I] || a[I]; }
function lit_and(I: number): any { const a = [10, 20, 30]; return a[0] && a[I]; }
function lit_cond(I: number): any { const a = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
function lit_same(I: number): any { const a = [10, 20, 30]; return a[I] === undefined; }
function lit_typeof(I: number): any { const a = [10, 20, 30]; return typeof a[I]; }
function lit_str(I: number): any { const a = [10, 20, 30]; return `${a[I]}`; }
function lit_obj(I: number): any { const a = [10, 20, 30]; return { v: a[I] }; }
function lit_arr(I: number): any { const a = [10, 20, 30]; return [a[I]]; }
function lit_loop(I: number): any { const a = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function lit_looplast(I: number): any { const a = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function lit_closure(I: number): any { const a = [10, 20, 30]; const g = () => a[I]; return g(); }
function lit_arg(I: number): any { const a = [10, 20, 30]; return show(a[I]); }
function lit_plus(I: number): any { const a = [10, 20, 30]; return a[I] + 1; }
function lit_neg(I: number): any { const a = [10, 20, 30]; return -a[I]; }
function float_ret(I: number): any { const a = [1.5, 2.5, 3.5]; return a[I]; }
function float_local(I: number): any { const a = [1.5, 2.5, 3.5]; const v = a[I]; return v; }
function float_let(I: number): any { const a = [1.5, 2.5, 3.5]; let v = a[0]; v = a[I]; return v; }
function float_nullish(I: number): any { const a = [1.5, 2.5, 3.5]; return a[I] ?? 7; }
function float_or(I: number): any { const a = [1.5, 2.5, 3.5]; return a[I] || a[I]; }
function float_and(I: number): any { const a = [1.5, 2.5, 3.5]; return a[0] && a[I]; }
function float_cond(I: number): any { const a = [1.5, 2.5, 3.5]; return a.length > 1 ? a[I] : 0; }
function float_same(I: number): any { const a = [1.5, 2.5, 3.5]; return a[I] === undefined; }
function float_typeof(I: number): any { const a = [1.5, 2.5, 3.5]; return typeof a[I]; }
function float_str(I: number): any { const a = [1.5, 2.5, 3.5]; return `${a[I]}`; }
function float_obj(I: number): any { const a = [1.5, 2.5, 3.5]; return { v: a[I] }; }
function float_arr(I: number): any { const a = [1.5, 2.5, 3.5]; return [a[I]]; }
function float_loop(I: number): any { const a = [1.5, 2.5, 3.5]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function float_looplast(I: number): any { const a = [1.5, 2.5, 3.5]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function float_closure(I: number): any { const a = [1.5, 2.5, 3.5]; const g = () => a[I]; return g(); }
function float_arg(I: number): any { const a = [1.5, 2.5, 3.5]; return show(a[I]); }
function float_plus(I: number): any { const a = [1.5, 2.5, 3.5]; return a[I] + 1; }
function float_neg(I: number): any { const a = [1.5, 2.5, 3.5]; return -a[I]; }
function typed_ret(I: number): any { const a: number[] = [10, 20, 30]; return a[I]; }
function typed_local(I: number): any { const a: number[] = [10, 20, 30]; const v = a[I]; return v; }
function typed_let(I: number): any { const a: number[] = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
function typed_nullish(I: number): any { const a: number[] = [10, 20, 30]; return a[I] ?? 7; }
function typed_or(I: number): any { const a: number[] = [10, 20, 30]; return a[I] || a[I]; }
function typed_and(I: number): any { const a: number[] = [10, 20, 30]; return a[0] && a[I]; }
function typed_cond(I: number): any { const a: number[] = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
function typed_same(I: number): any { const a: number[] = [10, 20, 30]; return a[I] === undefined; }
function typed_typeof(I: number): any { const a: number[] = [10, 20, 30]; return typeof a[I]; }
function typed_str(I: number): any { const a: number[] = [10, 20, 30]; return `${a[I]}`; }
function typed_obj(I: number): any { const a: number[] = [10, 20, 30]; return { v: a[I] }; }
function typed_arr(I: number): any { const a: number[] = [10, 20, 30]; return [a[I]]; }
function typed_loop(I: number): any { const a: number[] = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function typed_looplast(I: number): any { const a: number[] = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function typed_closure(I: number): any { const a: number[] = [10, 20, 30]; const g = () => a[I]; return g(); }
function typed_arg(I: number): any { const a: number[] = [10, 20, 30]; return show(a[I]); }
function typed_plus(I: number): any { const a: number[] = [10, 20, 30]; return a[I] + 1; }
function typed_neg(I: number): any { const a: number[] = [10, 20, 30]; return -a[I]; }
function push_ret(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I]; }
function push_local(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const v = a[I]; return v; }
function push_let(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let v = a[0]; v = a[I]; return v; }
function push_nullish(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] ?? 7; }
function push_or(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] || a[I]; }
function push_and(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[0] && a[I]; }
function push_cond(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a.length > 1 ? a[I] : 0; }
function push_same(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] === undefined; }
function push_typeof(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return typeof a[I]; }
function push_str(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return `${a[I]}`; }
function push_obj(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return { v: a[I] }; }
function push_arr(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return [a[I]]; }
function push_loop(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function push_looplast(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function push_closure(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const g = () => a[I]; return g(); }
function push_arg(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return show(a[I]); }
function push_plus(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] + 1; }
function push_neg(I: number): any { const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return -a[I]; }
function hole_ret(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[I]; }
function hole_local(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; const v = a[I]; return v; }
function hole_let(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; let v = a[0]; v = a[I]; return v; }
function hole_nullish(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[I] ?? 7; }
function hole_or(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[I] || a[I]; }
function hole_and(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[0] && a[I]; }
function hole_cond(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a.length > 1 ? a[I] : 0; }
function hole_same(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[I] === undefined; }
function hole_typeof(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return typeof a[I]; }
function hole_str(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return `${a[I]}`; }
function hole_obj(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return { v: a[I] }; }
function hole_arr(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return [a[I]]; }
function hole_loop(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function hole_looplast(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function hole_closure(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; const g = () => a[I]; return g(); }
function hole_arg(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return show(a[I]); }
function hole_plus(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return a[I] + 1; }
function hole_neg(I: number): any { const a = [1, , 3] as number[]; const i5 = 1; return -a[I]; }
function newarr_ret(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[I]; }
function newarr_local(I: number): any { const a = new Array<number>(4); a[0] = 1; const v = a[I]; return v; }
function newarr_let(I: number): any { const a = new Array<number>(4); a[0] = 1; let v = a[0]; v = a[I]; return v; }
function newarr_nullish(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[I] ?? 7; }
function newarr_or(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[I] || a[I]; }
function newarr_and(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[0] && a[I]; }
function newarr_cond(I: number): any { const a = new Array<number>(4); a[0] = 1; return a.length > 1 ? a[I] : 0; }
function newarr_same(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[I] === undefined; }
function newarr_typeof(I: number): any { const a = new Array<number>(4); a[0] = 1; return typeof a[I]; }
function newarr_str(I: number): any { const a = new Array<number>(4); a[0] = 1; return `${a[I]}`; }
function newarr_obj(I: number): any { const a = new Array<number>(4); a[0] = 1; return { v: a[I] }; }
function newarr_arr(I: number): any { const a = new Array<number>(4); a[0] = 1; return [a[I]]; }
function newarr_loop(I: number): any { const a = new Array<number>(4); a[0] = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function newarr_looplast(I: number): any { const a = new Array<number>(4); a[0] = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function newarr_closure(I: number): any { const a = new Array<number>(4); a[0] = 1; const g = () => a[I]; return g(); }
function newarr_arg(I: number): any { const a = new Array<number>(4); a[0] = 1; return show(a[I]); }
function newarr_plus(I: number): any { const a = new Array<number>(4); a[0] = 1; return a[I] + 1; }
function newarr_neg(I: number): any { const a = new Array<number>(4); a[0] = 1; return -a[I]; }
function map_ret(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[I]; }
function map_local(I: number): any { const a = [1, 2, 3].map((x) => x * 2); const v = a[I]; return v; }
function map_let(I: number): any { const a = [1, 2, 3].map((x) => x * 2); let v = a[0]; v = a[I]; return v; }
function map_nullish(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[I] ?? 7; }
function map_or(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[I] || a[I]; }
function map_and(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[0] && a[I]; }
function map_cond(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a.length > 1 ? a[I] : 0; }
function map_same(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[I] === undefined; }
function map_typeof(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return typeof a[I]; }
function map_str(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return `${a[I]}`; }
function map_obj(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return { v: a[I] }; }
function map_arr(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return [a[I]]; }
function map_loop(I: number): any { const a = [1, 2, 3].map((x) => x * 2); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function map_looplast(I: number): any { const a = [1, 2, 3].map((x) => x * 2); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function map_closure(I: number): any { const a = [1, 2, 3].map((x) => x * 2); const g = () => a[I]; return g(); }
function map_arg(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return show(a[I]); }
function map_plus(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return a[I] + 1; }
function map_neg(I: number): any { const a = [1, 2, 3].map((x) => x * 2); return -a[I]; }
async function main() {
  console.log("lit_ret", dump(lit_ret(5)));
  console.log("lit_local", dump(lit_local(5)));
  console.log("lit_let", dump(lit_let(5)));
  console.log("lit_nullish", dump(lit_nullish(5)));
  console.log("lit_or", dump(lit_or(5)));
  console.log("lit_and", dump(lit_and(5)));
  console.log("lit_cond", dump(lit_cond(5)));
  console.log("lit_same", dump(lit_same(5)));
  console.log("lit_typeof", dump(lit_typeof(5)));
  console.log("lit_str", dump(lit_str(5)));
  console.log("lit_obj", dump(lit_obj(5)));
  console.log("lit_arr", dump(lit_arr(5)));
  console.log("lit_loop", dump(lit_loop(5)));
  console.log("lit_looplast", dump(lit_looplast(5)));
  console.log("lit_closure", dump(lit_closure(5)));
  console.log("lit_arg", dump(lit_arg(5)));
  console.log("lit_plus", dump(lit_plus(5)));
  console.log("lit_neg", dump(lit_neg(5)));
  console.log("float_ret", dump(float_ret(5)));
  console.log("float_local", dump(float_local(5)));
  console.log("float_let", dump(float_let(5)));
  console.log("float_nullish", dump(float_nullish(5)));
  console.log("float_or", dump(float_or(5)));
  console.log("float_and", dump(float_and(5)));
  console.log("float_cond", dump(float_cond(5)));
  console.log("float_same", dump(float_same(5)));
  console.log("float_typeof", dump(float_typeof(5)));
  console.log("float_str", dump(float_str(5)));
  console.log("float_obj", dump(float_obj(5)));
  console.log("float_arr", dump(float_arr(5)));
  console.log("float_loop", dump(float_loop(5)));
  console.log("float_looplast", dump(float_looplast(5)));
  console.log("float_closure", dump(float_closure(5)));
  console.log("float_arg", dump(float_arg(5)));
  console.log("float_plus", dump(float_plus(5)));
  console.log("float_neg", dump(float_neg(5)));
  console.log("typed_ret", dump(typed_ret(5)));
  console.log("typed_local", dump(typed_local(5)));
  console.log("typed_let", dump(typed_let(5)));
  console.log("typed_nullish", dump(typed_nullish(5)));
  console.log("typed_or", dump(typed_or(5)));
  console.log("typed_and", dump(typed_and(5)));
  console.log("typed_cond", dump(typed_cond(5)));
  console.log("typed_same", dump(typed_same(5)));
  console.log("typed_typeof", dump(typed_typeof(5)));
  console.log("typed_str", dump(typed_str(5)));
  console.log("typed_obj", dump(typed_obj(5)));
  console.log("typed_arr", dump(typed_arr(5)));
  console.log("typed_loop", dump(typed_loop(5)));
  console.log("typed_looplast", dump(typed_looplast(5)));
  console.log("typed_closure", dump(typed_closure(5)));
  console.log("typed_arg", dump(typed_arg(5)));
  console.log("typed_plus", dump(typed_plus(5)));
  console.log("typed_neg", dump(typed_neg(5)));
  console.log("push_ret", dump(push_ret(5)));
  console.log("push_local", dump(push_local(5)));
  console.log("push_let", dump(push_let(5)));
  console.log("push_nullish", dump(push_nullish(5)));
  console.log("push_or", dump(push_or(5)));
  console.log("push_and", dump(push_and(5)));
  console.log("push_cond", dump(push_cond(5)));
  console.log("push_same", dump(push_same(5)));
  console.log("push_typeof", dump(push_typeof(5)));
  console.log("push_str", dump(push_str(5)));
  console.log("push_obj", dump(push_obj(5)));
  console.log("push_arr", dump(push_arr(5)));
  console.log("push_loop", dump(push_loop(5)));
  console.log("push_looplast", dump(push_looplast(5)));
  console.log("push_closure", dump(push_closure(5)));
  console.log("push_arg", dump(push_arg(5)));
  console.log("push_plus", dump(push_plus(5)));
  console.log("push_neg", dump(push_neg(5)));
  console.log("hole_ret", dump(hole_ret(1)));
  console.log("hole_local", dump(hole_local(1)));
  console.log("hole_let", dump(hole_let(1)));
  console.log("hole_nullish", dump(hole_nullish(1)));
  console.log("hole_or", dump(hole_or(1)));
  console.log("hole_and", dump(hole_and(1)));
  console.log("hole_cond", dump(hole_cond(1)));
  console.log("hole_same", dump(hole_same(1)));
  console.log("hole_typeof", dump(hole_typeof(1)));
  console.log("hole_str", dump(hole_str(1)));
  console.log("hole_obj", dump(hole_obj(1)));
  console.log("hole_arr", dump(hole_arr(1)));
  console.log("hole_loop", dump(hole_loop(1)));
  console.log("hole_looplast", dump(hole_looplast(1)));
  console.log("hole_closure", dump(hole_closure(1)));
  console.log("hole_arg", dump(hole_arg(1)));
  console.log("hole_plus", dump(hole_plus(1)));
  console.log("hole_neg", dump(hole_neg(1)));
  console.log("newarr_ret", dump(newarr_ret(5)));
  console.log("newarr_local", dump(newarr_local(5)));
  console.log("newarr_let", dump(newarr_let(5)));
  console.log("newarr_nullish", dump(newarr_nullish(5)));
  console.log("newarr_or", dump(newarr_or(5)));
  console.log("newarr_and", dump(newarr_and(5)));
  console.log("newarr_cond", dump(newarr_cond(5)));
  console.log("newarr_same", dump(newarr_same(5)));
  console.log("newarr_typeof", dump(newarr_typeof(5)));
  console.log("newarr_str", dump(newarr_str(5)));
  console.log("newarr_obj", dump(newarr_obj(5)));
  console.log("newarr_arr", dump(newarr_arr(5)));
  console.log("newarr_loop", dump(newarr_loop(5)));
  console.log("newarr_looplast", dump(newarr_looplast(5)));
  console.log("newarr_closure", dump(newarr_closure(5)));
  console.log("newarr_arg", dump(newarr_arg(5)));
  console.log("newarr_plus", dump(newarr_plus(5)));
  console.log("newarr_neg", dump(newarr_neg(5)));
  console.log("map_ret", dump(map_ret(5)));
  console.log("map_local", dump(map_local(5)));
  console.log("map_let", dump(map_let(5)));
  console.log("map_nullish", dump(map_nullish(5)));
  console.log("map_or", dump(map_or(5)));
  console.log("map_and", dump(map_and(5)));
  console.log("map_cond", dump(map_cond(5)));
  console.log("map_same", dump(map_same(5)));
  console.log("map_typeof", dump(map_typeof(5)));
  console.log("map_str", dump(map_str(5)));
  console.log("map_obj", dump(map_obj(5)));
  console.log("map_arr", dump(map_arr(5)));
  console.log("map_loop", dump(map_loop(5)));
  console.log("map_looplast", dump(map_looplast(5)));
  console.log("map_closure", dump(map_closure(5)));
  console.log("map_arg", dump(map_arg(5)));
  console.log("map_plus", dump(map_plus(5)));
  console.log("map_neg", dump(map_neg(5)));
}
main();
