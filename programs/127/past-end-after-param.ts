function show(v: any): string { return typeof v + ":" + String(v); }
function dump(v: any): string { return v === undefined ? "undefined" : Array.isArray(v) ? "[" + v.map(dump).join(",") + "]" : v !== null && typeof v === "object" ? "{" + Object.keys(v).map((k) => k + ":" + dump(v[k])).join(",") + "}" : show(v); }
function last(g: any): any { let r = g.next(); while (!r.done) r = g.next(); return r.value; }
async function alast(g: any): Promise<any> { let r = await g.next(); while (!r.done) r = await g.next(); return r.value; }

async function lit_ret(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[I]; }
async function lit_local(I: number): Promise<any> { await 0; const a = [10, 20, 30]; const v = a[I]; return v; }
async function lit_let(I: number): Promise<any> { await 0; const a = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
async function lit_nullish(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[I] ?? 7; }
async function lit_or(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[I] || a[I]; }
async function lit_and(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[0] && a[I]; }
async function lit_cond(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
async function lit_same(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[I] === undefined; }
async function lit_typeof(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return typeof a[I]; }
async function lit_str(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return `${a[I]}`; }
async function lit_obj(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return { v: a[I] }; }
async function lit_arr(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return [a[I]]; }
async function lit_loop(I: number): Promise<any> { await 0; const a = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function lit_looplast(I: number): Promise<any> { await 0; const a = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function lit_closure(I: number): Promise<any> { await 0; const a = [10, 20, 30]; const g = () => a[I]; return g(); }
async function lit_arg(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return show(a[I]); }
async function lit_plus(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return a[I] + 1; }
async function lit_neg(I: number): Promise<any> { await 0; const a = [10, 20, 30]; return -a[I]; }
async function float_ret(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[I]; }
async function float_local(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; const v = a[I]; return v; }
async function float_let(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; let v = a[0]; v = a[I]; return v; }
async function float_nullish(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[I] ?? 7; }
async function float_or(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[I] || a[I]; }
async function float_and(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[0] && a[I]; }
async function float_cond(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a.length > 1 ? a[I] : 0; }
async function float_same(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[I] === undefined; }
async function float_typeof(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return typeof a[I]; }
async function float_str(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return `${a[I]}`; }
async function float_obj(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return { v: a[I] }; }
async function float_arr(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return [a[I]]; }
async function float_loop(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function float_looplast(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function float_closure(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; const g = () => a[I]; return g(); }
async function float_arg(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return show(a[I]); }
async function float_plus(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return a[I] + 1; }
async function float_neg(I: number): Promise<any> { await 0; const a = [1.5, 2.5, 3.5]; return -a[I]; }
async function typed_ret(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[I]; }
async function typed_local(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; const v = a[I]; return v; }
async function typed_let(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; let v = a[0]; v = a[I]; return v; }
async function typed_nullish(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[I] ?? 7; }
async function typed_or(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[I] || a[I]; }
async function typed_and(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[0] && a[I]; }
async function typed_cond(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a.length > 1 ? a[I] : 0; }
async function typed_same(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[I] === undefined; }
async function typed_typeof(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return typeof a[I]; }
async function typed_str(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return `${a[I]}`; }
async function typed_obj(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return { v: a[I] }; }
async function typed_arr(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return [a[I]]; }
async function typed_loop(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function typed_looplast(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function typed_closure(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; const g = () => a[I]; return g(); }
async function typed_arg(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return show(a[I]); }
async function typed_plus(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return a[I] + 1; }
async function typed_neg(I: number): Promise<any> { await 0; const a: number[] = [10, 20, 30]; return -a[I]; }
async function push_ret(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I]; }
async function push_local(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const v = a[I]; return v; }
async function push_let(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let v = a[0]; v = a[I]; return v; }
async function push_nullish(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] ?? 7; }
async function push_or(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] || a[I]; }
async function push_and(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[0] && a[I]; }
async function push_cond(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a.length > 1 ? a[I] : 0; }
async function push_same(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] === undefined; }
async function push_typeof(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return typeof a[I]; }
async function push_str(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return `${a[I]}`; }
async function push_obj(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return { v: a[I] }; }
async function push_arr(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return [a[I]]; }
async function push_loop(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function push_looplast(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function push_closure(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); const g = () => a[I]; return g(); }
async function push_arg(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return show(a[I]); }
async function push_plus(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return a[I] + 1; }
async function push_neg(I: number): Promise<any> { await 0; const a: number[] = []; for (let k = 0; k < 3; k++) a.push(k); return -a[I]; }
async function hole_ret(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I]; }
async function hole_local(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; const v = a[I]; return v; }
async function hole_let(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; let v = a[0]; v = a[I]; return v; }
async function hole_nullish(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] ?? 7; }
async function hole_or(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] || a[I]; }
async function hole_and(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[0] && a[I]; }
async function hole_cond(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a.length > 1 ? a[I] : 0; }
async function hole_same(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] === undefined; }
async function hole_typeof(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return typeof a[I]; }
async function hole_str(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return `${a[I]}`; }
async function hole_obj(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return { v: a[I] }; }
async function hole_arr(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return [a[I]]; }
async function hole_loop(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function hole_looplast(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function hole_closure(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; const g = () => a[I]; return g(); }
async function hole_arg(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return show(a[I]); }
async function hole_plus(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return a[I] + 1; }
async function hole_neg(I: number): Promise<any> { await 0; const a = [1, , 3] as number[]; const i5 = 1; return -a[I]; }
async function newarr_ret(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[I]; }
async function newarr_local(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; const v = a[I]; return v; }
async function newarr_let(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; let v = a[0]; v = a[I]; return v; }
async function newarr_nullish(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[I] ?? 7; }
async function newarr_or(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[I] || a[I]; }
async function newarr_and(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[0] && a[I]; }
async function newarr_cond(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a.length > 1 ? a[I] : 0; }
async function newarr_same(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[I] === undefined; }
async function newarr_typeof(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return typeof a[I]; }
async function newarr_str(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return `${a[I]}`; }
async function newarr_obj(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return { v: a[I] }; }
async function newarr_arr(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return [a[I]]; }
async function newarr_loop(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function newarr_looplast(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function newarr_closure(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; const g = () => a[I]; return g(); }
async function newarr_arg(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return show(a[I]); }
async function newarr_plus(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return a[I] + 1; }
async function newarr_neg(I: number): Promise<any> { await 0; const a = new Array<number>(4); a[0] = 1; return -a[I]; }
async function map_ret(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[I]; }
async function map_local(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); const v = a[I]; return v; }
async function map_let(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); let v = a[0]; v = a[I]; return v; }
async function map_nullish(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] ?? 7; }
async function map_or(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] || a[I]; }
async function map_and(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[0] && a[I]; }
async function map_cond(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a.length > 1 ? a[I] : 0; }
async function map_same(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] === undefined; }
async function map_typeof(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return typeof a[I]; }
async function map_str(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return `${a[I]}`; }
async function map_obj(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return { v: a[I] }; }
async function map_arr(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return [a[I]]; }
async function map_loop(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); const out: any[] = []; for (let i = 0; i < 6; i++) out.push(a[i]); return out; }
async function map_looplast(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); let last: any = 0; for (let i = 0; i < 6; i++) last = a[i]; return last; }
async function map_closure(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); const g = () => a[I]; return g(); }
async function map_arg(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return show(a[I]); }
async function map_plus(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return a[I] + 1; }
async function map_neg(I: number): Promise<any> { await 0; const a = [1, 2, 3].map((x) => x * 2); return -a[I]; }
async function main() {
  console.log("lit_ret", dump(await lit_ret(5)));
  console.log("lit_local", dump(await lit_local(5)));
  console.log("lit_let", dump(await lit_let(5)));
  console.log("lit_nullish", dump(await lit_nullish(5)));
  console.log("lit_or", dump(await lit_or(5)));
  console.log("lit_and", dump(await lit_and(5)));
  console.log("lit_cond", dump(await lit_cond(5)));
  console.log("lit_same", dump(await lit_same(5)));
  console.log("lit_typeof", dump(await lit_typeof(5)));
  console.log("lit_str", dump(await lit_str(5)));
  console.log("lit_obj", dump(await lit_obj(5)));
  console.log("lit_arr", dump(await lit_arr(5)));
  console.log("lit_loop", dump(await lit_loop(5)));
  console.log("lit_looplast", dump(await lit_looplast(5)));
  console.log("lit_closure", dump(await lit_closure(5)));
  console.log("lit_arg", dump(await lit_arg(5)));
  console.log("lit_plus", dump(await lit_plus(5)));
  console.log("lit_neg", dump(await lit_neg(5)));
  console.log("float_ret", dump(await float_ret(5)));
  console.log("float_local", dump(await float_local(5)));
  console.log("float_let", dump(await float_let(5)));
  console.log("float_nullish", dump(await float_nullish(5)));
  console.log("float_or", dump(await float_or(5)));
  console.log("float_and", dump(await float_and(5)));
  console.log("float_cond", dump(await float_cond(5)));
  console.log("float_same", dump(await float_same(5)));
  console.log("float_typeof", dump(await float_typeof(5)));
  console.log("float_str", dump(await float_str(5)));
  console.log("float_obj", dump(await float_obj(5)));
  console.log("float_arr", dump(await float_arr(5)));
  console.log("float_loop", dump(await float_loop(5)));
  console.log("float_looplast", dump(await float_looplast(5)));
  console.log("float_closure", dump(await float_closure(5)));
  console.log("float_arg", dump(await float_arg(5)));
  console.log("float_plus", dump(await float_plus(5)));
  console.log("float_neg", dump(await float_neg(5)));
  console.log("typed_ret", dump(await typed_ret(5)));
  console.log("typed_local", dump(await typed_local(5)));
  console.log("typed_let", dump(await typed_let(5)));
  console.log("typed_nullish", dump(await typed_nullish(5)));
  console.log("typed_or", dump(await typed_or(5)));
  console.log("typed_and", dump(await typed_and(5)));
  console.log("typed_cond", dump(await typed_cond(5)));
  console.log("typed_same", dump(await typed_same(5)));
  console.log("typed_typeof", dump(await typed_typeof(5)));
  console.log("typed_str", dump(await typed_str(5)));
  console.log("typed_obj", dump(await typed_obj(5)));
  console.log("typed_arr", dump(await typed_arr(5)));
  console.log("typed_loop", dump(await typed_loop(5)));
  console.log("typed_looplast", dump(await typed_looplast(5)));
  console.log("typed_closure", dump(await typed_closure(5)));
  console.log("typed_arg", dump(await typed_arg(5)));
  console.log("typed_plus", dump(await typed_plus(5)));
  console.log("typed_neg", dump(await typed_neg(5)));
  console.log("push_ret", dump(await push_ret(5)));
  console.log("push_local", dump(await push_local(5)));
  console.log("push_let", dump(await push_let(5)));
  console.log("push_nullish", dump(await push_nullish(5)));
  console.log("push_or", dump(await push_or(5)));
  console.log("push_and", dump(await push_and(5)));
  console.log("push_cond", dump(await push_cond(5)));
  console.log("push_same", dump(await push_same(5)));
  console.log("push_typeof", dump(await push_typeof(5)));
  console.log("push_str", dump(await push_str(5)));
  console.log("push_obj", dump(await push_obj(5)));
  console.log("push_arr", dump(await push_arr(5)));
  console.log("push_loop", dump(await push_loop(5)));
  console.log("push_looplast", dump(await push_looplast(5)));
  console.log("push_closure", dump(await push_closure(5)));
  console.log("push_arg", dump(await push_arg(5)));
  console.log("push_plus", dump(await push_plus(5)));
  console.log("push_neg", dump(await push_neg(5)));
  console.log("hole_ret", dump(await hole_ret(1)));
  console.log("hole_local", dump(await hole_local(1)));
  console.log("hole_let", dump(await hole_let(1)));
  console.log("hole_nullish", dump(await hole_nullish(1)));
  console.log("hole_or", dump(await hole_or(1)));
  console.log("hole_and", dump(await hole_and(1)));
  console.log("hole_cond", dump(await hole_cond(1)));
  console.log("hole_same", dump(await hole_same(1)));
  console.log("hole_typeof", dump(await hole_typeof(1)));
  console.log("hole_str", dump(await hole_str(1)));
  console.log("hole_obj", dump(await hole_obj(1)));
  console.log("hole_arr", dump(await hole_arr(1)));
  console.log("hole_loop", dump(await hole_loop(1)));
  console.log("hole_looplast", dump(await hole_looplast(1)));
  console.log("hole_closure", dump(await hole_closure(1)));
  console.log("hole_arg", dump(await hole_arg(1)));
  console.log("hole_plus", dump(await hole_plus(1)));
  console.log("hole_neg", dump(await hole_neg(1)));
  console.log("newarr_ret", dump(await newarr_ret(5)));
  console.log("newarr_local", dump(await newarr_local(5)));
  console.log("newarr_let", dump(await newarr_let(5)));
  console.log("newarr_nullish", dump(await newarr_nullish(5)));
  console.log("newarr_or", dump(await newarr_or(5)));
  console.log("newarr_and", dump(await newarr_and(5)));
  console.log("newarr_cond", dump(await newarr_cond(5)));
  console.log("newarr_same", dump(await newarr_same(5)));
  console.log("newarr_typeof", dump(await newarr_typeof(5)));
  console.log("newarr_str", dump(await newarr_str(5)));
  console.log("newarr_obj", dump(await newarr_obj(5)));
  console.log("newarr_arr", dump(await newarr_arr(5)));
  console.log("newarr_loop", dump(await newarr_loop(5)));
  console.log("newarr_looplast", dump(await newarr_looplast(5)));
  console.log("newarr_closure", dump(await newarr_closure(5)));
  console.log("newarr_arg", dump(await newarr_arg(5)));
  console.log("newarr_plus", dump(await newarr_plus(5)));
  console.log("newarr_neg", dump(await newarr_neg(5)));
  console.log("map_ret", dump(await map_ret(5)));
  console.log("map_local", dump(await map_local(5)));
  console.log("map_let", dump(await map_let(5)));
  console.log("map_nullish", dump(await map_nullish(5)));
  console.log("map_or", dump(await map_or(5)));
  console.log("map_and", dump(await map_and(5)));
  console.log("map_cond", dump(await map_cond(5)));
  console.log("map_same", dump(await map_same(5)));
  console.log("map_typeof", dump(await map_typeof(5)));
  console.log("map_str", dump(await map_str(5)));
  console.log("map_obj", dump(await map_obj(5)));
  console.log("map_arr", dump(await map_arr(5)));
  console.log("map_loop", dump(await map_loop(5)));
  console.log("map_looplast", dump(await map_looplast(5)));
  console.log("map_closure", dump(await map_closure(5)));
  console.log("map_arg", dump(await map_arg(5)));
  console.log("map_plus", dump(await map_plus(5)));
  console.log("map_neg", dump(await map_neg(5)));
}
main();
