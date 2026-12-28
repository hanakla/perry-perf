// The first statement calls the functions, so each call through an alias keeps its check.
function name(run: () => unknown) { try { run(); return "no error"; } catch (e) { return (e as Error).name; } }
console.log("sink early", [() => countKeys({}), () => joinKeys({}), () => sliceKeys({}), () => findKey({}, "a"), () => lastKeys({}), () => isList(1), () => isOwn({}, "a")].map(name).join());
const keys = Object.keys;
const isArray = Array.isArray;
const hasOwn = Object.hasOwn;
const row = { a: 1, b: 2, c: 3 };
const list = [1, 2, 3];
function countKeys(o: object) { return keys(o).length; }
function joinKeys(o: object) { return keys(o).join("").length; }
function sliceKeys(o: object) { return keys(o).slice(0, 2).length; }
function findKey(o: object, k: string) { return keys(o).indexOf(k); }
function isList(v: unknown) { return isArray(v) ? 1 : 0; }
function isOwn(o: object, k: string) { return hasOwn(o, k) ? 1 : 0; }
function lastKeys(o: object) { let v: string[] | null = null; v = v ?? keys(o); return v.length; }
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
form("keys(o).length", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += countKeys(row); return t; });
form("keys(o).join", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += joinKeys(row); return t; });
form("keys(o).slice", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sliceKeys(row); return t; });
form("keys(o).indexOf", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += findKey(row, "c"); return t; });
form("v ?? keys(o)", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += lastKeys(row); return t; });
form("isArray(v)", 1000000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += isList((i & 1) === 0 ? list : row); return t; });
form("hasOwn(o, k)", 50000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += isOwn(row, "b"); return t; });
report();
