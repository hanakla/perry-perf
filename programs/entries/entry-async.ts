async function lit_sum(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function lit_sumlen(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function lit_arith(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function lit_less(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function lit_equal(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function lit_looseeq(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function lit_math(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function lit_key(n: number) { await 0; const a = [10, 20, 30, 40, 50]; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function lit_concat(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function lit_bits(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function lit_truthy(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function lit_isundef(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function lit_nullish(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function lit_local(n: number) { await 0; const a = [10, 20, 30, 40, 50]; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function lit_store(n: number) { await 0; const a = [10, 20, 30, 40, 50]; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function lit_ret(n: number) { await 0; const a = [10, 20, 30, 40, 50]; return a[n - 1]; }
async function push_sum(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function push_sumlen(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function push_arith(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function push_less(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function push_equal(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function push_looseeq(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function push_math(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function push_key(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function push_concat(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function push_bits(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function push_truthy(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function push_isundef(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function push_nullish(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function push_local(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function push_store(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function push_ret(n: number) { await 0; const a = []; for (let k = 0; k < n; k++) a.push(k * 10); return a[n - 1]; }
async function decl_sum(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function decl_sumlen(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function decl_arith(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function decl_less(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function decl_equal(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function decl_looseeq(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function decl_math(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function decl_key(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function decl_concat(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function decl_bits(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function decl_truthy(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function decl_isundef(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function decl_nullish(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function decl_local(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function decl_store(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function decl_ret(n: number) { await 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push(k * 10); return a[n - 1]; }
async function param_sum(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function param_sumlen(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function param_arith(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function param_less(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function param_equal(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function param_looseeq(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function param_math(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function param_key(a: number[], n: number) { await 0;  const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function param_concat(a: number[], n: number) { await 0;  let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function param_bits(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function param_truthy(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function param_isundef(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function param_nullish(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function param_local(a: number[], n: number) { await 0;  let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function param_store(a: number[], n: number) { await 0;  for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function param_ret(a: number[], n: number) { await 0;  return a[n - 1]; }
async function typed_sum(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function typed_sumlen(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function typed_arith(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function typed_less(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function typed_equal(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function typed_looseeq(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function typed_math(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function typed_key(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function typed_concat(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function typed_bits(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function typed_truthy(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function typed_isundef(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function typed_nullish(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function typed_local(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function typed_store(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function typed_ret(n: number) { await 0; const a = new Float64Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; return a[n - 1]; }
async function ints_sum(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i]; return s; }
async function ints_sumlen(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
async function ints_arith(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = s + a[i] * 2 - a[i] / 4; return s; }
async function ints_less(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] < 25) s++; return s; }
async function ints_equal(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === 20) s++; return s; }
async function ints_looseeq(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] == 20) s++; return s; }
async function ints_math(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += Math.max(a[i], 15) + Math.floor(a[i]); return s; }
async function ints_key(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; const b = [1, 2, 3, 4, 5]; let s = 0; for (let i = 0; i < n; i++) s += b[a[i] / 10]; return s; }
async function ints_concat(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = ''; for (let i = 0; i < n; i++) s += 'v' + a[i]; return s; }
async function ints_bits(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s = (s + (a[i] | 0)) ^ a[i]; return s; }
async function ints_truthy(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i]) s++; return s; }
async function ints_isundef(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) if (a[i] === undefined) s++; return s; }
async function ints_nullish(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) s += a[i] ?? 1; return s; }
async function ints_local(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; let s = 0; for (let i = 0; i < n; i++) { const v = a[i]; s += v; } return s; }
async function ints_store(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; for (let i = 1; i < n; i++) a[i] = a[i - 1] + a[i]; return a[n - 1]; }
async function ints_ret(n: number) { await 0; const a = new Int32Array(n); for (let k = 0; k < n; k++) a[k] = k * 10; return a[n - 1]; }
async function main() {
  console.log("lit_sum", await lit_sum(5));
  console.log("lit_sumlen", await lit_sumlen(5));
  console.log("lit_arith", await lit_arith(5));
  console.log("lit_less", await lit_less(5));
  console.log("lit_equal", await lit_equal(5));
  console.log("lit_looseeq", await lit_looseeq(5));
  console.log("lit_math", await lit_math(5));
  console.log("lit_key", await lit_key(5));
  console.log("lit_concat", await lit_concat(5));
  console.log("lit_bits", await lit_bits(5));
  console.log("lit_truthy", await lit_truthy(5));
  console.log("lit_isundef", await lit_isundef(5));
  console.log("lit_nullish", await lit_nullish(5));
  console.log("lit_local", await lit_local(5));
  console.log("lit_store", await lit_store(5));
  console.log("lit_ret", await lit_ret(5));
  console.log("push_sum", await push_sum(5));
  console.log("push_sumlen", await push_sumlen(5));
  console.log("push_arith", await push_arith(5));
  console.log("push_less", await push_less(5));
  console.log("push_equal", await push_equal(5));
  console.log("push_looseeq", await push_looseeq(5));
  console.log("push_math", await push_math(5));
  console.log("push_key", await push_key(5));
  console.log("push_concat", await push_concat(5));
  console.log("push_bits", await push_bits(5));
  console.log("push_truthy", await push_truthy(5));
  console.log("push_isundef", await push_isundef(5));
  console.log("push_nullish", await push_nullish(5));
  console.log("push_local", await push_local(5));
  console.log("push_store", await push_store(5));
  console.log("push_ret", await push_ret(5));
  console.log("decl_sum", await decl_sum(5));
  console.log("decl_sumlen", await decl_sumlen(5));
  console.log("decl_arith", await decl_arith(5));
  console.log("decl_less", await decl_less(5));
  console.log("decl_equal", await decl_equal(5));
  console.log("decl_looseeq", await decl_looseeq(5));
  console.log("decl_math", await decl_math(5));
  console.log("decl_key", await decl_key(5));
  console.log("decl_concat", await decl_concat(5));
  console.log("decl_bits", await decl_bits(5));
  console.log("decl_truthy", await decl_truthy(5));
  console.log("decl_isundef", await decl_isundef(5));
  console.log("decl_nullish", await decl_nullish(5));
  console.log("decl_local", await decl_local(5));
  console.log("decl_store", await decl_store(5));
  console.log("decl_ret", await decl_ret(5));
  console.log("param_sum", await param_sum([10, 20, 30, 40, 50], 5));
  console.log("param_sumlen", await param_sumlen([10, 20, 30, 40, 50], 5));
  console.log("param_arith", await param_arith([10, 20, 30, 40, 50], 5));
  console.log("param_less", await param_less([10, 20, 30, 40, 50], 5));
  console.log("param_equal", await param_equal([10, 20, 30, 40, 50], 5));
  console.log("param_looseeq", await param_looseeq([10, 20, 30, 40, 50], 5));
  console.log("param_math", await param_math([10, 20, 30, 40, 50], 5));
  console.log("param_key", await param_key([10, 20, 30, 40, 50], 5));
  console.log("param_concat", await param_concat([10, 20, 30, 40, 50], 5));
  console.log("param_bits", await param_bits([10, 20, 30, 40, 50], 5));
  console.log("param_truthy", await param_truthy([10, 20, 30, 40, 50], 5));
  console.log("param_isundef", await param_isundef([10, 20, 30, 40, 50], 5));
  console.log("param_nullish", await param_nullish([10, 20, 30, 40, 50], 5));
  console.log("param_local", await param_local([10, 20, 30, 40, 50], 5));
  console.log("param_store", await param_store([10, 20, 30, 40, 50], 5));
  console.log("param_ret", await param_ret([10, 20, 30, 40, 50], 5));
  console.log("typed_sum", await typed_sum(5));
  console.log("typed_sumlen", await typed_sumlen(5));
  console.log("typed_arith", await typed_arith(5));
  console.log("typed_less", await typed_less(5));
  console.log("typed_equal", await typed_equal(5));
  console.log("typed_looseeq", await typed_looseeq(5));
  console.log("typed_math", await typed_math(5));
  console.log("typed_key", await typed_key(5));
  console.log("typed_concat", await typed_concat(5));
  console.log("typed_bits", await typed_bits(5));
  console.log("typed_truthy", await typed_truthy(5));
  console.log("typed_isundef", await typed_isundef(5));
  console.log("typed_nullish", await typed_nullish(5));
  console.log("typed_local", await typed_local(5));
  console.log("typed_store", await typed_store(5));
  console.log("typed_ret", await typed_ret(5));
  console.log("ints_sum", await ints_sum(5));
  console.log("ints_sumlen", await ints_sumlen(5));
  console.log("ints_arith", await ints_arith(5));
  console.log("ints_less", await ints_less(5));
  console.log("ints_equal", await ints_equal(5));
  console.log("ints_looseeq", await ints_looseeq(5));
  console.log("ints_math", await ints_math(5));
  console.log("ints_key", await ints_key(5));
  console.log("ints_concat", await ints_concat(5));
  console.log("ints_bits", await ints_bits(5));
  console.log("ints_truthy", await ints_truthy(5));
  console.log("ints_isundef", await ints_isundef(5));
  console.log("ints_nullish", await ints_nullish(5));
  console.log("ints_local", await ints_local(5));
  console.log("ints_store", await ints_store(5));
  console.log("ints_ret", await ints_ret(5));
}
main();
