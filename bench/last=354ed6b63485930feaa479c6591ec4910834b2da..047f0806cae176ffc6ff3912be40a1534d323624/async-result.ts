// Nanoseconds for one call of an async function that settles with a number after an await.
async function local(i: number) { await null; const a = [10.5, 20.5, 30.5, 40.5]; return a[i & 3]; }
async function bytes(i: number) { await null; const a = new Uint8Array(4); return a[i & 3]; }
async function param(a: number[], i: number): Promise<number> { await null; return a[i & 3]; }
async function arithmetic(a: number[], i: number): Promise<number> { await null; return a[i & 3] * 2 + 1; }
async function operand(i: number) { const a = [10.5, 20.5, 30.5, 40.5]; const v = await a[i & 3]; return v + 1; }
async function kept(i: number) { let n = i + 0.5; await null; return n; }
class Order { total: number; constructor(total: number) { this.total = total; } async load() { await null; return this.total; } }
const prices = [10.5, 20.5, 30.5, 40.5];
const order = new Order(12.5);

async function time(name: string, run: (n: number) => Promise<number>): Promise<void> {
  await run(20000);
  let best = Infinity;
  for (let r = 0; r < 5; r++) {
    const start = performance.now();
    await run(100000);
    best = Math.min(best, performance.now() - start);
  }
  console.log(name, ((best * 1e6) / 100000).toFixed(3));
}

async function main(): Promise<void> {
  let sink = 0;
  await time("local-array", async (n) => { for (let i = 0; i < n; i++) sink += await local(i); return sink; });
  await time("typed-array", async (n) => { for (let i = 0; i < n; i++) sink += await bytes(i); return sink; });
  await time("parameter", async (n) => { for (let i = 0; i < n; i++) sink += await param(prices, i); return sink; });
  await time("arithmetic", async (n) => { for (let i = 0; i < n; i++) sink += await arithmetic(prices, i); return sink; });
  await time("await-operand", async (n) => { for (let i = 0; i < n; i++) sink += await operand(i); return sink; });
  await time("variable", async (n) => { for (let i = 0; i < n; i++) sink += await kept(i); return sink; });
  await time("field", async (n) => { for (let i = 0; i < n; i++) sink += await order.load(); return sink; });
  if (Number.isNaN(sink)) console.log("broken 0");
}
main();
