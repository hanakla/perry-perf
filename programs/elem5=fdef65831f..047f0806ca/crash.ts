function store(list: (string | object)[]): void {
  list[1] = { toString: () => "text" };
}
function run(at: number): void {
  const names: string[] = ["a", "b"];
  store(names);
  const seen = new Set<string>();
  seen.add(names[at]);
  seen.add(names[0]);
  console.log(seen.size, seen.has(names[at]), [...seen].map((name) => typeof name).join());
}
run(1);
