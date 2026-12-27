// p[0] holds an object where a string is declared (tuple).
const item: any = { valueOf: () => "v", toString: () => "text" };
class Point { name: string = "p"; size: number = 1; }
function run(at: number): void {
  const p: [string, number] = ["a", 1]; (p as any[])[0] = item;
  console.log("[" + p[0] + "]", typeof p[0]);
  const map = new Map<string, number>([["text", 0]]); const seen = new Set<string>(["text"]);
  map.set(p[0], 1); seen.add(p[0]);
  console.log(map.size, seen.size, map.get(p[0]), seen.has(p[0]), "a text".indexOf(p[0]));
}
run(1);
console.log(new Point().size);
