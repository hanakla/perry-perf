function add(a: number, b: number): number { return a + b; }
function* g(op: number): Generator<unknown> {
  switch (op) {
    case 0: const f = add; yield 0; yield f(op, 2); break;
    default: yield 0; yield f(op, 2);
  }
}
let out = "";
try { out = [...g(0)].join(" "); } catch (e) { out = (e as Error).message; }
console.log(out);
export {};
