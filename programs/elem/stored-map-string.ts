// stored: a key or value that is not the string it is declared to be (map-string).
const item: object = { toString: () => "text" };
function store(list: (string | object)[]): void { list[1] = item; }
let out = "";
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const m = new Map<string, string>(); m.set(names[at], names[at]); m.set(names[0], names[1]); out = m.size + " " + m.get(names[at]) + " " + [...m.values()].map((x) => typeof x).join();
}
run(1);
console.log(out, typeof store);
