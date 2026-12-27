// p.name holds an object where a string is declared (class-field).
const item: any = { valueOf: () => "v", toString: () => "text" };
class Point { name: string = "p"; size: number = 1; }
function run(at: number): void {
  const p = new Point(); (p as any).name = item;
  console.log("[" + p.name + "]", typeof p.name);
  const map = new Map<string, number>([["text", 0]]); const seen = new Set<string>(["text"]);
  map.set(p.name, 1); seen.add(p.name);
  console.log(map.size, seen.size, map.get(p.name), seen.has(p.name), "a text".indexOf(p.name));
}
run(1);
console.log(new Point().size);
