// delete of a member of object, key: element.
const table: any = { member: 1, other: 2 };
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
const lines: string[] = [];
function show(name: string, run: () => unknown): void { try { lines.push(name + "=" + run()); } catch (error) { lines.push(name + "=" + (error as Error).name); } }
const names: string[] = [""]; store(names, make("member"));
show("before", () => [Object.keys(table).join()].join());
show("delete", () => delete table[names[0]]);
show("after", () => [Object.keys(table).join()].join());
show("again", () => delete table[names[0]]);
show("after again", () => [Object.keys(table).join()].join());
console.log(lines.join("; "));
