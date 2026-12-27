function* g(op: number): Generator<unknown> {
  const target: any = {};
  switch (op) {
    case 0:
      const KEY = "name";
      yield "wait";
      target[KEY] = op;
      break;
    default:
      yield "wait";
      target[KEY] = op;
  }
  yield JSON.stringify(target);
}
let out = "";
try { out = [...g(0)].join(" "); } catch (e) { out = (e as Error).message; }
console.log(out);
export {};
