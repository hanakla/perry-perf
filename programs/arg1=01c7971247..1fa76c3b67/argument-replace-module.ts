// `replace` with an element of an array literal that another function stored an object into.
function store(list: (string | object)[]): void { list[0] = { toString: () => "text" }; }
const names: string[] = ["a", "b"];
store(names);
console.log("x text".replace(names[0], names[0]));
