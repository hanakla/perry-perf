// `<name> <ns per call>`: a class in a function that extends a module-level class.
let sink = 0;
function time(name: string, n: number, f: (n: number) => number): void {
  f(1000);
  let best = Infinity;
  for (let r = 0; r < 5; r++) {
    const start = performance.now();
    sink += f(n);
    best = Math.min(best, performance.now() - start);
  }
  console.log(name, ((best * 1e6) / n).toFixed(3));
}
try { sink += reached(1); } catch { sink += 1; }
class Base { x: number; constructor(x: number) { this.x = x; } }
function make(i: number): number { class D extends Base { y = 1; } return new D(i).x; }
function evaluate(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += make(i); return s; }
function reached(n: number): number { let s = 0; for (let i = 0; i < n; i++) { class D extends Base { y = 1; } s += new D(i).x; } return s; }
function construct(n: number): number { class D extends Base { y = 1; } let s = 0; for (let i = 0; i < n; i++) s += new D(i).x; return s; }
time("evaluate-class", 200_000, evaluate);
time("evaluate-class-reached-early", 200_000, reached);
time("new-of-nested-class", 5_000_000, construct);
if (sink === 0.5) console.log("sink", sink);
