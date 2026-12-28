function* lit_sum(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* lit_sumlen(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* lit_arith(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* lit_less(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* lit_equal(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* lit_looseeq(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* lit_math(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* lit_key(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* lit_concat(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* lit_bits(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* lit_truthy(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* lit_isundef(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* lit_nullish(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* lit_local(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* lit_store(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* lit_ret(n: number) { yield 0; const a = [10, 20, 30, 40, 50]; yield a[n - 1]; }
function* push_sum(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* push_sumlen(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* push_arith(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* push_less(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* push_equal(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* push_looseeq(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* push_math(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* push_key(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* push_concat(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* push_bits(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* push_truthy(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* push_isundef(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* push_nullish(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* push_local(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* push_store(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* push_ret(n: number) { yield 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); yield a[n - 1]; }
function* decl_sum(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* decl_sumlen(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* decl_arith(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* decl_less(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* decl_equal(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* decl_looseeq(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* decl_math(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* decl_key(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* decl_concat(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* decl_bits(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* decl_truthy(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* decl_isundef(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* decl_nullish(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* decl_local(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* decl_store(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* decl_ret(n: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); yield a[n - 1]; }
function* param_sum(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* param_sumlen(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* param_arith(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* param_less(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* param_equal(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* param_looseeq(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* param_math(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* param_key(a: number[], n: number) { yield 0;  const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* param_concat(a: number[], n: number) { yield 0;  let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* param_bits(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* param_truthy(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* param_isundef(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* param_nullish(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* param_local(a: number[], n: number) { yield 0;  let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* param_store(a: number[], n: number) { yield 0;  for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* param_ret(a: number[], n: number) { yield 0;  yield a[n - 1]; }
function* typed_sum(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* typed_sumlen(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* typed_arith(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* typed_less(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* typed_equal(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* typed_looseeq(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* typed_math(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* typed_key(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* typed_concat(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* typed_bits(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* typed_truthy(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* typed_isundef(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* typed_nullish(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* typed_local(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* typed_store(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* typed_ret(n: number) { yield 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; yield a[n - 1]; }
function* ints_sum(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; yield s; }
function* ints_sumlen(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; yield s; }
function* ints_arith(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; yield s; }
function* ints_less(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; yield s; }
function* ints_equal(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; yield s; }
function* ints_looseeq(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; yield s; }
function* ints_math(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); yield s; }
function* ints_key(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; yield s; }
function* ints_concat(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; yield s; }
function* ints_bits(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; yield s; }
function* ints_truthy(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; yield s; }
function* ints_isundef(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; yield s; }
function* ints_nullish(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; yield s; }
function* ints_local(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } yield s; }
function* ints_store(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; yield a[n - 1]; }
function* ints_ret(n: number) { yield 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; yield a[n - 1]; }
async function main() {
  console.log("lit_sum", [...lit_sum(5)].join());
  console.log("lit_sumlen", [...lit_sumlen(5)].join());
  console.log("lit_arith", [...lit_arith(5)].join());
  console.log("lit_less", [...lit_less(5)].join());
  console.log("lit_equal", [...lit_equal(5)].join());
  console.log("lit_looseeq", [...lit_looseeq(5)].join());
  console.log("lit_math", [...lit_math(5)].join());
  console.log("lit_key", [...lit_key(5)].join());
  console.log("lit_concat", [...lit_concat(5)].join());
  console.log("lit_bits", [...lit_bits(5)].join());
  console.log("lit_truthy", [...lit_truthy(5)].join());
  console.log("lit_isundef", [...lit_isundef(5)].join());
  console.log("lit_nullish", [...lit_nullish(5)].join());
  console.log("lit_local", [...lit_local(5)].join());
  console.log("lit_store", [...lit_store(5)].join());
  console.log("lit_ret", [...lit_ret(5)].join());
  console.log("push_sum", [...push_sum(5)].join());
  console.log("push_sumlen", [...push_sumlen(5)].join());
  console.log("push_arith", [...push_arith(5)].join());
  console.log("push_less", [...push_less(5)].join());
  console.log("push_equal", [...push_equal(5)].join());
  console.log("push_looseeq", [...push_looseeq(5)].join());
  console.log("push_math", [...push_math(5)].join());
  console.log("push_key", [...push_key(5)].join());
  console.log("push_concat", [...push_concat(5)].join());
  console.log("push_bits", [...push_bits(5)].join());
  console.log("push_truthy", [...push_truthy(5)].join());
  console.log("push_isundef", [...push_isundef(5)].join());
  console.log("push_nullish", [...push_nullish(5)].join());
  console.log("push_local", [...push_local(5)].join());
  console.log("push_store", [...push_store(5)].join());
  console.log("push_ret", [...push_ret(5)].join());
  console.log("decl_sum", [...decl_sum(5)].join());
  console.log("decl_sumlen", [...decl_sumlen(5)].join());
  console.log("decl_arith", [...decl_arith(5)].join());
  console.log("decl_less", [...decl_less(5)].join());
  console.log("decl_equal", [...decl_equal(5)].join());
  console.log("decl_looseeq", [...decl_looseeq(5)].join());
  console.log("decl_math", [...decl_math(5)].join());
  console.log("decl_key", [...decl_key(5)].join());
  console.log("decl_concat", [...decl_concat(5)].join());
  console.log("decl_bits", [...decl_bits(5)].join());
  console.log("decl_truthy", [...decl_truthy(5)].join());
  console.log("decl_isundef", [...decl_isundef(5)].join());
  console.log("decl_nullish", [...decl_nullish(5)].join());
  console.log("decl_local", [...decl_local(5)].join());
  console.log("decl_store", [...decl_store(5)].join());
  console.log("decl_ret", [...decl_ret(5)].join());
  console.log("param_sum", [...param_sum([10, 20, 30, 40, 50], 5)].join());
  console.log("param_sumlen", [...param_sumlen([10, 20, 30, 40, 50], 5)].join());
  console.log("param_arith", [...param_arith([10, 20, 30, 40, 50], 5)].join());
  console.log("param_less", [...param_less([10, 20, 30, 40, 50], 5)].join());
  console.log("param_equal", [...param_equal([10, 20, 30, 40, 50], 5)].join());
  console.log("param_looseeq", [...param_looseeq([10, 20, 30, 40, 50], 5)].join());
  console.log("param_math", [...param_math([10, 20, 30, 40, 50], 5)].join());
  console.log("param_key", [...param_key([10, 20, 30, 40, 50], 5)].join());
  console.log("param_concat", [...param_concat([10, 20, 30, 40, 50], 5)].join());
  console.log("param_bits", [...param_bits([10, 20, 30, 40, 50], 5)].join());
  console.log("param_truthy", [...param_truthy([10, 20, 30, 40, 50], 5)].join());
  console.log("param_isundef", [...param_isundef([10, 20, 30, 40, 50], 5)].join());
  console.log("param_nullish", [...param_nullish([10, 20, 30, 40, 50], 5)].join());
  console.log("param_local", [...param_local([10, 20, 30, 40, 50], 5)].join());
  console.log("param_store", [...param_store([10, 20, 30, 40, 50], 5)].join());
  console.log("param_ret", [...param_ret([10, 20, 30, 40, 50], 5)].join());
  console.log("typed_sum", [...typed_sum(5)].join());
  console.log("typed_sumlen", [...typed_sumlen(5)].join());
  console.log("typed_arith", [...typed_arith(5)].join());
  console.log("typed_less", [...typed_less(5)].join());
  console.log("typed_equal", [...typed_equal(5)].join());
  console.log("typed_looseeq", [...typed_looseeq(5)].join());
  console.log("typed_math", [...typed_math(5)].join());
  console.log("typed_key", [...typed_key(5)].join());
  console.log("typed_concat", [...typed_concat(5)].join());
  console.log("typed_bits", [...typed_bits(5)].join());
  console.log("typed_truthy", [...typed_truthy(5)].join());
  console.log("typed_isundef", [...typed_isundef(5)].join());
  console.log("typed_nullish", [...typed_nullish(5)].join());
  console.log("typed_local", [...typed_local(5)].join());
  console.log("typed_store", [...typed_store(5)].join());
  console.log("typed_ret", [...typed_ret(5)].join());
  console.log("ints_sum", [...ints_sum(5)].join());
  console.log("ints_sumlen", [...ints_sumlen(5)].join());
  console.log("ints_arith", [...ints_arith(5)].join());
  console.log("ints_less", [...ints_less(5)].join());
  console.log("ints_equal", [...ints_equal(5)].join());
  console.log("ints_looseeq", [...ints_looseeq(5)].join());
  console.log("ints_math", [...ints_math(5)].join());
  console.log("ints_key", [...ints_key(5)].join());
  console.log("ints_concat", [...ints_concat(5)].join());
  console.log("ints_bits", [...ints_bits(5)].join());
  console.log("ints_truthy", [...ints_truthy(5)].join());
  console.log("ints_isundef", [...ints_isundef(5)].join());
  console.log("ints_nullish", [...ints_nullish(5)].join());
  console.log("ints_local", [...ints_local(5)].join());
  console.log("ints_store", [...ints_store(5)].join());
  console.log("ints_ret", [...ints_ret(5)].join());
}
main();
