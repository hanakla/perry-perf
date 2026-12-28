// delete of a member of namespace-added, key: element.
import path from "node:path";
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
const lines: string[] = [];
function show(name: string, run: () => unknown): void { try { lines.push(name + "=" + run()); } catch (error) { lines.push(name + "=" + (error as Error).name); } }
const names: string[] = [""]; store(names, make("added"));
show("set", () => { (path as any).added = 1; return "ok"; });
show("before", () => [(path as any).added, "added" in path].join());
show("delete", () => delete (path as any)[names[0]]);
show("after", () => [(path as any).added, "added" in path].join());
show("again", () => delete (path as any)[names[0]]);
show("after again", () => [(path as any).added, "added" in path].join());
console.log(lines.join("; "));
