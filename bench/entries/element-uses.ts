// Nanoseconds for one turn of a loop over an array of numbers in an async generator, by what is done with the element.
const READS = 1 << 19;
async function* lit_sum(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += a[i]; } yield s; }
async function* lit_math(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += Math.max(a[i], 15) + Math.floor(a[i]); } yield s; }
async function* lit_truthy(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i]) s++; } yield s; }
async function* lit_isundef(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] === undefined) s++; else s += 2; } yield s; }
async function* lit_arith(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s = s + a[i] * 2 - a[i] / 4; } yield s; }
async function* lit_key(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; const b = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += b[a[i] / 1]; } yield s; }
async function* lit_bits(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s = (s + (a[i] | 0)) ^ a[i]; } yield s; }
async function* lit_less(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] < 9) s++; } yield s; }
async function* lit_equal(n: number, times: number) { yield 0; const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] === 5) s++; } yield s; }
async function* decl_sum(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += a[i]; } yield s; }
async function* decl_math(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += Math.max(a[i], 15) + Math.floor(a[i]); } yield s; }
async function* decl_truthy(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i]) s++; } yield s; }
async function* decl_isundef(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] === undefined) s++; else s += 2; } yield s; }
async function* decl_arith(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s = s + a[i] * 2 - a[i] / 4; } yield s; }
async function* decl_key(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); const b = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]; let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s += b[a[i] / 1]; } yield s; }
async function* decl_bits(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { s = (s + (a[i] | 0)) ^ a[i]; } yield s; }
async function* decl_less(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] < 9) s++; } yield s; }
async function* decl_equal(n: number, times: number) { yield 0; const a: number[] = []; for (let k = 0; k < n; k++) a.push((k & 15) + 1); let s = 0; for (let r = 0; r < times; r++) for (let i = 0; i < n; i++) { if (a[i] === 5) s++; } yield s; }
async function time(name: string, make: (n: number, times: number) => AsyncGenerator<number>, n: number) {
  let best = Infinity, sum = 0;
  for (let r = 0; r < 12; r++) { const g = make(n, READS / n); await g.next(); const start = performance.now(); sum = (await g.next()).value; best = Math.min(best, performance.now() - start); }
  if (typeof sum !== 'number') throw new Error(name);
  console.log(name, ((best * 1e6) / READS).toFixed(4));
}
async function main() {
  await time("lit_sum", lit_sum, 16);
  await time("lit_math", lit_math, 16);
  await time("lit_truthy", lit_truthy, 16);
  await time("lit_isundef", lit_isundef, 16);
  await time("lit_arith", lit_arith, 16);
  await time("lit_key", lit_key, 16);
  await time("lit_bits", lit_bits, 16);
  await time("lit_less", lit_less, 16);
  await time("lit_equal", lit_equal, 16);
  await time("decl_sum", decl_sum, 1024);
  await time("decl_math", decl_math, 1024);
  await time("decl_truthy", decl_truthy, 1024);
  await time("decl_isundef", decl_isundef, 1024);
  await time("decl_arith", decl_arith, 1024);
  await time("decl_key", decl_key, 1024);
  await time("decl_bits", decl_bits, 1024);
  await time("decl_less", decl_less, 1024);
  await time("decl_equal", decl_equal, 1024);
}
main();
