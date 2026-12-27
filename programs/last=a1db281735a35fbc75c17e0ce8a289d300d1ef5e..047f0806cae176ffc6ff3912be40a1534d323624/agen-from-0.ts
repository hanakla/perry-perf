const want: string[] = ["lit_ret undefined", "lit_local undefined", "lit_let undefined", "lit_nullish number:7", "lit_or undefined", "lit_and undefined", "lit_cond undefined", "lit_same boolean:true", "lit_typeof string:undefined", "lit_str string:undefined", "lit_obj {v:undefined}", "lit_arr [undefined]", "lit_loop [number:10,number:20,number:30,undefined,undefined,undefined]", "lit_looplast undefined", "lit_closure undefined", "lit_arg string:undefined:undefined", "lit_plus number:NaN", "lit_neg number:NaN", "float_ret undefined", "float_local undefined", "float_let undefined", "float_nullish number:7", "float_or undefined", "float_and undefined", "float_cond undefined", "float_same boolean:true", "float_typeof string:undefined", "float_str string:undefined", "float_obj {v:undefined}", "float_arr [undefined]", "float_loop [number:1.5,number:2.5,number:3.5,undefined,undefined,undefined]", "float_looplast undefined", "float_closure undefined", "float_arg string:undefined:undefined", "float_plus number:NaN", "float_neg number:NaN", "typed_ret undefined", "typed_local undefined", "typed_let undefined", "typed_nullish number:7", "typed_or undefined", "typed_and undefined", "typed_cond undefined", "typed_same boolean:true", "typed_typeof string:undefined", "typed_str string:undefined", "typed_obj {v:undefined}", "typed_arr [undefined]", "typed_loop [number:10,number:20,number:30,undefined,undefined,undefined]", "typed_looplast undefined", "typed_closure undefined", "typed_arg string:undefined:undefined", "typed_plus number:NaN", "typed_neg number:NaN", "push_ret undefined", "push_local undefined", "push_let undefined", "push_nullish number:7", "push_or undefined", "push_and number:0", "push_cond undefined", "push_same boolean:true", "push_typeof string:undefined", "push_str string:undefined", "push_obj {v:undefined}", "push_arr [undefined]", "push_loop [number:0,number:1,number:2,undefined,undefined,undefined]", "push_looplast undefined", "push_closure undefined", "push_arg string:undefined:undefined", "push_plus number:NaN", "push_neg number:NaN", "hole_ret undefined", "hole_local undefined", "hole_let undefined", "hole_nullish number:7", "hole_or undefined", "hole_and undefined", "hole_cond undefined", "hole_same boolean:true", "hole_typeof string:undefined", "hole_str string:undefined", "hole_obj {v:undefined}", "hole_arr [undefined]", "hole_loop [number:1,undefined,number:3,undefined,undefined,undefined]", "hole_looplast undefined", "hole_closure undefined", "hole_arg string:undefined:undefined", "hole_plus number:NaN", "hole_neg number:NaN", "newarr_ret undefined", "newarr_local undefined", "newarr_let undefined", "newarr_nullish number:7", "newarr_or undefined", "newarr_and undefined", "newarr_cond undefined", "newarr_same boolean:true", "newarr_typeof string:undefined", "newarr_str string:undefined", "newarr_obj {v:undefined}", "newarr_arr [undefined]", "newarr_loop [number:1,undefined,undefined,undefined,undefined,undefined]", "newarr_looplast undefined", "newarr_closure undefined", "newarr_arg string:undefined:undefined", "newarr_plus number:NaN", "newarr_neg number:NaN", "map_ret undefined", "map_local undefined", "map_let undefined", "map_nullish number:7", "map_or undefined", "map_and undefined", "map_cond undefined", "map_same boolean:true", "map_typeof string:undefined", "map_str string:undefined", "map_obj {v:undefined}", "map_arr [undefined]", "map_loop [number:2,number:4,number:6,undefined,undefined,undefined]", "map_looplast undefined", "map_closure undefined", "map_arg string:undefined:undefined", "map_plus number:NaN", "map_neg number:NaN"];
const got: string[] = [];
function line(name: string, value: any) { got.push(name + " " + value); }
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
  line("lit_ret", dump(await alast(lit_ret(5))));
  line("lit_local", dump(await alast(lit_local(5))));
  line("lit_let", dump(await alast(lit_let(5))));
  line("lit_nullish", dump(await alast(lit_nullish(5))));
  line("lit_or", dump(await alast(lit_or(5))));
  line("lit_and", dump(await alast(lit_and(5))));
  line("lit_cond", dump(await alast(lit_cond(5))));
  line("lit_same", dump(await alast(lit_same(5))));
  line("lit_typeof", dump(await alast(lit_typeof(5))));
  line("lit_str", dump(await alast(lit_str(5))));
  line("lit_obj", dump(await alast(lit_obj(5))));
  line("lit_arr", dump(await alast(lit_arr(5))));
  line("lit_loop", dump(await alast(lit_loop(5))));
  line("lit_looplast", dump(await alast(lit_looplast(5))));
  line("lit_closure", dump(await alast(lit_closure(5))));
  line("lit_arg", dump(await alast(lit_arg(5))));
  line("lit_plus", dump(await alast(lit_plus(5))));
  line("lit_neg", dump(await alast(lit_neg(5))));
  line("float_ret", dump(await alast(float_ret(5))));
  line("float_local", dump(await alast(float_local(5))));
  line("float_let", dump(await alast(float_let(5))));
  line("float_nullish", dump(await alast(float_nullish(5))));
  line("float_or", dump(await alast(float_or(5))));
  line("float_and", dump(await alast(float_and(5))));
  line("float_cond", dump(await alast(float_cond(5))));
  line("float_same", dump(await alast(float_same(5))));
  line("float_typeof", dump(await alast(float_typeof(5))));
  line("float_str", dump(await alast(float_str(5))));
  line("float_obj", dump(await alast(float_obj(5))));
  line("float_arr", dump(await alast(float_arr(5))));
  line("float_loop", dump(await alast(float_loop(5))));
  line("float_looplast", dump(await alast(float_looplast(5))));
  line("float_closure", dump(await alast(float_closure(5))));
  line("float_arg", dump(await alast(float_arg(5))));
  line("float_plus", dump(await alast(float_plus(5))));
  line("float_neg", dump(await alast(float_neg(5))));
  line("typed_ret", dump(await alast(typed_ret(5))));
  line("typed_local", dump(await alast(typed_local(5))));
  line("typed_let", dump(await alast(typed_let(5))));
  line("typed_nullish", dump(await alast(typed_nullish(5))));
  line("typed_or", dump(await alast(typed_or(5))));
  line("typed_and", dump(await alast(typed_and(5))));
  line("typed_cond", dump(await alast(typed_cond(5))));
  line("typed_same", dump(await alast(typed_same(5))));
  line("typed_typeof", dump(await alast(typed_typeof(5))));
  line("typed_str", dump(await alast(typed_str(5))));
  line("typed_obj", dump(await alast(typed_obj(5))));
  line("typed_arr", dump(await alast(typed_arr(5))));
  line("typed_loop", dump(await alast(typed_loop(5))));
  line("typed_looplast", dump(await alast(typed_looplast(5))));
  line("typed_closure", dump(await alast(typed_closure(5))));
  line("typed_arg", dump(await alast(typed_arg(5))));
  line("typed_plus", dump(await alast(typed_plus(5))));
  line("typed_neg", dump(await alast(typed_neg(5))));
  line("push_ret", dump(await alast(push_ret(5))));
  line("push_local", dump(await alast(push_local(5))));
  line("push_let", dump(await alast(push_let(5))));
  line("push_nullish", dump(await alast(push_nullish(5))));
  line("push_or", dump(await alast(push_or(5))));
  line("push_and", dump(await alast(push_and(5))));
  line("push_cond", dump(await alast(push_cond(5))));
  line("push_same", dump(await alast(push_same(5))));
  line("push_typeof", dump(await alast(push_typeof(5))));
  line("push_str", dump(await alast(push_str(5))));
  line("push_obj", dump(await alast(push_obj(5))));
  line("push_arr", dump(await alast(push_arr(5))));
  line("push_loop", dump(await alast(push_loop(5))));
  line("push_looplast", dump(await alast(push_looplast(5))));
  line("push_closure", dump(await alast(push_closure(5))));
  line("push_arg", dump(await alast(push_arg(5))));
  line("push_plus", dump(await alast(push_plus(5))));
  line("push_neg", dump(await alast(push_neg(5))));
  line("hole_ret", dump(await alast(hole_ret(1))));
  line("hole_local", dump(await alast(hole_local(1))));
  line("hole_let", dump(await alast(hole_let(1))));
  line("hole_nullish", dump(await alast(hole_nullish(1))));
  line("hole_or", dump(await alast(hole_or(1))));
  line("hole_and", dump(await alast(hole_and(1))));
  line("hole_cond", dump(await alast(hole_cond(1))));
  line("hole_same", dump(await alast(hole_same(1))));
  line("hole_typeof", dump(await alast(hole_typeof(1))));
  line("hole_str", dump(await alast(hole_str(1))));
  line("hole_obj", dump(await alast(hole_obj(1))));
  line("hole_arr", dump(await alast(hole_arr(1))));
  line("hole_loop", dump(await alast(hole_loop(1))));
  line("hole_looplast", dump(await alast(hole_looplast(1))));
  line("hole_closure", dump(await alast(hole_closure(1))));
  line("hole_arg", dump(await alast(hole_arg(1))));
  line("hole_plus", dump(await alast(hole_plus(1))));
  line("hole_neg", dump(await alast(hole_neg(1))));
  line("newarr_ret", dump(await alast(newarr_ret(5))));
  line("newarr_local", dump(await alast(newarr_local(5))));
  line("newarr_let", dump(await alast(newarr_let(5))));
  line("newarr_nullish", dump(await alast(newarr_nullish(5))));
  line("newarr_or", dump(await alast(newarr_or(5))));
  line("newarr_and", dump(await alast(newarr_and(5))));
  line("newarr_cond", dump(await alast(newarr_cond(5))));
  line("newarr_same", dump(await alast(newarr_same(5))));
  line("newarr_typeof", dump(await alast(newarr_typeof(5))));
  line("newarr_str", dump(await alast(newarr_str(5))));
  line("newarr_obj", dump(await alast(newarr_obj(5))));
  line("newarr_arr", dump(await alast(newarr_arr(5))));
  line("newarr_loop", dump(await alast(newarr_loop(5))));
  line("newarr_looplast", dump(await alast(newarr_looplast(5))));
  line("newarr_closure", dump(await alast(newarr_closure(5))));
  line("newarr_arg", dump(await alast(newarr_arg(5))));
  line("newarr_plus", dump(await alast(newarr_plus(5))));
  line("newarr_neg", dump(await alast(newarr_neg(5))));
  line("map_ret", dump(await alast(map_ret(5))));
  line("map_local", dump(await alast(map_local(5))));
  line("map_let", dump(await alast(map_let(5))));
  line("map_nullish", dump(await alast(map_nullish(5))));
  line("map_or", dump(await alast(map_or(5))));
  line("map_and", dump(await alast(map_and(5))));
  line("map_cond", dump(await alast(map_cond(5))));
  line("map_same", dump(await alast(map_same(5))));
  line("map_typeof", dump(await alast(map_typeof(5))));
  line("map_str", dump(await alast(map_str(5))));
  line("map_obj", dump(await alast(map_obj(5))));
  line("map_arr", dump(await alast(map_arr(5))));
  line("map_loop", dump(await alast(map_loop(5))));
  line("map_looplast", dump(await alast(map_looplast(5))));
  line("map_closure", dump(await alast(map_closure(5))));
  line("map_arg", dump(await alast(map_arg(5))));
  line("map_plus", dump(await alast(map_plus(5))));
  line("map_neg", dump(await alast(map_neg(5))));
  const bad = got.filter((g, i) => g !== want[i]);
  console.log(String(bad.length) + " wrong " + bad.slice(0, 0 + 8).join(" "));
}
main();
