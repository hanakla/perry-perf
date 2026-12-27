// `<name> <ns per call>`: `new` of a declared class, a class expression, and a class
// expression that a function can name too early.
let sink = 0;
function time(name: string, f: (n: number) => number): void {
  const n = 5_000_000;
  f(100_000);
  let best = Infinity;
  for (let r = 0; r < 5; r++) {
    const start = performance.now();
    sink += f(n);
    best = Math.min(best, performance.now() - start);
  }
  console.log(name, ((best * 1e6) / n).toFixed(3));
}
try { sink += makeReached(1); } catch { sink += 1; }
class Declared { x: number; constructor(x: number) { this.x = x; } }
const Box = class { x: number; constructor(x: number) { this.x = x; } };
const Reached = class { static step = 1; x: number; constructor(x: number) { this.x = x; } };
function makeDeclared(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Declared(i).x; return s; }
function makeBox(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Box(i).x; return s; }
function makeReached(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += new Reached(i).x; return s; }
function readStatic(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += Reached.step; return s; }
time("new-declared", makeDeclared);
time("new-expression", makeBox);
time("new-expression-reached-early", makeReached);
time("static-field", readStatic);
if (sink === 0.5) console.log("sink", sink);
