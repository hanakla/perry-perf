// The nested store loop by a constant key, and the order of a destructured target and next().
type Item = { x: number };
function keyed(op: number, items: Item[]): void {
  switch (op) {
    case 0: const KEY = "x"; break;
    default: for (let r = 0; r < 50; r++) for (let i = 0; i < 256; i++) { const o = items[i]; o[KEY] = r + i; }
  }
}
function declared(items: Item[]): void {
  const KEY = "x";
  for (let r = 0; r < 50; r++) for (let i = 0; i < 256; i++) { const o = items[i]; o[KEY] = r + i; }
}
function nestedKey(op: number, rows: any[]): void {
  switch (op) {
    case 0: const KEY = "x"; break;
    default: for (let i = 0; i < rows.length; i++) for (let j = 0; j < 4; j++) rows[i][KEY] = i + j;
  }
}
const make = (): Item[] => Array.from({ length: 256 }, () => ({ x: -1 }));
const log: string[] = [];
const source = { [Symbol.iterator]() { log.push("iterator"); return { next() { log.push("next"); return { done: false, value: 1 }; }, return() { log.push("return"); return {}; } }; } };
function pattern(op: number, o: any): void {
  switch (op) {
    case 0: const KEY = "x"; break;
    default: [o[KEY]] = source;
  }
}
const t = (run: () => void): string => { try { run(); return "ran"; } catch (e) { return (e as Error).name.slice(0, 3); } };
const a = make(), b = make(), rows = [{}, {}];
const first = t(() => keyed(1, a));
declared(b);
const second = t(() => nestedKey(1, rows));
const third = t(() => pattern(1, {}));
console.log(`keyed:${first},${a[0].x},${a[255].x} declared:${b[0].x},${b[255].x} rows:${second},${JSON.stringify(rows)} pattern:${third},${log.join("+")}`);
export {};
