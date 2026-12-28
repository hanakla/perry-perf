// delete of a member of namespace-replaced, key: element.
import path from "node:path";
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
const lines: string[] = [];
function show(name: string, run: () => unknown): void { try { lines.push(name + "=" + run()); } catch (error) { lines.push(name + "=" + (error as Error).name); } }
const names: string[] = [""]; store(names, make("basename"));
show("set", () => { (path as any).basename = () => "own"; return "ok"; });
show("before", () => [typeof (path as any).basename, "basename" in path].join());
show("delete", () => delete (path as any)[names[0]]);
show("after", () => [typeof (path as any).basename, "basename" in path].join());
show("again", () => delete (path as any)[names[0]]);
show("after again", () => [typeof (path as any).basename, "basename" in path].join());
console.log(lines.join("; "));
