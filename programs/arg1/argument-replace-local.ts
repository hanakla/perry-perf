// `replace` with an element of an array literal that another function stored an object into.
function store(list: (string | object)[]): void { list[0] = { toString: () => "text" }; }
function run(at: number): void {
  const list: string[] = ["a", "b"];
  store(list);
  console.log("x text".replace(list[at], list[at]));
}
run(0);
