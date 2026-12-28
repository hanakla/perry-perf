// delete of a member of array-prototype, key: element.
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
const lines: string[] = [];
function show(name: string, run: () => unknown): void { try { lines.push(name + "=" + run()); } catch (error) { lines.push(name + "=" + (error as Error).name); } }
const names: string[] = [""]; store(names, make("includes"));
show("before", () => [typeof ([] as any)["incl" + "udes"], Object.getOwnPropertyNames(Array.prototype).includes("includes"), [1, 2].includes(2)].join());
show("delete", () => delete (Array.prototype as any)[names[0]]);
show("after", () => [typeof ([] as any)["incl" + "udes"], Object.getOwnPropertyNames(Array.prototype).includes("includes"), [1, 2].includes(2)].join());
show("again", () => delete (Array.prototype as any)[names[0]]);
show("after again", () => [typeof ([] as any)["incl" + "udes"], Object.getOwnPropertyNames(Array.prototype).includes("includes"), [1, 2].includes(2)].join());
console.log(lines.join("; "));
