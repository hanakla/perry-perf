// Keys that the runtime names too, read and written through values of unknown type.
const read = (o: any): string => [o.name, o.type, o.closed, o.table, o.label].map(String).join(" ");
const pick = (o: any): string => { const { name, type, closed = "default", ...rest } = o; return [name, type, closed, JSON.stringify(rest)].map(String).join(" "); };
class Named { name = "field"; type = 1; get closed(): string { return "getter " + this.name; } }
class Sub extends Named { label = "sub"; }
const deleted: any = { name: "a", type: "b", closed: "c" };
delete deleted.type;
const accessor: any = Object.defineProperty({ type: 2 }, "name", { get() { return "got " + this.type; }, enumerable: true });
const inherited: any = Object.create({ name: "proto", type: "proto type" });
const frozen: any = Object.freeze({ name: "frozen", type: "t" });
const values: [string, any][] = [
  ["literal", { name: "n", type: "t", closed: false, table: 1, label: "l" }],
  ["other order", { label: 1, table: 2, closed: 3, type: 4, name: 5 }],
  ["late", { a: 1, b: 2, c: 3, name: "late" }],
  ["parsed", JSON.parse('{"x":1,"name":"parsed","type":null}')],
  ["class", new Named()], ["subclass", new Sub()], ["deleted", deleted], ["accessor", accessor],
  ["inherited", inherited], ["frozen", frozen], ["function", function named() {}], ["arrow", (() => () => 1)()],
  ["error", new TypeError("m")], ["array", Object.assign([1], { type: "arr" })], ["string", "text"], ["number", 5],
  ["proxy", new Proxy({ name: "target" }, { get: (_t, k) => "trap " + String(k) })],
];
for (const [what, value] of values) {
  console.log(what, "|", read(value), "|", pick(value));
  try {
    value.name = "stored";
    console.log(what, "after a store |", read(value), "|", Object.keys(value).join());
  } catch (e) {
    console.log(what, "store threw", e instanceof TypeError);
  }
}
let total = 0;
const rows: any[] = JSON.parse(JSON.stringify(Array.from({ length: 200 }, (_, i) => ({ type: "t" + (i % 3), name: "n" + i, id: i }))));
for (let k = 0; k < 50; k++) for (const r of rows) { const { type, name, id } = r; if (type === "t1" && name.length > 2) total += id; }
console.log(total);
