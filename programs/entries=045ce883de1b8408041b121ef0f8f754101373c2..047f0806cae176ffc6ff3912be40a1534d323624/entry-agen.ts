async function last(g: any) { let r; for (let x = await g.next(); ; x = await g.next()) { r = x.value; if (x.done) return r; } }
async function* lit_sum(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* lit_sumlen(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* lit_arith(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* lit_less(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* lit_equal(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* lit_looseeq(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* lit_math(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* lit_key(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* lit_concat(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* lit_bits(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* lit_truthy(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* lit_isundef(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* lit_nullish(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* lit_local(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* lit_store(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* lit_ret(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; return a[n - 1]; }
async function* push_sum(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* push_sumlen(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* push_arith(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* push_less(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* push_equal(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* push_looseeq(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* push_math(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* push_key(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* push_concat(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* push_bits(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* push_truthy(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* push_isundef(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* push_nullish(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* push_local(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* push_store(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* push_ret(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); return a[n - 1]; }
async function* decl_sum(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* decl_sumlen(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* decl_arith(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* decl_less(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* decl_equal(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* decl_looseeq(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* decl_math(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* decl_key(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* decl_concat(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* decl_bits(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* decl_truthy(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* decl_isundef(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* decl_nullish(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* decl_local(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* decl_store(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* decl_ret(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); return a[n - 1]; }
async function* param_sum(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* param_sumlen(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* param_arith(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* param_less(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* param_equal(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* param_looseeq(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* param_math(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* param_key(a: number[], n: number) { yield 0;  const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* param_concat(a: number[], n: number) { yield 0;  let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* param_bits(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* param_truthy(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* param_isundef(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* param_nullish(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* param_local(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* param_store(a: number[], n: number) { yield 0;  for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* param_ret(a: number[], n: number) { yield 0;  return a[n - 1]; }
async function* typed_sum(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* typed_sumlen(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* typed_arith(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* typed_less(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* typed_equal(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* typed_looseeq(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* typed_math(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* typed_key(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* typed_concat(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* typed_bits(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* typed_truthy(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* typed_isundef(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* typed_nullish(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* typed_local(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* typed_store(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* typed_ret(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; return a[n - 1]; }
async function* ints_sum(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function* ints_sumlen(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function* ints_arith(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function* ints_less(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function* ints_equal(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function* ints_looseeq(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function* ints_math(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function* ints_key(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function* ints_concat(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function* ints_bits(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function* ints_truthy(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function* ints_isundef(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function* ints_nullish(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function* ints_local(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function* ints_store(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function* ints_ret(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; return a[n - 1]; }
async function main() {
  console.log("lit_sum", await last(lit_sum(5)));
  console.log("lit_sumlen", await last(lit_sumlen(5)));
  console.log("lit_arith", await last(lit_arith(5)));
  console.log("lit_less", await last(lit_less(5)));
  console.log("lit_equal", await last(lit_equal(5)));
  console.log("lit_looseeq", await last(lit_looseeq(5)));
  console.log("lit_math", await last(lit_math(5)));
  console.log("lit_key", await last(lit_key(5)));
  console.log("lit_concat", await last(lit_concat(5)));
  console.log("lit_bits", await last(lit_bits(5)));
  console.log("lit_truthy", await last(lit_truthy(5)));
  console.log("lit_isundef", await last(lit_isundef(5)));
  console.log("lit_nullish", await last(lit_nullish(5)));
  console.log("lit_local", await last(lit_local(5)));
  console.log("lit_store", await last(lit_store(5)));
  console.log("lit_ret", await last(lit_ret(5)));
  console.log("push_sum", await last(push_sum(5)));
  console.log("push_sumlen", await last(push_sumlen(5)));
  console.log("push_arith", await last(push_arith(5)));
  console.log("push_less", await last(push_less(5)));
  console.log("push_equal", await last(push_equal(5)));
  console.log("push_looseeq", await last(push_looseeq(5)));
  console.log("push_math", await last(push_math(5)));
  console.log("push_key", await last(push_key(5)));
  console.log("push_concat", await last(push_concat(5)));
  console.log("push_bits", await last(push_bits(5)));
  console.log("push_truthy", await last(push_truthy(5)));
  console.log("push_isundef", await last(push_isundef(5)));
  console.log("push_nullish", await last(push_nullish(5)));
  console.log("push_local", await last(push_local(5)));
  console.log("push_store", await last(push_store(5)));
  console.log("push_ret", await last(push_ret(5)));
  console.log("decl_sum", await last(decl_sum(5)));
  console.log("decl_sumlen", await last(decl_sumlen(5)));
  console.log("decl_arith", await last(decl_arith(5)));
  console.log("decl_less", await last(decl_less(5)));
  console.log("decl_equal", await last(decl_equal(5)));
  console.log("decl_looseeq", await last(decl_looseeq(5)));
  console.log("decl_math", await last(decl_math(5)));
  console.log("decl_key", await last(decl_key(5)));
  console.log("decl_concat", await last(decl_concat(5)));
  console.log("decl_bits", await last(decl_bits(5)));
  console.log("decl_truthy", await last(decl_truthy(5)));
  console.log("decl_isundef", await last(decl_isundef(5)));
  console.log("decl_nullish", await last(decl_nullish(5)));
  console.log("decl_local", await last(decl_local(5)));
  console.log("decl_store", await last(decl_store(5)));
  console.log("decl_ret", await last(decl_ret(5)));
  console.log("param_sum", await last(param_sum([10, 20, 30, 40, 50], 5)));
  console.log("param_sumlen", await last(param_sumlen([10, 20, 30, 40, 50], 5)));
  console.log("param_arith", await last(param_arith([10, 20, 30, 40, 50], 5)));
  console.log("param_less", await last(param_less([10, 20, 30, 40, 50], 5)));
  console.log("param_equal", await last(param_equal([10, 20, 30, 40, 50], 5)));
  console.log("param_looseeq", await last(param_looseeq([10, 20, 30, 40, 50], 5)));
  console.log("param_math", await last(param_math([10, 20, 30, 40, 50], 5)));
  console.log("param_key", await last(param_key([10, 20, 30, 40, 50], 5)));
  console.log("param_concat", await last(param_concat([10, 20, 30, 40, 50], 5)));
  console.log("param_bits", await last(param_bits([10, 20, 30, 40, 50], 5)));
  console.log("param_truthy", await last(param_truthy([10, 20, 30, 40, 50], 5)));
  console.log("param_isundef", await last(param_isundef([10, 20, 30, 40, 50], 5)));
  console.log("param_nullish", await last(param_nullish([10, 20, 30, 40, 50], 5)));
  console.log("param_local", await last(param_local([10, 20, 30, 40, 50], 5)));
  console.log("param_store", await last(param_store([10, 20, 30, 40, 50], 5)));
  console.log("param_ret", await last(param_ret([10, 20, 30, 40, 50], 5)));
  console.log("typed_sum", await last(typed_sum(5)));
  console.log("typed_sumlen", await last(typed_sumlen(5)));
  console.log("typed_arith", await last(typed_arith(5)));
  console.log("typed_less", await last(typed_less(5)));
  console.log("typed_equal", await last(typed_equal(5)));
  console.log("typed_looseeq", await last(typed_looseeq(5)));
  console.log("typed_math", await last(typed_math(5)));
  console.log("typed_key", await last(typed_key(5)));
  console.log("typed_concat", await last(typed_concat(5)));
  console.log("typed_bits", await last(typed_bits(5)));
  console.log("typed_truthy", await last(typed_truthy(5)));
  console.log("typed_isundef", await last(typed_isundef(5)));
  console.log("typed_nullish", await last(typed_nullish(5)));
  console.log("typed_local", await last(typed_local(5)));
  console.log("typed_store", await last(typed_store(5)));
  console.log("typed_ret", await last(typed_ret(5)));
  console.log("ints_sum", await last(ints_sum(5)));
  console.log("ints_sumlen", await last(ints_sumlen(5)));
  console.log("ints_arith", await last(ints_arith(5)));
  console.log("ints_less", await last(ints_less(5)));
  console.log("ints_equal", await last(ints_equal(5)));
  console.log("ints_looseeq", await last(ints_looseeq(5)));
  console.log("ints_math", await last(ints_math(5)));
  console.log("ints_key", await last(ints_key(5)));
  console.log("ints_concat", await last(ints_concat(5)));
  console.log("ints_bits", await last(ints_bits(5)));
  console.log("ints_truthy", await last(ints_truthy(5)));
  console.log("ints_isundef", await last(ints_isundef(5)));
  console.log("ints_nullish", await last(ints_nullish(5)));
  console.log("ints_local", await last(ints_local(5)));
  console.log("ints_store", await last(ints_store(5)));
  console.log("ints_ret", await last(ints_ret(5)));
}
main();
