// The largest element, with a constant bound, on its own to read its code.
const N = 1000;
const nums: number[] = Array.from({ length: N }, (_, i) => ((i * 7919) % 1009) * 0.5);
function run(a: number[]): number { let m = -Infinity; for (let i = 0; i < N; i++) if (a[i] > m) m = a[i]; return m; }
let sink = 0;
for (let i = 0; i < 500; i++) sink += run(nums);
console.log(sink);
