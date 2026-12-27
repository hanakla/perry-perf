export {};
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name.slice(0, 3); } };
const add = (a: number, b: number) => a + b;
const reads = [() => value, () => make(1), () => new Box().n, () => { count = 1; return "stored"; }, () => SIZES[0], () => plus(1, 2), () => name + "!", () => hoisted(), () => later.x];
const first = reads.map(t).join();
await null;
const second = reads.map(t).join();
const value = 5;
const make = (n: number) => n + 1;
class Box { n = 1; }
let count = 0;
const SIZES = [10, 20, 30];
const plus = add;
const name = "n";
function hoisted() { return value * 2; }
const later = { x: 7 };
console.log(first, "|", second, "|", reads.map(t).join());
