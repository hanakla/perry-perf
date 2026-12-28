let sink = 0;
const N = 1000;
const REPS = 3;
class Registry<K, V> {
  private keys: K[] = [];
  private values: V[] = [];
  get(key: K): V | null {
    for (let i = 0; i < this.keys.length; i++) {
      if (this.keys[i] === key) return this.values[i];
    }
    return null;
  }
  set(key: K, value: V): void {
    for (let i = 0; i < this.keys.length; i++) {
      if (this.keys[i] === key) {
        this.values[i] = value;
        return;
      }
    }
    this.keys.push(key);
    this.values.push(value);
  }
}
const registry = new Registry<string, number>();
for (let i = 0; i < N; i++) registry.set("k" + i, i);
const lastKey = "k" + (N - 1);
class Rec { v: number; constructor(v: number) { this.v = v; } }
function text(a: any[]): number { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] instanceof Rec ? a[i].v : typeof a[i] === "number" ? 1 : 2; return s; }
const mixed: any[] = [];
for (let i = 0; i < N; i++) mixed.push(i % 3 === 0 ? new Rec(i) : i % 3 === 1 ? i : "s" + i);

const big: any[] = [];
for (let i = 0; i < N; i++) big[big.length] = { v: i, s: "v" + i };
const edge = new Array(N);
edge[N - 1] = 42;

for (let rep = 0; rep < REPS; rep++) {
  let sum = 0; for (let i = 0; i < big.length; i++) sum += big[i].v + big[i].s.length;
  sink += sum;
}
console.log("top level read any[] of objects", sink);

for (let rep = 0; rep < REPS; rep++) {
  let edgeDefined = 0;
  for (let i = 0; i < edge.length; i++) if (edge[i] !== undefined) edgeDefined++;
  sink += edgeDefined;
}
console.log("top level read new Array(n)", sink);

for (let rep = 0; rep < REPS; rep++) {
  sink += registry.get(lastKey) as number;
}
console.log("generic field read, keys[i] === key", sink);

for (let rep = 0; rep < REPS; rep++) {
  registry.set(lastKey, rep);
}
console.log("generic field read then store", sink);

for (let rep = 0; rep < REPS; rep++) {
  sink += text(mixed);
}
console.log("any[] parameter, instanceof", sink);
if (sink === 0.5) console.log(sink);
export {};
