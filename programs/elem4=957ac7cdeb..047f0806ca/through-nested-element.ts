// p[at][0] holds an object where a string is declared (nested-element).
const item: any = { valueOf: () => "v", toString: () => "text" };
class Point { name: string = "p"; size: number = 1; }
function run(at: number): void {
  const p: string[][] = [["a"], ["b"]]; (p as any[])[at][0] = item;
  console.log("[" + p[at][0] + "]", typeof p[at][0]);
  const map = new Map<string, number>([["text", 0]]); const seen = new Set<string>(["text"]);
  map.set(p[at][0], 1); seen.add(p[at][0]);
  console.log(map.size, seen.size, map.get(p[at][0]), seen.has(p[at][0]), "a text".indexOf(p[at][0]));
}
run(1);
console.log(new Point().size);
