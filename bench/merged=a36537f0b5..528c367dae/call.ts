// Calls the exported functions of a library that holds builtin functions in top-level consts.
import { isList, countKeys, joinKeys, mapKeys, has, depth, countLists, onlyLists, isListArrow, Counter, text } from "./call_lib.ts";
const row = { a: 1, b: 2, c: 3 };
const list = [1, 2, 3];
const nested = [[[[1]]]];
const mixed: unknown[] = [];
for (let i = 0; i < 64; i++) mixed.push(i % 3 === 0 ? [i] : i % 3 === 1 ? i : "s" + i);
// Prints the time of one call of each form: the best of several short batches.
const forms: [string, number, (n: number) => number][] = [];
function form(name: string, n: number, run: (n: number) => number) { forms.push([name, n, run]); }
function report() {
  for (const [name, n, run] of forms) {
    let best = Infinity;
    for (let r = 0; r < 12; r++) {
      const start = performance.now();
      const got = run(n);
      best = Math.min(best, performance.now() - start);
      if (r === 0) console.log("sink", name, got);
    }
    console.log(`${name} ${((best * 1e6) / n).toFixed(3)} ns`);
  }
}
form("isArray(v), exported function", 1000000, (n) => { let t = 0; for (let i = 0; i < n; i++) if (isList((i & 1) === 0 ? list : row)) t++; return t; });
form("isArray(v), exported arrow", 1000000, (n) => { let t = 0; for (let i = 0; i < n; i++) if (isListArrow((i & 1) === 0 ? list : row)) t++; return t; });
form("isArray(v), method of a class", 1000000, (n) => { const c = new Counter(); for (let i = 0; i < n; i++) c.add((i & 1) === 0 ? list : row); return c.n; });
form("isArray(v), recursion", 200000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += depth(nested); return t; });
form("isArray(v), loop over 64", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += countLists(mixed); return t; });
form("isArray(v), filter of 64", 5000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += onlyLists(mixed); return t; });
form("keys(o).length", 50000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += countKeys(row); return t; });
form("keys(o).join", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += joinKeys(row).length; return t; });
form("keys(o).map", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += mapKeys(row).length; return t; });
form("hasOwn(o, k)", 100000, (n) => { let t = 0; for (let i = 0; i < n; i++) if (has(row, "b")) t++; return t; });
form("stringify(o)", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += text(row).length; return t; });
report();
