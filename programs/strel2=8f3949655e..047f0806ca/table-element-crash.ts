// An element of a `string[]` that holds an object, used as a computed key.
const table: any = { o: "to", 7: "t7" };
const list_string: string[] = ["a" as any];
const later = (): string => "L";
function read(n: string): any { return table[list_string[0]] + later(); }
const values: any[] = [
  { valueOf: () => 7, toString: () => "o" },
  { [Symbol.toPrimitive]: () => "7" },
];
for (const v of values) { list_string[0] = v; console.log(read(v)); }
// Node: toL, t7L
