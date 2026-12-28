// new Map(map) and new Set(set) read the entries of the source, and none of the properties that a program added to it.
class SubMap extends Map<any, any> { label = "sub"; } class SubSet extends Set<any> { label = "sub"; }
const show = (o: any): string => [JSON.stringify(Object.entries(o)), JSON.stringify(Object.values(o)), JSON.stringify(o), JSON.stringify([...o]), o.size, Object.keys(o).join()].join(" ");
const attempt = (f: () => any): string => { try { return String(f()); } catch (e) { return "throws " + (e as Error).name; } };
const add = (o: any): any => { o.name = "users"; o[2] = "two"; o[1] = "one"; o[Symbol("s")] = 1; Object.defineProperty(o, "hidden", { value: 1 }); return o; };
const lines: string[] = [];
for (const [kind, make, copy] of [["Map", () => new Map([["a", 1], ["b", 2]]), (o: any) => new Map(o)], ["SubMap", () => new SubMap([["a", 1]]), (o: any) => new SubMap(o)], ["Map of SubMap", () => new SubMap([["a", 1]]), (o: any) => new Map(o)], ["Set", () => new Set(["a", "b"]), (o: any) => new Set(o)], ["SubSet", () => new SubSet(["a"]), (o: any) => new SubSet(o)], ["empty Map", () => new Map(), (o: any) => new Map(o)], ["empty Set", () => new Set(), (o: any) => new Set(o)]] as [string, () => any, (o: any) => any][]) {
  lines.push(kind + " | source and copy | " + attempt(() => { const o = add(make()), c = copy(o); return show(o) + " / " + show(c); }));
  lines.push(kind + " | copy, then add | " + attempt(() => { const o = add(make()), c = copy(o); c.name = "copy"; o.name = "changed"; if (c.set) c.set("z", 26); else c.add("z"); return show(o) + " / " + show(c); }));
  lines.push(kind + " | copy of a copy | " + attempt(() => show(copy(add(copy(add(make())))))));
  lines.push(kind + " | getter | " + attempt(() => { const o = add(make()); Object.defineProperty(o, "g", { enumerable: true, configurable: true, get() { delete o.name; return copy(o).size; } }); return show(o) + " / " + show(copy(o)); }));
  lines.push(kind + " | own iterator | " + attempt(() => { const o = add(make()); o[Symbol.iterator] = function* () {}; return show(copy(o)) + " " + o.size; }));
  lines.push(kind + " | toJSON | " + attempt(() => { const o = add(make()); o.toJSON = function () { return { copied: copy(this).size }; }; return JSON.stringify({ o, c: copy(o) }) + JSON.stringify([o, copy(o)], null, 1).replaceAll("\n", "~"); }));
}
// Copies that live through collections keep their own properties.
const kept: any[] = [];
for (let i = 0; i < 3000; i++) { const o: any = new Map([[i, "v" + i]]); o.id = i; o.tag = "t" + i; const c: any = new Map(o); c.id = -i; if (i % 50 === 0) kept.push(o, c); }
lines.push("kept | " + kept.map((o) => JSON.stringify(o)).join("") + kept.length);
for (const line of lines) console.log(line);
