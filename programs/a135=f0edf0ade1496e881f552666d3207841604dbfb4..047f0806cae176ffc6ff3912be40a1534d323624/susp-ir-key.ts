function* g(op: number, target: any): Generator<unknown> {
  switch (op) {
    case 0: const KEY = "k"; yield 0; target[KEY] = op; yield target.k; break;
    default: yield 0; target[KEY] = op; yield target.k;
  }
}
let out = "";
try { out = [...g(0, {})].join(" "); } catch (e) { out = (e as Error).message; }
console.log(out);
export {};
