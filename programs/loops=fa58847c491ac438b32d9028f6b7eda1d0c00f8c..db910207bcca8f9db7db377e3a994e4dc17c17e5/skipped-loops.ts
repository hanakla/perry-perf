// Loops that use a constant of a switch whose declaration did not run. The last line has every result.
type Item = { x: number; y: number };
function double(x: number): number { return x * 2; }
function rounds(op: number, items: Item[]): void {
  switch (op) {
    case 0: const ROUNDS = 50; break;
    default: for (let r = 0; r < ROUNDS; r++) for (let i = 0; i < 256; i++) { const o = items[i]; o.x = r + i; }
  }
}
function counts(op: number, items: Item[]): void {
  switch (op) {
    case 0: const COUNT = 256; break;
    default: for (let r = 0; r < 50; r++) for (let i = 0; i < COUNT; i++) { const o = items[i]; o.x = r + i; }
  }
}
function plain(items: Item[]): void {
  for (let r = 0; r < 50; r++) for (let i = 0; i < 256; i++) { const o = items[i]; o.x = r + i; }
}
function nested(op: number, items: Item[]): void {
  const a = new Float64Array(4096);
  let sum = 0;
  switch (op) {
    case 0: const WIDTH = 64; break;
    default: for (let i = 0; i < 64; i++) { for (let j = 0; j < WIDTH; j++) { sum += a[i * 64 + j]; } }
  }
  items[0].x = sum;
}
function callee(op: number, items: Item[]): void {
  const a = new Float64Array(64);
  const b = new Float64Array(64);
  switch (op) {
    case 0: const f = double; break;
    default: for (let i = 0; i < 64; i++) { b[i] = f(a[i]); }
  }
  items[0].x = b[63];
}
function calleeRead(op: number, items: Item[]): void {
  const a = new Float64Array(64);
  let sum = 0;
  switch (op) {
    case 0: const f = double; break;
    default: for (let i = 0; i < 64; i++) { sum += f(a[i]); }
  }
  items[0].x = sum;
}
function index(op: number, items: Item[]): void {
  const a = new Float64Array(256);
  let sum = 0;
  switch (op) {
    case 0: const FROM = 64; break;
    default: for (let i = 0; i < 64; i++) { sum += a[i + FROM]; }
  }
  items[0].x = sum;
}
const make = (): Item[] => Array.from({ length: 256 }, (_, i) => ({ x: -1, y: i }));
const all: string[] = [];
const forms: [string, (op: number, items: Item[]) => void][] = [
  ["rounds", rounds], ["counts", counts], ["nested", nested], ["callee", callee], ["calleeRead", calleeRead], ["index", index],
];
for (const [name, run] of forms) {
  const items = make();
  let result = "ran";
  try { run(1, items); } catch (error) { result = (error as Error).name.slice(0, 3); }
  all.push(`${name}:${result}${items[0].x === -1 ? "" : "!"}`);
}
const items = make();
plain(items);
console.log(items[0].x, items[255].x);
console.log(all.join(" "));
export {};
