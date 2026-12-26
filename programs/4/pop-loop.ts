interface P { x: number; y: number }
const N = 2000;
const objs: P[] = [];
for (let i = 0; i < N; i++) objs.push({ x: i, y: i + 1 });
let sum = 0;
const kept: number[] = [];
function run(): number { for (let i = 0; i < N; i++) kept.push(i); let t = 0; while (kept.length) t += kept.pop()!; return t; }
for (let r = 0; r < 200; r++) sum += run();
console.log(sum);
