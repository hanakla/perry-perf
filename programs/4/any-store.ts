interface P { x: number; y: number }
const N = 2000;
const objs: P[] = [];
for (let i = 0; i < N; i++) objs.push({ x: i, y: i + 1 });
let sum = 0;
const a: any = new Array(N).fill(0);
function run(): number { for (let i = 0; i < N; i++) a[i] = i; return a[7]; }
for (let r = 0; r < 200; r++) sum += run();
console.log(sum);
