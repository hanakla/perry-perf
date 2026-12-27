// The key is an element of a `string[]` that holds an object (typed, local).
let item: any;
const table: any = { o: "to", 7: "t7" };
const list: string[] = ["a"];
class Holder { names: string[] = ["a"]; }
const holder = new Holder();
function wide(names: (string | object)[]): void { names[0] = item; }
function run(): string {
  let r: any;
  const names: string[] = ["a", "b"]; wide(names);
  const a: number[] = [1, 2]; r = a[names[0] as any];
  return String(r);
}
for (const v of [{ valueOf: () => 7, toString: () => "o" }, { [Symbol.toPrimitive]: () => "7" }, 7, undefined]) {
  item = v;
  wide(list); wide(holder.names);
  console.log(run());
}
