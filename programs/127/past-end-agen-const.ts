function show(v: any): string { return typeof v + ":" + String(v); }
function dump(v: any): string { return v === undefined ? "undefined" : Array.isArray(v) ? "[" + v.map(dump).join(",") + "]" : v !== null && typeof v === "object" ? "{" + Object.keys(v).map((k) => k + ":" + dump(v[k])).join(",") + "}" : show(v); }
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }

async function* lit_ret(I: number): any { yield 0; const a = [10, 20, 30]; return a[5]; }
async function* lit_local(I: number): any { yield 0; const a = [10, 20, 30]; const v = a[5]; return v; }
async function* lit_let(I: number): any { yield 0; const a = [10, 20, 30]; let v = a[0]; v = a[5]; return v; }
async function* lit_nullish(I: number): any { yield 0; const a = [10, 20, 30]; return a[5] ?? 7; }
async function* lit_or(I: number): any { yield 0; const a = [10, 20, 30]; return a[5] || a[5]; }
async function* lit_and(I: number): any { yield 0; const a = [10, 20, 30]; return a[0] && a[5]; }
async function* lit_cond(I: number): any { yield 0; const a = [10, 20, 30]; return a.length > 1 ? a[5] : 0; }
async function* lit_same(I: number): any { yield 0; const a = [10, 20, 30]; return a[5] === undefined; }
async function* lit_typeof(I: number): any { yield 0; const a = [10, 20, 30]; return typeof a[5]; }
async function* lit_str(I: number): any { yield 0; const a = [10, 20, 30]; return `${a[5]}`; }
async function* lit_obj(I: number): any { yield 0; const a = [10, 20, 30]; return { v: a[5] }; }
async function* lit_arr(I: number): any { yield 0; const a = [10, 20, 30]; return [a[5]]; }
async function* lit_loop(I: number): any { yield 0; const a = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* lit_looplast(I: number): any { yield 0; const a = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* lit_closure(I: number): any { yield 0; const a = [10, 20, 30]; const g = () => a[5]; return g(); }
async function* lit_arg(I: number): any { yield 0; const a = [10, 20, 30]; return show(a[5]); }
async function* lit_plus(I: number): any { yield 0; const a = [10, 20, 30]; return a[5] + 1; }
async function* lit_neg(I: number): any { yield 0; const a = [10, 20, 30]; return -a[5]; }
async function* float_ret(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[5]; }
async function* float_local(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const v = a[5]; return v; }
async function* float_let(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; let v = a[0]; v = a[5]; return v; }
async function* float_nullish(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[5] ?? 7; }
async function* float_or(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[5] || a[5]; }
async function* float_and(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[0] && a[5]; }
async function* float_cond(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a.length > 1 ? a[5] : 0; }
async function* float_same(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[5] === undefined; }
async function* float_typeof(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return typeof a[5]; }
async function* float_str(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return `${a[5]}`; }
async function* float_obj(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return { v: a[5] }; }
async function* float_arr(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return [a[5]]; }
async function* float_loop(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* float_looplast(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* float_closure(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; const g = () => a[5]; return g(); }
async function* float_arg(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return show(a[5]); }
async function* float_plus(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return a[5] + 1; }
async function* float_neg(I: number): any { yield 0; const a = [1.5, 2.5, 3.5]; return -a[5]; }
async function* typed_ret(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[5]; }
async function* typed_local(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const v = a[5]; return v; }
async function* typed_let(I: number): any { yield 0; const a: number[] = [10, 20, 30]; let v = a[0]; v = a[5]; return v; }
async function* typed_nullish(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[5] ?? 7; }
async function* typed_or(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[5] || a[5]; }
async function* typed_and(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[0] && a[5]; }
async function* typed_cond(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a.length > 1 ? a[5] : 0; }
async function* typed_same(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[5] === undefined; }
async function* typed_typeof(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return typeof a[5]; }
async function* typed_str(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return `${a[5]}`; }
async function* typed_obj(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return { v: a[5] }; }
async function* typed_arr(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return [a[5]]; }
async function* typed_loop(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* typed_looplast(I: number): any { yield 0; const a: number[] = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* typed_closure(I: number): any { yield 0; const a: number[] = [10, 20, 30]; const g = () => a[5]; return g(); }
async function* typed_arg(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return show(a[5]); }
async function* typed_plus(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return a[5] + 1; }
async function* typed_neg(I: number): any { yield 0; const a: number[] = [10, 20, 30]; return -a[5]; }
async function* push_ret(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[5]; }
async function* push_local(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const v = a[5]; return v; }
async function* push_let(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let v = a[0]; v = a[5]; return v; }
async function* push_nullish(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[5] ?? 7; }
async function* push_or(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[5] || a[5]; }
async function* push_and(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[0] && a[5]; }
async function* push_cond(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a.length > 1 ? a[5] : 0; }
async function* push_same(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[5] === undefined; }
async function* push_typeof(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return typeof a[5]; }
async function* push_str(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return `${a[5]}`; }
async function* push_obj(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return { v: a[5] }; }
async function* push_arr(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return [a[5]]; }
async function* push_loop(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* push_looplast(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* push_closure(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const g = () => a[5]; return g(); }
async function* push_arg(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return show(a[5]); }
async function* push_plus(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[5] + 1; }
async function* push_neg(I: number): any { yield 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return -a[5]; }
async function* hole_ret(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[1]; }
async function* hole_local(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const v = a[1]; return v; }
async function* hole_let(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; let v = a[0]; v = a[1]; return v; }
async function* hole_nullish(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[1] ?? 7; }
async function* hole_or(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[1] || a[1]; }
async function* hole_and(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[0] && a[1]; }
async function* hole_cond(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a.length > 1 ? a[1] : 0; }
async function* hole_same(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[1] === undefined; }
async function* hole_typeof(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return typeof a[1]; }
async function* hole_str(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return `${a[1]}`; }
async function* hole_obj(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return { v: a[1] }; }
async function* hole_arr(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return [a[1]]; }
async function* hole_loop(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* hole_looplast(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* hole_closure(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; const g = () => a[1]; return g(); }
async function* hole_arg(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return show(a[1]); }
async function* hole_plus(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return a[1] + 1; }
async function* hole_neg(I: number): any { yield 0; const a = [1, , 3] as number[]; const i5 = 1; return -a[1]; }
async function* newarr_ret(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[5]; }
async function* newarr_local(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const v = a[5]; return v; }
async function* newarr_let(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; let v = a[0]; v = a[5]; return v; }
async function* newarr_nullish(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[5] ?? 7; }
async function* newarr_or(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[5] || a[5]; }
async function* newarr_and(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[0] && a[5]; }
async function* newarr_cond(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a.length > 1 ? a[5] : 0; }
async function* newarr_same(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[5] === undefined; }
async function* newarr_typeof(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return typeof a[5]; }
async function* newarr_str(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return `${a[5]}`; }
async function* newarr_obj(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return { v: a[5] }; }
async function* newarr_arr(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return [a[5]]; }
async function* newarr_loop(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* newarr_looplast(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* newarr_closure(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; const g = () => a[5]; return g(); }
async function* newarr_arg(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return show(a[5]); }
async function* newarr_plus(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return a[5] + 1; }
async function* newarr_neg(I: number): any { yield 0; const a = new Array<number>(4); a[0] = 1; return -a[5]; }
async function* map_ret(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[5]; }
async function* map_local(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const v = a[5]; return v; }
async function* map_let(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); let v = a[0]; v = a[5]; return v; }
async function* map_nullish(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[5] ?? 7; }
async function* map_or(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[5] || a[5]; }
async function* map_and(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[0] && a[5]; }
async function* map_cond(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a.length > 1 ? a[5] : 0; }
async function* map_same(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[5] === undefined; }
async function* map_typeof(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return typeof a[5]; }
async function* map_str(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return `${a[5]}`; }
async function* map_obj(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return { v: a[5] }; }
async function* map_arr(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return [a[5]]; }
async function* map_loop(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function* map_looplast(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function* map_closure(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); const g = () => a[5]; return g(); }
async function* map_arg(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return show(a[5]); }
async function* map_plus(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return a[5] + 1; }
async function* map_neg(I: number): any { yield 0; const a = [1, 2, 3].map((x) => x * 2); return -a[5]; }
async function main() {
  console.log("lit_ret", dump(await alast(lit_ret(5))));
  console.log("lit_local", dump(await alast(lit_local(5))));
  console.log("lit_let", dump(await alast(lit_let(5))));
  console.log("lit_nullish", dump(await alast(lit_nullish(5))));
  console.log("lit_or", dump(await alast(lit_or(5))));
  console.log("lit_and", dump(await alast(lit_and(5))));
  console.log("lit_cond", dump(await alast(lit_cond(5))));
  console.log("lit_same", dump(await alast(lit_same(5))));
  console.log("lit_typeof", dump(await alast(lit_typeof(5))));
  console.log("lit_str", dump(await alast(lit_str(5))));
  console.log("lit_obj", dump(await alast(lit_obj(5))));
  console.log("lit_arr", dump(await alast(lit_arr(5))));
  console.log("lit_loop", dump(await alast(lit_loop(5))));
  console.log("lit_looplast", dump(await alast(lit_looplast(5))));
  console.log("lit_closure", dump(await alast(lit_closure(5))));
  console.log("lit_arg", dump(await alast(lit_arg(5))));
  console.log("lit_plus", dump(await alast(lit_plus(5))));
  console.log("lit_neg", dump(await alast(lit_neg(5))));
  console.log("float_ret", dump(await alast(float_ret(5))));
  console.log("float_local", dump(await alast(float_local(5))));
  console.log("float_let", dump(await alast(float_let(5))));
  console.log("float_nullish", dump(await alast(float_nullish(5))));
  console.log("float_or", dump(await alast(float_or(5))));
  console.log("float_and", dump(await alast(float_and(5))));
  console.log("float_cond", dump(await alast(float_cond(5))));
  console.log("float_same", dump(await alast(float_same(5))));
  console.log("float_typeof", dump(await alast(float_typeof(5))));
  console.log("float_str", dump(await alast(float_str(5))));
  console.log("float_obj", dump(await alast(float_obj(5))));
  console.log("float_arr", dump(await alast(float_arr(5))));
  console.log("float_loop", dump(await alast(float_loop(5))));
  console.log("float_looplast", dump(await alast(float_looplast(5))));
  console.log("float_closure", dump(await alast(float_closure(5))));
  console.log("float_arg", dump(await alast(float_arg(5))));
  console.log("float_plus", dump(await alast(float_plus(5))));
  console.log("float_neg", dump(await alast(float_neg(5))));
  console.log("typed_ret", dump(await alast(typed_ret(5))));
  console.log("typed_local", dump(await alast(typed_local(5))));
  console.log("typed_let", dump(await alast(typed_let(5))));
  console.log("typed_nullish", dump(await alast(typed_nullish(5))));
  console.log("typed_or", dump(await alast(typed_or(5))));
  console.log("typed_and", dump(await alast(typed_and(5))));
  console.log("typed_cond", dump(await alast(typed_cond(5))));
  console.log("typed_same", dump(await alast(typed_same(5))));
  console.log("typed_typeof", dump(await alast(typed_typeof(5))));
  console.log("typed_str", dump(await alast(typed_str(5))));
  console.log("typed_obj", dump(await alast(typed_obj(5))));
  console.log("typed_arr", dump(await alast(typed_arr(5))));
  console.log("typed_loop", dump(await alast(typed_loop(5))));
  console.log("typed_looplast", dump(await alast(typed_looplast(5))));
  console.log("typed_closure", dump(await alast(typed_closure(5))));
  console.log("typed_arg", dump(await alast(typed_arg(5))));
  console.log("typed_plus", dump(await alast(typed_plus(5))));
  console.log("typed_neg", dump(await alast(typed_neg(5))));
  console.log("push_ret", dump(await alast(push_ret(5))));
  console.log("push_local", dump(await alast(push_local(5))));
  console.log("push_let", dump(await alast(push_let(5))));
  console.log("push_nullish", dump(await alast(push_nullish(5))));
  console.log("push_or", dump(await alast(push_or(5))));
  console.log("push_and", dump(await alast(push_and(5))));
  console.log("push_cond", dump(await alast(push_cond(5))));
  console.log("push_same", dump(await alast(push_same(5))));
  console.log("push_typeof", dump(await alast(push_typeof(5))));
  console.log("push_str", dump(await alast(push_str(5))));
  console.log("push_obj", dump(await alast(push_obj(5))));
  console.log("push_arr", dump(await alast(push_arr(5))));
  console.log("push_loop", dump(await alast(push_loop(5))));
  console.log("push_looplast", dump(await alast(push_looplast(5))));
  console.log("push_closure", dump(await alast(push_closure(5))));
  console.log("push_arg", dump(await alast(push_arg(5))));
  console.log("push_plus", dump(await alast(push_plus(5))));
  console.log("push_neg", dump(await alast(push_neg(5))));
  console.log("hole_ret", dump(await alast(hole_ret(1))));
  console.log("hole_local", dump(await alast(hole_local(1))));
  console.log("hole_let", dump(await alast(hole_let(1))));
  console.log("hole_nullish", dump(await alast(hole_nullish(1))));
  console.log("hole_or", dump(await alast(hole_or(1))));
  console.log("hole_and", dump(await alast(hole_and(1))));
  console.log("hole_cond", dump(await alast(hole_cond(1))));
  console.log("hole_same", dump(await alast(hole_same(1))));
  console.log("hole_typeof", dump(await alast(hole_typeof(1))));
  console.log("hole_str", dump(await alast(hole_str(1))));
  console.log("hole_obj", dump(await alast(hole_obj(1))));
  console.log("hole_arr", dump(await alast(hole_arr(1))));
  console.log("hole_loop", dump(await alast(hole_loop(1))));
  console.log("hole_looplast", dump(await alast(hole_looplast(1))));
  console.log("hole_closure", dump(await alast(hole_closure(1))));
  console.log("hole_arg", dump(await alast(hole_arg(1))));
  console.log("hole_plus", dump(await alast(hole_plus(1))));
  console.log("hole_neg", dump(await alast(hole_neg(1))));
  console.log("newarr_ret", dump(await alast(newarr_ret(5))));
  console.log("newarr_local", dump(await alast(newarr_local(5))));
  console.log("newarr_let", dump(await alast(newarr_let(5))));
  console.log("newarr_nullish", dump(await alast(newarr_nullish(5))));
  console.log("newarr_or", dump(await alast(newarr_or(5))));
  console.log("newarr_and", dump(await alast(newarr_and(5))));
  console.log("newarr_cond", dump(await alast(newarr_cond(5))));
  console.log("newarr_same", dump(await alast(newarr_same(5))));
  console.log("newarr_typeof", dump(await alast(newarr_typeof(5))));
  console.log("newarr_str", dump(await alast(newarr_str(5))));
  console.log("newarr_obj", dump(await alast(newarr_obj(5))));
  console.log("newarr_arr", dump(await alast(newarr_arr(5))));
  console.log("newarr_loop", dump(await alast(newarr_loop(5))));
  console.log("newarr_looplast", dump(await alast(newarr_looplast(5))));
  console.log("newarr_closure", dump(await alast(newarr_closure(5))));
  console.log("newarr_arg", dump(await alast(newarr_arg(5))));
  console.log("newarr_plus", dump(await alast(newarr_plus(5))));
  console.log("newarr_neg", dump(await alast(newarr_neg(5))));
  console.log("map_ret", dump(await alast(map_ret(5))));
  console.log("map_local", dump(await alast(map_local(5))));
  console.log("map_let", dump(await alast(map_let(5))));
  console.log("map_nullish", dump(await alast(map_nullish(5))));
  console.log("map_or", dump(await alast(map_or(5))));
  console.log("map_and", dump(await alast(map_and(5))));
  console.log("map_cond", dump(await alast(map_cond(5))));
  console.log("map_same", dump(await alast(map_same(5))));
  console.log("map_typeof", dump(await alast(map_typeof(5))));
  console.log("map_str", dump(await alast(map_str(5))));
  console.log("map_obj", dump(await alast(map_obj(5))));
  console.log("map_arr", dump(await alast(map_arr(5))));
  console.log("map_loop", dump(await alast(map_loop(5))));
  console.log("map_looplast", dump(await alast(map_looplast(5))));
  console.log("map_closure", dump(await alast(map_closure(5))));
  console.log("map_arg", dump(await alast(map_arg(5))));
  console.log("map_plus", dump(await alast(map_plus(5))));
  console.log("map_neg", dump(await alast(map_neg(5))));
}
main();
