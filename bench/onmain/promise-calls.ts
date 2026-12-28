// ns for one method call on a promise whose type the compiler does not know. No row names Promise.prototype.
const N = 50000;
const pick = (x: any): any => x;
const id = (x: any): any => x;
const zero = () => 0;
function loop_only(): any { let t: any = 0; for (let i = 0; i < N; i++) { t = i; } return t; }
function then_1(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(zero); } return t; }
function then_2(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(zero, zero); } return t; }
function then_call_argument(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(id(zero)); } return t; }
function then_spread(): any { const p = pick(Promise.resolve(1)), a = [zero]; let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(...a); } return t; }
function then_computed(): any { const p = pick(Promise.resolve(1)), k = pick("then"); let t: any = 0; for (let i = 0; i < N; i++) { t = p[k](zero); } return t; }
function catch_1(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.catch(zero); } return t; }
function finally_1(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.finally(zero); } return t; }
function own_function(): any { const p = pick(Promise.resolve(1)); p.done = zero; let t: any = 0; for (let i = 0; i < N; i++) { t = p.done(); } return t; }
class Sub extends Promise<any> { mine() { return 1; } }
function subclass_method(): any { const p = pick(Sub.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.mine(); } return t; }
function subclass_then(): any { const p = pick(Sub.resolve(1)); let t: any = 0; for (let i = 0; i < N / 10; i++) { t = p.then(zero); } return t; }
function first_100(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < 100; i++) { t = p.then(zero); } return t; }
const rows: [string, () => any, number][] = [["first_100_then", first_100, 100], ["loop_only", loop_only, N], ["then_1", then_1, N], ["then_2", then_2, N], ["then_call_argument", then_call_argument, N], ["then_spread", then_spread, N], ["then_computed", then_computed, N], ["catch_1", catch_1, N], ["finally_1", finally_1, N], ["own_function", own_function, N], ["subclass_method", subclass_method, N], ["subclass_then", subclass_then, N / 10]];
const best: Record<string, number> = {};
let sink: any = 0;
for (let r = 0; r < 7; r++) for (const [name, run, count] of rows) {
  if (name === "first_100_then" && r > 0) continue;
  const t = performance.now();
  sink = run();
  const d = (performance.now() - t) * 1e6 / count;
  if (!(best[name] <= d)) best[name] = d;
  await new Promise((done) => setTimeout(done, 0));
}
for (const name in best) console.log(name, best[name].toFixed(2));
if (sink === "x") console.log("sink", 0);
