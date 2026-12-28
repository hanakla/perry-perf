function store(list: (string | object)[]): void {
  list[0] = { toString: () => "o" };
}
const names: string[] = ["a"];
const table: Record<string, string> = { o: "found", a: "wrong" };
store(names);
console.log(table[names[0]]);
console.log(delete table[names[0]], Object.keys(table));
