function show(v: any): string { return typeof v + ":" + String(v); }
function dump(v: any): string { return v === undefined ? "undefined" : Array.isArray(v) ? "[" + v.map(dump).join(",") + "]" : v !== null && typeof v === "object" ? "{" + Object.keys(v).map((k) => k + ":" + dump(v[k])).join(",") + "}" : show(v); }
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }

function* lit_ret(I: number): any { yield 0; const a = [10, 20, 30]; return a[I]; }
function* lit_local(I: number): any { yield 0; const a = [10, 20, 30]; const v = a[I]; return v; }
function* lit_let(I: number): any { yield 0; const a = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
function* lit_nullish(I: number): any { yield 0; const a = [10, 20, 30]; return a[I] ?? 7; }
function* lit_or(I: number): any { yield 0; const a = [10, 20, 30]; return a[I] || a[I]; }
function* lit_and(I: number): any { yield 0; const a = [10, 20, 30]; return a[0] && a[I]; }
function* lit_cond(I: number): any { yield 0; const a = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
function* lit_same(I: number): any { yield 0; const a = [10, 20, 30]; return a[I] === undefined; }
function* lit_typeof(I: number): any { yield 0; const a = [10, 20, 30]; return typeof a[I]; }
function* lit_str(I: number): any { yield 0; const a = [10, 20, 30]; return `${a[I]}`; }
function* lit_obj(I: number): any { yield 0; const a = [10, 20, 30]; return { v: a[I] }; }
function* lit_arr(I: number): any { yield 0; const a = [10, 20, 30]; return [a[I]]; }
function* lit_loop(I: number): any { yield 0; const a = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* lit_looplast(I: number): any { yield 0; const a = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* lit_closure(I: number): any { yield 0; const a = [10, 20, 30]; const g = () => a[I]; return g(); }
function* lit_arg(I: number): any { yield 0; const a = [10, 20, 30]; return show(a[I]); }
function* lit_plus(I: number): any { yield 0; const a = [10, 20, 30]; return a[I] + 1; }
function* lit_neg(I: number): any { yield 0; const a = [10, 20, 30]; return -a[I]; }
function* float_ret(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[I]; }
function* float_local(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const v = a[I]; return v; }
function* float_let(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; let v = a[0]; v = a[I]; return v; }
function* float_nullish(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[I] ?? 7; }
function* float_or(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[I] || a[I]; }
function* float_and(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[0] && a[I]; }
function* float_cond(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a.length > 1 ? a[I] : 0; }
function* float_same(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[I] === undefined; }
function* float_typeof(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return typeof a[I]; }
function* float_str(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return `${a[I]}`; }
function* float_obj(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return { v: a[I] }; }
function* float_arr(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return [a[I]]; }
function* float_loop(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* float_looplast(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* float_closure(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const g = () => a[I]; return g(); }
function* float_arg(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return show(a[I]); }
function* float_plus(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[I] + 1; }
function* float_neg(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return -a[I]; }
function* typed_ret(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[I]; }
function* typed_local(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const v = a[I]; return v; }
function* typed_let(I: number): any { yield 0; const a: number[] = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
function* typed_nullish(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[I] ?? 7; }
function* typed_or(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[I] || a[I]; }
function* typed_and(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[0] && a[I]; }
function* typed_cond(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
function* typed_same(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[I] === undefined; }
function* typed_typeof(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return typeof a[I]; }
function* typed_str(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return `${a[I]}`; }
function* typed_obj(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return { v: a[I] }; }
function* typed_arr(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return [a[I]]; }
function* typed_loop(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* typed_looplast(I: number): any { yield 0; const a: number[] = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* typed_closure(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const g = () => a[I]; return g(); }
function* typed_arg(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return show(a[I]); }
function* typed_plus(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[I] + 1; }
function* typed_neg(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return -a[I]; }
function* push_ret(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I]; }
function* push_local(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const v = a[I]; return v; }
function* push_let(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let v = a[0]; v = a[I]; return v; }
function* push_nullish(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] ?? 7; }
function* push_or(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] || a[I]; }
function* push_and(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[0] && a[I]; }
function* push_cond(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a.length > 1 ? a[I] : 0; }
function* push_same(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] === undefined; }
function* push_typeof(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return typeof a[I]; }
function* push_str(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return `${a[I]}`; }
function* push_obj(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return { v: a[I] }; }
function* push_arr(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return [a[I]]; }
function* push_loop(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* push_looplast(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* push_closure(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const g = () => a[I]; return g(); }
function* push_arg(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return show(a[I]); }
function* push_plus(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] + 1; }
function* push_neg(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return -a[I]; }
function* hole_ret(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I]; }
function* hole_local(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const v = a[I]; return v; }
function* hole_let(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; let v = a[0]; v = a[I]; return v; }
function* hole_nullish(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] ?? 7; }
function* hole_or(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] || a[I]; }
function* hole_and(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[0] && a[I]; }
function* hole_cond(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a.length > 1 ? a[I] : 0; }
function* hole_same(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] === undefined; }
function* hole_typeof(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return typeof a[I]; }
function* hole_str(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return `${a[I]}`; }
function* hole_obj(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return { v: a[I] }; }
function* hole_arr(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return [a[I]]; }
function* hole_loop(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* hole_looplast(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* hole_closure(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const g = () => a[I]; return g(); }
function* hole_arg(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return show(a[I]); }
function* hole_plus(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] + 1; }
function* hole_neg(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return -a[I]; }
function* newarr_ret(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[I]; }
function* newarr_local(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const v = a[I]; return v; }
function* newarr_let(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; let v = a[0]; v = a[I]; return v; }
function* newarr_nullish(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[I] ?? 7; }
function* newarr_or(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[I] || a[I]; }
function* newarr_and(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[0] && a[I]; }
function* newarr_cond(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a.length > 1 ? a[I] : 0; }
function* newarr_same(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[I] === undefined; }
function* newarr_typeof(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return typeof a[I]; }
function* newarr_str(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return `${a[I]}`; }
function* newarr_obj(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return { v: a[I] }; }
function* newarr_arr(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return [a[I]]; }
function* newarr_loop(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* newarr_looplast(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* newarr_closure(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const g = () => a[I]; return g(); }
function* newarr_arg(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return show(a[I]); }
function* newarr_plus(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[I] + 1; }
function* newarr_neg(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return -a[I]; }
function* map_ret(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[I]; }
function* map_local(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const v = a[I]; return v; }
function* map_let(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); let v = a[0]; v = a[I]; return v; }
function* map_nullish(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] ?? 7; }
function* map_or(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] || a[I]; }
function* map_and(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[0] && a[I]; }
function* map_cond(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a.length > 1 ? a[I] : 0; }
function* map_same(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] === undefined; }
function* map_typeof(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return typeof a[I]; }
function* map_str(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return `${a[I]}`; }
function* map_obj(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return { v: a[I] }; }
function* map_arr(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return [a[I]]; }
function* map_loop(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
function* map_looplast(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
function* map_closure(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const g = () => a[I]; return g(); }
function* map_arg(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return show(a[I]); }
function* map_plus(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] + 1; }
function* map_neg(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return -a[I]; }
async function main() {
  console.log("lit_ret", dump(last(lit_ret(5))));
  console.log("lit_local", dump(last(lit_local(5))));
  console.log("lit_let", dump(last(lit_let(5))));
  console.log("lit_nullish", dump(last(lit_nullish(5))));
  console.log("lit_or", dump(last(lit_or(5))));
  console.log("lit_and", dump(last(lit_and(5))));
  console.log("lit_cond", dump(last(lit_cond(5))));
  console.log("lit_same", dump(last(lit_same(5))));
  console.log("lit_typeof", dump(last(lit_typeof(5))));
  console.log("lit_str", dump(last(lit_str(5))));
  console.log("lit_obj", dump(last(lit_obj(5))));
  console.log("lit_arr", dump(last(lit_arr(5))));
  console.log("lit_loop", dump(last(lit_loop(5))));
  console.log("lit_looplast", dump(last(lit_looplast(5))));
  console.log("lit_closure", dump(last(lit_closure(5))));
  console.log("lit_arg", dump(last(lit_arg(5))));
  console.log("lit_plus", dump(last(lit_plus(5))));
  console.log("lit_neg", dump(last(lit_neg(5))));
  console.log("float_ret", dump(last(float_ret(5))));
  console.log("float_local", dump(last(float_local(5))));
  console.log("float_let", dump(last(float_let(5))));
  console.log("float_nullish", dump(last(float_nullish(5))));
  console.log("float_or", dump(last(float_or(5))));
  console.log("float_and", dump(last(float_and(5))));
  console.log("float_cond", dump(last(float_cond(5))));
  console.log("float_same", dump(last(float_same(5))));
  console.log("float_typeof", dump(last(float_typeof(5))));
  console.log("float_str", dump(last(float_str(5))));
  console.log("float_obj", dump(last(float_obj(5))));
  console.log("float_arr", dump(last(float_arr(5))));
  console.log("float_loop", dump(last(float_loop(5))));
  console.log("float_looplast", dump(last(float_looplast(5))));
  console.log("float_closure", dump(last(float_closure(5))));
  console.log("float_arg", dump(last(float_arg(5))));
  console.log("float_plus", dump(last(float_plus(5))));
  console.log("float_neg", dump(last(float_neg(5))));
  console.log("typed_ret", dump(last(typed_ret(5))));
  console.log("typed_local", dump(last(typed_local(5))));
  console.log("typed_let", dump(last(typed_let(5))));
  console.log("typed_nullish", dump(last(typed_nullish(5))));
  console.log("typed_or", dump(last(typed_or(5))));
  console.log("typed_and", dump(last(typed_and(5))));
  console.log("typed_cond", dump(last(typed_cond(5))));
  console.log("typed_same", dump(last(typed_same(5))));
  console.log("typed_typeof", dump(last(typed_typeof(5))));
  console.log("typed_str", dump(last(typed_str(5))));
  console.log("typed_obj", dump(last(typed_obj(5))));
  console.log("typed_arr", dump(last(typed_arr(5))));
  console.log("typed_loop", dump(last(typed_loop(5))));
  console.log("typed_looplast", dump(last(typed_looplast(5))));
  console.log("typed_closure", dump(last(typed_closure(5))));
  console.log("typed_arg", dump(last(typed_arg(5))));
  console.log("typed_plus", dump(last(typed_plus(5))));
  console.log("typed_neg", dump(last(typed_neg(5))));
  console.log("push_ret", dump(last(push_ret(5))));
  console.log("push_local", dump(last(push_local(5))));
  console.log("push_let", dump(last(push_let(5))));
  console.log("push_nullish", dump(last(push_nullish(5))));
  console.log("push_or", dump(last(push_or(5))));
  console.log("push_and", dump(last(push_and(5))));
  console.log("push_cond", dump(last(push_cond(5))));
  console.log("push_same", dump(last(push_same(5))));
  console.log("push_typeof", dump(last(push_typeof(5))));
  console.log("push_str", dump(last(push_str(5))));
  console.log("push_obj", dump(last(push_obj(5))));
  console.log("push_arr", dump(last(push_arr(5))));
  console.log("push_loop", dump(last(push_loop(5))));
  console.log("push_looplast", dump(last(push_looplast(5))));
  console.log("push_closure", dump(last(push_closure(5))));
  console.log("push_arg", dump(last(push_arg(5))));
  console.log("push_plus", dump(last(push_plus(5))));
  console.log("push_neg", dump(last(push_neg(5))));
  console.log("hole_ret", dump(last(hole_ret(1))));
  console.log("hole_local", dump(last(hole_local(1))));
  console.log("hole_let", dump(last(hole_let(1))));
  console.log("hole_nullish", dump(last(hole_nullish(1))));
  console.log("hole_or", dump(last(hole_or(1))));
  console.log("hole_and", dump(last(hole_and(1))));
  console.log("hole_cond", dump(last(hole_cond(1))));
  console.log("hole_same", dump(last(hole_same(1))));
  console.log("hole_typeof", dump(last(hole_typeof(1))));
  console.log("hole_str", dump(last(hole_str(1))));
  console.log("hole_obj", dump(last(hole_obj(1))));
  console.log("hole_arr", dump(last(hole_arr(1))));
  console.log("hole_loop", dump(last(hole_loop(1))));
  console.log("hole_looplast", dump(last(hole_looplast(1))));
  console.log("hole_closure", dump(last(hole_closure(1))));
  console.log("hole_arg", dump(last(hole_arg(1))));
  console.log("hole_plus", dump(last(hole_plus(1))));
  console.log("hole_neg", dump(last(hole_neg(1))));
  console.log("newarr_ret", dump(last(newarr_ret(5))));
  console.log("newarr_local", dump(last(newarr_local(5))));
  console.log("newarr_let", dump(last(newarr_let(5))));
  console.log("newarr_nullish", dump(last(newarr_nullish(5))));
  console.log("newarr_or", dump(last(newarr_or(5))));
  console.log("newarr_and", dump(last(newarr_and(5))));
  console.log("newarr_cond", dump(last(newarr_cond(5))));
  console.log("newarr_same", dump(last(newarr_same(5))));
  console.log("newarr_typeof", dump(last(newarr_typeof(5))));
  console.log("newarr_str", dump(last(newarr_str(5))));
  console.log("newarr_obj", dump(last(newarr_obj(5))));
  console.log("newarr_arr", dump(last(newarr_arr(5))));
  console.log("newarr_loop", dump(last(newarr_loop(5))));
  console.log("newarr_looplast", dump(last(newarr_looplast(5))));
  console.log("newarr_closure", dump(last(newarr_closure(5))));
  console.log("newarr_arg", dump(last(newarr_arg(5))));
  console.log("newarr_plus", dump(last(newarr_plus(5))));
  console.log("newarr_neg", dump(last(newarr_neg(5))));
  console.log("map_ret", dump(last(map_ret(5))));
  console.log("map_local", dump(last(map_local(5))));
  console.log("map_let", dump(last(map_let(5))));
  console.log("map_nullish", dump(last(map_nullish(5))));
  console.log("map_or", dump(last(map_or(5))));
  console.log("map_and", dump(last(map_and(5))));
  console.log("map_cond", dump(last(map_cond(5))));
  console.log("map_same", dump(last(map_same(5))));
  console.log("map_typeof", dump(last(map_typeof(5))));
  console.log("map_str", dump(last(map_str(5))));
  console.log("map_obj", dump(last(map_obj(5))));
  console.log("map_arr", dump(last(map_arr(5))));
  console.log("map_loop", dump(last(map_loop(5))));
  console.log("map_looplast", dump(last(map_looplast(5))));
  console.log("map_closure", dump(last(map_closure(5))));
  console.log("map_arg", dump(last(map_arg(5))));
  console.log("map_plus", dump(last(map_plus(5))));
  console.log("map_neg", dump(last(map_neg(5))));
}
main();
