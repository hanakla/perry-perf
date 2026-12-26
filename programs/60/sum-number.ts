// One loop of common.ts on its own, to read the code that it becomes.
const N = 1000;
const nums: number[] = Array.from({ length: N }, (_, i) => i * 0.5);
const parsed = JSON.parse(JSON.stringify({ nums }));
const points: { x: number; y: number }[] = nums.map((n, i) => ({ x: n, y: i }));
function run(a: number[]): number { let t = 0; for (let i = 0; i < a.length; i++) t += a[i]; return t; }
if (points.length !== N) console.log(points);
const cases: [string, () => any][] = [["sum-number", () => run(nums)]];
let sink = 0;
for (const [, f] of cases) for (let i = 0; i < 500; i++) sink += Number(f());
console.log(sink);
