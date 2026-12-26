interface P { x: number; y: number }
const N = 2000;
const objs: P[] = [];
for (let i = 0; i < N; i++) objs.push({ x: i, y: i + 1 });
let sum = 0;
class Pool { items: P[] = []; round(): number { let t = 0; for (let i = 0; i < N; i++) this.items.push(objs[i]); while (this.items.length) t += this.items.pop()!.x; return t; } }
const pool = new Pool();
function run(): number { return pool.round(); }
for (let r = 0; r < 200; r++) sum += run();
console.log(sum);
