// A getter that calls JSON.stringify itself while the outer call runs: the key that toJSON gets, and the cycle check.
const kinds: [string, () => any][] = [["object", () => ({ size: 1 })], ["class", () => new (class { size = 1; })()], ["array", () => [1]], ["Error", () => new Error("e")], ["Map", () => new Map()], ["Set", () => new Set()], ["Promise", () => Promise.resolve(1)], ["proxy", () => new Proxy({ size: 1 } as any, {})]];
const modes: [string, (v: any) => string][] = [["compact", (v) => JSON.stringify(v)], ["indent", (v) => JSON.stringify(v, null, 1)], ["function", (v) => JSON.stringify(v, (_k, x) => x)], ["list", (v) => JSON.stringify(v, ["a", "b", "g", "later", "size", "0", "toJSON"])]];
const attempt = (f: () => any): string => { try { return String(f()).replaceAll("\n", "~"); } catch (e) { return "throws " + (e as Error).name; } };
for (const [kind, make] of kinds) for (const [mode, run] of modes) {
  const keyed = (): any => { const o = make(); Object.defineProperty(o, "toJSON", { configurable: true, get() { JSON.stringify({ inner: { x: 1, toJSON() { return 1; } } }); return (k: string) => "key " + k; } }); return o; };
  console.log(kind, mode, "key |", attempt(() => run({ a: keyed() })), attempt(() => run([keyed()])), attempt(() => run(keyed())), attempt(() => run([{ a: keyed() }, { a: keyed() }])));
  const again = (inner: (v: any) => string): any => { const o = make(); Object.defineProperty(o, "g", { enumerable: true, configurable: true, get() { Object.defineProperty(o, "g", { value: 0, enumerable: true, configurable: true }); return inner(o); } }); o.later = 2; return o; };
  console.log(kind, mode, "again |", attempt(() => run(again((v) => JSON.stringify(v)))), attempt(() => run({ a: again((v) => JSON.stringify(v, null, 1)) })), attempt(() => run([again((v) => JSON.stringify([v]))])));
  const member = (): any => { const o = make(); o.a = { toJSON() { delete o.a; return JSON.stringify(o); } }; o.later = 2; return o; };
  console.log(kind, mode, "member |", attempt(() => run(member())));
  const cycle = (): any => { const o = make(); o.g = { o }; return o; };
  console.log(kind, mode, "cycle |", attempt(() => run(cycle())));
}
