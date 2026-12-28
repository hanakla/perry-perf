let loaded = 0;
const load = async (): Promise<number> => { loaded++; return 1; };
async function expression() { return new C(await load()).v; }
async function declaration() { return new D(await load()).v; }
async function call() { return f(await load()); }
const early: Promise<string>[] = [];
const counts: number[] = [];
for (const run of [expression, declaration, call]) {
  loaded = 0;
  early.push(run().then(String, (error) => (error as Error).name));
  counts.push(loaded);
}
const C = class { v: number; constructor(v: number) { this.v = v; } };
class D { v: number; constructor(v: number) { this.v = v; } }
const f = (x: number) => x;
Promise.all(early).then((results) => console.log(results.map((r, i) => `${r} load=${counts[i]}`).join(", ")));
export {};
