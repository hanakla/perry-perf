// stored: a key or value that is not the string it is declared to be (set).
const item: object = { toString: () => "text" };
function store(list: (string | object)[]): void { list[1] = item; }
let out = "";
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const m = new Set<string>(); m.add(names[at]); m.add(names[0]); out = m.size + " " + m.has(names[at]) + " " + [...m].map((x) => typeof x).join();
}
run(1);
console.log(out, typeof store);
