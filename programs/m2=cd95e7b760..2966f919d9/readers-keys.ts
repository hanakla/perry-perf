function grown(tail: string) {
  const o = { s: "g".repeat(300) };
  for (let i = 0; i < 9; i++) o.s += "-" + i;
  o.s += tail;
  return o;
}
const a = grown("key"), b = grown("key");
const record: any = { [a.s]: 1 };
record[b.s] += 1;
a.s += "!";
console.log(record[b.s], a.s in record, Object.keys(record)[0].slice(-5));
const map = new Map<string, number>([[b.s, 7]]), set = new Set([b.s]);
console.log(map.get(grown("key").s), set.has(grown("key").s), map.has(a.s));
const stem = "k".repeat(255) + b.s.length, keyed: any = { [stem]: 0 };
keyed[stem + "p"] = 1;
keyed[stem + "p"] += 1;
console.log(Object.keys(keyed).length, keyed[stem + "p"], stem + "p" in keyed, JSON.parse(JSON.stringify(keyed))[stem + "p"]);
switch (b.s) { case grown("key").s: console.log("same case"); break; default: console.log("other case"); }
