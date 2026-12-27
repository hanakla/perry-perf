// The order in which Object.assign calls the getters b, 5, 1 and a symbol, for an empty literal, a target with a key and a second source.
const s = Symbol("s");
const run = (copy: (o: any) => any) => {
  const log: string[] = [];
  const o: any = {};
  for (const k of ["b", s, "5", "1"] as any[]) Object.defineProperty(o, k, { enumerable: true, get() { log.push(k === s ? "s" : k); return 0; } });
  copy(o);
  return log.join("");
};
console.log(run((o) => Object.assign({}, o)), run((o) => Object.assign({ head: 1 }, o)), run((o) => Object.assign({}, { x: 1 }, o)));
