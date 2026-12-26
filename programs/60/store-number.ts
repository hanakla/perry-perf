// One loop of common.ts on its own, to read the code that it becomes.
const N = 1000;
const nums: number[] = Array.from({ length: N }, (_, i) => i * 0.5);
const parsed = JSON.parse(JSON.stringify({ nums }));
const points: { x: number; y: number }[] = nums.map((n, i) => ({ x: n, y: i }));
const out: number[] = new Array(N).fill(0);
function run(a: number[]): number { for (let i = 0; i < a.length; i++) out[i] = a[i] * 2; return out[N - 1]; }
if (points.length !== N) console.log(points);
const cases: [string, () => any][] = [["store-number", () => run(nums)]];
let sink = 0;
for (const [, f] of cases) for (let i = 0; i < 500; i++) sink += Number(f());
console.log(sink);
