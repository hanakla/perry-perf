// The first statement calls the functions, so each read of an array keeps its check.
function name(run: () => unknown) { try { run(); return "no error"; } catch (e) { return (e as Error).name; } }
console.log("sink early", [sumWeights, sumTable, sumGrown, sumOf, () => pick(0)].map(name).join());
const weights = [3, 1, 4, 1, 5, 9, 2, 6];
const table = [2, 7, 1, 8, 2, 8, 1, 8, 2, 8, 4, 5, 9, 0, 4, 5];
const grown: number[] = [];
for (let i = 0; i < 64; i++) grown.push(i * 0.5);
function sumWeights() { let t = 0; for (let i = 0; i < weights.length; i++) t += weights[i]; return t; }
function sumTable() { let t = 0; for (let i = 0; i < table.length; i++) t += table[i]; return t; }
function sumGrown() { let t = 0; for (let i = 0; i < grown.length; i++) t += grown[i]; return t; }
function sumOf() { let t = 0; for (const w of table) t += w; return t; }
function pick(i: number) { return weights[i & 7]; }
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
form("literal of 8, for", 100000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sumWeights(); return t; });
form("literal of 16, for", 50000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sumTable(); return t; });
form("pushed 64, for", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sumGrown(); return t; });
form("literal of 16, for-of", 50000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sumOf(); return t; });
form("literal of 8, index", 1000000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += pick(i); return t; });
report();
