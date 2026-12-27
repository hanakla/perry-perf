const show = (o: any): string => Reflect.ownKeys(o).map((k) => String(k) + "=" + String(o[k])).join();
const out: string[] = [];
for (const [slot, make] of [["cause", () => new Error("e", { cause: 1 })], ["errors", () => new AggregateError([], "e")], ["cause", () => new AggregateError([], "e", { cause: 1 })]] as [string, () => any][]) {
  const stored = make(); stored[slot] = "new"; stored.code = 1;
  const shown = make(); Object.defineProperty(shown, slot, { enumerable: true }); shown.code = 1;
  out.push(slot, show({ ...stored }), show(Object.assign({}, stored)), Object.keys(stored).join(), show({ ...shown }).replace("cause=1", "cause=one"), Object.keys(shown).join());
}
console.log(out.join("|"));
