interface P { x: number; y: number }
const N = 2000;
const objs: P[] = [];
for (let i = 0; i < N; i++) objs.push({ x: i, y: i + 1 });
let sum = 0;
class Pool { items: P[] = []; }
const pool = new Pool();
function run(): number { let t = 0; for (let i = 0; i < N; i++) pool.items.push(objs[i]); while (pool.items.length) t += pool.items.pop()!.x; return t; }
for (let r = 0; r < 200; r++) sum += run();
console.log(sum);
