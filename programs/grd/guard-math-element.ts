// delete of a member of math, key: element.
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
const lines: string[] = [];
function show(name: string, run: () => unknown): void { try { lines.push(name + "=" + run()); } catch (error) { lines.push(name + "=" + (error as Error).name); } }
const names: string[] = [""]; store(names, make("hypot"));
show("before", () => [typeof (Math as any)["hyp" + "ot"], Object.getOwnPropertyNames(Math).includes("hypot"), Math.hypot(3, 4)].join());
show("delete", () => delete (Math as any)[names[0]]);
show("after", () => [typeof (Math as any)["hyp" + "ot"], Object.getOwnPropertyNames(Math).includes("hypot"), Math.hypot(3, 4)].join());
show("again", () => delete (Math as any)[names[0]]);
show("after again", () => [typeof (Math as any)["hyp" + "ot"], Object.getOwnPropertyNames(Math).includes("hypot"), Math.hypot(3, 4)].join());
console.log(lines.join("; "));
