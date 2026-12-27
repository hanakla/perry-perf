function add(a: number, b: number): number { return a + b; }
function* g(op: number): Generator<unknown> {
  let result = 0;
  switch (op) {
    case 0:
      const f = add;
      yield "wait";
      result = f(op, 2);
      break;
    default:
      yield "wait";
      result = f(op, 2);
  }
  yield result;
}
let out = "";
try { out = [...g(0)].join(" "); } catch (e) { out = (e as Error).message; }
console.log(out);
export {};
