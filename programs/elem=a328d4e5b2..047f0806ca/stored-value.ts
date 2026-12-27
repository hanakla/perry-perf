// stored: a key or value that is not the string it is declared to be (value).
const item: object = { toString: () => "text" };
function store(list: (string | object)[]): void { list[1] = item; }
let out = "";
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const m = new Map<number, string>(); m.set(1, names[at]); m.set(2, names[0]); out = m.size + " " + m.get(1) + " " + typeof m.get(1);
}
run(1);
console.log(out, typeof store);
