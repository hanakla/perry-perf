// p[at].name holds an object where a string is declared (class-element).
const item: any = { valueOf: () => "v", toString: () => "text" };
class Point { name: string = "p"; size: number = 1; }
function run(at: number): void {
  const p: Point[] = [new Point(), new Point()]; (p as any[])[at] = { name: item, size: item };
  console.log("[" + p[at].name + "]", typeof p[at].name);
  const map = new Map<string, number>([["text", 0]]); const seen = new Set<string>(["text"]);
  map.set(p[at].name, 1); seen.add(p[at].name);
  console.log(map.size, seen.size, map.get(p[at].name), seen.has(p[at].name), "a text".indexOf(p[at].name));
}
run(1);
console.log(new Point().size);
