const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return "vv"; }, toString() { log.push("s"); return "ss"; } };
const out: string[] = [];
const note = (name: string, r: unknown): void => { out.push(name + String(r) + log.splice(0).join("")); };
function put(target: (string | object)[]): void { target[1] = obj; }
function run(): void {
  const names: string[] = ["a", "b"];
  const map = new Map<string, number>(); const set = new Set<string>();
  put(names);
  map.set(names[0], 1); map.set(names[1], 2); set.add(names[1]); set.add(names[0]);
  note("size ", map.size + " " + set.size); note("get ", map.get(names[1])); note("has ", map.has(names[1]) + " " + set.has(names[1]) + " " + map.has("ss") + " " + set.has("ss"));
  note("keys ", [...map.keys()].map((k) => typeof k).join()); note("del ", map.delete(names[1]) + " " + set.delete(names[1]));
}
run();
console.log(out.join(","));
