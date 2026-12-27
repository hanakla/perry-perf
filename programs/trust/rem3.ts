const log: string[] = [];
const item = (name: string): any => ({ toString: () => (log.push("convert " + name), name) });
const next = (name: string): string => (log.push("read " + name), name);
const chain = (a: number, b: number): string => "a" + String(a) + next("1") + String(b) + next("2");
console.log(chain(item("p"), item("q")), log.join(", "));
