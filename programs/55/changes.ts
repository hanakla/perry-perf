// A source that changes while an iterator reads it.
const lines: string[] = [];
const show = (label: string, ...values: unknown[]): void => { lines.push([label, ...values].map(String).join(" ")); };
const heap = (s: string): string => s.split("").join("");

// The iterator of a string reads the string it was made from.
function grow(start: string): string {
  let s: any = start;
  let seen = "";
  for (const c of s) { s += c; seen += c; if (seen.length > 200) return "endless"; }
  return `${seen.length} ${s.length}`;
}
show("string grows in a loop", grow("abc"), grow(heap("abcdefghijklmnop")), grow("é😀"), grow(""));
function growInPattern(start: string): string {
  let s: any = start;
  const [a = "none", b = (s += "!", "default"), c = "none", d = (s += "?", s)] = s;
  return [a, b, c, d, s].join(" ");
}
show("string grows in a pattern", growInPattern("a"), growInPattern("abc"), growInPattern(heap("a long enough string")));
function growByIterator(start: string): string {
  let s = start;
  const it = s[Symbol.iterator]();
  const out = [it.next().value];
  s += "tail";
  for (const c of it) { out.push(c); s += c; }
  return `${out.join("")} ${s}`;
}
show("string iterator", growByIterator("xy"), growByIterator(heap("0123456789abcdef")));

const set = new Set<any>([1, 2]);
const seen: any[] = [];
for (const x of set) { seen.push(x); if (x < 6) set.add(x + 2); if (x === 3) set.delete(4); }
show("set in a loop", ...seen);
show("mapped set", Array.from(set, (x: any) => { if (x < 9) set.add(x + 1); set.delete(x - 1); return x; }).join());
const map = new Map<any, any>([[1, "a"]]);
show("mapped map", Array.from(map as any, ([k, v]: any) => { if (k < 4) map.set(k + 1, v + v); return k + v; }).join());
const list: any[] = [1, 2, 3];
show("mapped array", Array.from(list, (x: any) => { if (list.length < 6) list.push(x * 10); return x; }).join());
const shrinking: any[] = [1, 2, 3, 4];
show("mapped shrinking array", Array.from(shrinking, (x: any) => { shrinking.pop(); return x; }).join());
const bytes = new Uint8Array([1, 2, 3]);
show("mapped typed array", Array.from(bytes, (x: any, i: number) => { bytes[2] = 9; return x + i; }).join());
let left: any, right: any;
const target: any = { set first(v: any) { left = v; set.clear(); set.add("late"); } };
set.clear(); set.add("a"); set.add("b");
[target.first, right] = set as any;
show("set changes in a pattern", left, right);
const queue = new Set([1]);
const it = queue.values();
it.next(); show("exhausted", it.next().done); queue.add(2); show("stays exhausted", it.next().done);
const expected: string[] = ["string grows in a loop 3 6 16 32 3 6 0 0", "string grows in a pattern a default none a!? a!? a b c abc? abc? a   l o a long enough string", "string iterator xy xytaily 0123456789abcdef 0123456789abcdeftail123456789abcdef", "set in a loop 1 2 3 5 7", "mapped set 1,2,3,5,7,8,9", "mapped map 1a,2aa,3aaaa,4aaaaaaaa", "mapped array 1,2,3,10,20,30", "mapped shrinking array 1,2", "mapped typed array 1,3,11", "set changes in a pattern a late", "exhausted true", "stays exhausted true"];
const wrong: number[] = [];
for (let i = 0; i < expected.length; i++) if (lines[i] !== expected[i]) wrong.push(i);
for (const i of wrong) console.log(i, lines[i]);
console.log("wrong", wrong.join());
