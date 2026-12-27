const lines: string[] = [];
const print = (text: string): void => { console.log(text); lines.push(text); };
// CreateDataPropertyOrThrow replaces an accessor that the literal defined before the spread; no setter runs.
const s = Symbol("s");
let ran = 0;
const describe = (label: string, make: () => any, k: any): void => {
  ran = 0;
  const d: any = Object.getOwnPropertyDescriptor(make(), k);
  print(label + " | " + ("value" in d ? "value " + String(d.value) : "accessor") + " setter ran " + ran);
};
const array: any = new Float64Array([1.5]);
const bytes: any = new Uint8Array([1]);
const plain: any = { k: "new" };
for (const source of [array, bytes, plain]) { source[s] = "new"; source.k = "new"; }
for (const [name, source] of [["f64", array], ["u8", bytes], ["object", plain]] as [string, any][]) {
  describe(name + " string", () => ({ get k() { return "old"; }, set k(_v: any) { ran++; }, ...source }), "k");
  describe(name + " symbol", () => ({ get [s]() { return "old"; }, set [s](_v: any) { ran++; }, ...source }), s);
  describe(name + " symbol, assign", () => Object.assign({ get [s]() { return "old"; }, set [s](_v: any) { ran++; } }, source), s);
}
for (let i = 0, n = 0; i < 300; i++) { const c: any = { a: "x" + i, ...array }; n += c[0]; if (i === 299) print("sum | " + n); }
const expected: string[] = [
 "f64 string | value new setter ran 0",
 "f64 symbol | value new setter ran 0",
 "f64 symbol, assign | accessor setter ran 1",
 "u8 string | value new setter ran 0",
 "u8 symbol | value new setter ran 0",
 "u8 symbol, assign | accessor setter ran 1",
 "object string | value new setter ran 0",
 "object symbol | value new setter ran 0",
 "object symbol, assign | accessor setter ran 1",
 "sum | 450"
];
console.log("differs: " + expected.map((e, i) => (e === lines[i] ? "" : e.split(" |")[0])).filter((l) => l !== "").join("; "));
if (lines.length !== expected.length) console.log("lines", lines.length);
