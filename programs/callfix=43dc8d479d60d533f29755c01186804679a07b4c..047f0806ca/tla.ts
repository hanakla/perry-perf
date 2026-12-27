export {};
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const first = [t(() => value), t(() => make(1)), t(() => new Box().n), t(() => { value2 = 1; return "stored"; })].join();
await null;
const value = 5;
const make = (n: number) => n + 1;
class Box { n = 1; }
let value2 = 0;
console.log(first, value, make(1), new Box().n, value2);
