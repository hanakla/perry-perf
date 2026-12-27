// CreateDataPropertyOrThrow replaces an accessor that the literal defined before the spread; no setter runs.
const s = Symbol("s");
let ran = 0;
const describe = (label: string, o: any, k: any): void => {
  const d: any = Object.getOwnPropertyDescriptor(o, k);
  console.log(label, "value" in d ? "value " + String(d.value) : "accessor", "setter ran " + ran);
  ran = 0;
};
const array: any = new Float64Array([1.5]);
const bytes: any = new Uint8Array([1]);
const plain: any = { k: "new" };
for (const source of [array, bytes, plain]) { source[s] = "new"; source.k = "new"; }
for (const [name, source] of [["Float64Array", array], ["Uint8Array", bytes], ["object", plain]] as [string, any][]) {
  describe(name + " string", { get k() { return "old"; }, set k(_v: any) { ran++; }, ...source }, "k");
  describe(name + " symbol", { get [s]() { return "old"; }, set [s](_v: any) { ran++; }, ...source }, s);
}
Object.defineProperty(Object.prototype, s, { configurable: true, set() { ran++; } });
for (const [name, source] of [["Float64Array", array], ["Uint8Array", bytes], ["object", plain]] as [string, any][])
  describe(name + " inherited symbol setter", { ...source }, s);
delete (Object.prototype as any)[s];
