interface P { x: number; y: number }
const N = 2000;
const objs: P[] = [];
for (let i = 0; i < N; i++) objs.push({ x: i, y: i + 1 });
let sum = 0;
function make(): () => number { const st: number[] = []; const add = (v: number): void => { st.push(v); }; const take = (): number => st.pop()!; return () => { let t = 0; for (let i = 0; i < N; i++) add(i); for (let i = 0; i < N; i++) t += take(); return t; }; }
const run = make();
for (let r = 0; r < 200; r++) sum += run();
console.log(sum);
