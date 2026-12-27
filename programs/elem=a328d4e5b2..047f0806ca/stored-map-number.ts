// stored: a key or value that is not the string it is declared to be (map-number).
const item: object = { toString: () => "text" };
function store(list: (string | object)[]): void { list[1] = item; }
let out = "";
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const m = new Map<string, number>(); m.set(names[at], 1); m.set(names[0], 2); out = m.size + " " + m.get(names[at]) + " " + m.has(names[at]) + " " + [...m.keys()].map((x) => typeof x).join();
}
run(1);
console.log(out, typeof store);
