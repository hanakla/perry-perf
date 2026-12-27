// The key is an element of a `string[]` that holds an object (typed, param).
let item: any;
const table: any = { o: "to", 7: "t7" };
const list: string[] = ["a"];
class Holder { names: string[] = ["a"]; }
const holder = new Holder();
function wide(names: (string | object)[]): void { names[0] = item; }
function run(names: string[]): string {
  let r: any;
  
  const a: number[] = [1, 2]; r = a[names[0] as any];
  return String(r);
}
for (const v of [{ valueOf: () => 7, toString: () => "o" }, { [Symbol.toPrimitive]: () => "7" }, 7, undefined]) {
  item = v;
  wide(list); wide(holder.names);
  console.log(run(list));
}
