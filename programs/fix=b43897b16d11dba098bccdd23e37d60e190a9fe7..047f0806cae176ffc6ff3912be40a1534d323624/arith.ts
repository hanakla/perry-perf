async function* add(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] + 1; }
async function* subtract(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] - 1; }
async function* multiply(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] * 2; }
async function* divide(i: number) { yield 0; const a = [10, 20, 30]; yield a[i] / 2; }
function plain(a: number[], i: number) { return [a[i] + 1, a[i] - 1, a[i] * 2, a[i] / 2, Math.abs(a[i]), a[i] === undefined]; }
function own(i: number) { const a = [10, 20, 30]; return [a[i] + 1, a[i] - 1, a[i] * 2, a[i] / 2, Math.abs(a[i]), a[i] === undefined]; }
async function second(g: AsyncGenerator<number>) { await g.next(); return (await g.next()).value; }
async function main() { for (const i of [1, 5]) console.log(await second(add(i)), await second(subtract(i)), await second(multiply(i)), await second(divide(i)), String(plain([1, 2], i)), String(own(i))); }
main();
