// A getter of the source adds a symbol key: the key list is older, so the copy does not have it.
const one = Symbol("one"), two = Symbol("two");
const source = (): any => ({ [one]: 1, get a() { (this as any)[two] = 2; return 0; } });
const symbols = (o: any) => Object.getOwnPropertySymbols(o).map((s) => s.description).join();
const last: any = { head: 1, ...source() };
const first: any = { ...source() };
console.log("leading", symbols(first), "| after a key", symbols(last));
