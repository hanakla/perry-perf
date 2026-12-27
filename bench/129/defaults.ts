// <name> <ns per call>
const N = 3_000_000;
let sink: any = 0;
function bench(name: string, f: (n: number) => any) {
  f(N / 10);
  let best = Infinity;
  for (let r = 0; r < 5; r++) { const s = performance.now(); sink = f(N); best = Math.min(best, performance.now() - s); }
  console.log(name, ((best * 1e6) / N).toFixed(3));
}
function numbers(a: number, b: number = 3, c: number = 4): number { return a + b * c; }
bench("number-defaults", (n) => { let s = 0; for (let i = 0; i < n; i++) s += numbers(i); return s; });
function anys(a: any, b: any = 3) { return a + b; }
bench("any-default", (n) => { let s = 0; for (let i = 0; i < n; i++) s += anys(i); return s; });
function earlier(a: any, b: any = a + 1) { return a + b; }
bench("reads-an-earlier-parameter", (n) => { let s = 0; for (let i = 0; i < n; i++) s += earlier(i); return s; });
class P { x: number; y: number; constructor(x: number = 1, y: number = 2) { this.x = x; this.y = y; } add(n: number = 1) { return this.x + this.y + n; } }
bench("constructor-and-method", (n) => { let s = 0; for (let i = 0; i < n; i++) s += new P(i).add(); return s; });
function callbackDefault(v: any, f: any = (x: any) => x + 1) { return f(v); }
bench("closure-default", (n) => { let s = 0; for (let i = 0; i < n; i++) s += callbackDefault(i); return s; });
function readsLater(f: any = () => b, b: any = 3) { return f(); }
bench("closure-reads-a-later-parameter", (n) => { let s = 0; for (let i = 0; i < n; i++) s += readsLater(undefined, i); return s; });
function mayRun(a: any = (() => b)(), b: any = 3) { return a + b; }
bench("dead-zone-default-not-taken", (n) => { let s = 0; for (let i = 0; i < n; i++) s += mayRun(i, 1); return s; });
if (sink === 1) console.log(sink);
