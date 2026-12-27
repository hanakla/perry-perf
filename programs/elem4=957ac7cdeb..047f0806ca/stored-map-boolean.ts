// stored: a key or value that is not the string it is declared to be (map-boolean).
const item: object = { toString: () => "text" };
function store(list: (string | object)[]): void { list[1] = item; }
let out = "";
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const m = new Map<string, boolean>(); m.set(names[at], true); m.set(names[0], false); out = m.size + " " + m.get(names[at]) + " " + m.delete(names[at]);
}
run(1);
console.log(out, typeof store);
