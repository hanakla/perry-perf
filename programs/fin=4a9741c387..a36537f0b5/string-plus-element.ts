// `"x" + names[i]` and `"x" + sizes[i]` where another function stored an object, and past the end.
const item: any = { valueOf: () => "v", toString: () => "text" };
function store(list: (string | number | object)[], at: number, value: any): void { list[at] = value; }
function run(value: any, i: number): string {
  const names: string[] = ["a", "b"]; const sizes: number[] = [1, 2];
  store(names, 1, value); store(sizes, 1, value);
  const name = names[i]; const size: number = sizes[i];
  return ["x" + names[i], names[i] + "x", "x" + sizes[i], sizes[i] + "x", "x" + name, "x" + size, size + "x", "[" + names[i] + "]" + sizes[i], "x".concat(names[i])].join("|");
}
for (const [value, i] of [[item, 1], [item, 7], ["b", 1], [5, 1], [undefined, 1], [null, 1], [true, 1], [7n, 1], [Symbol("s"), 1]] as [any, number][]) {
  try { console.log(run(value, i)); } catch (error) { console.log((error as Error).name); }
}
