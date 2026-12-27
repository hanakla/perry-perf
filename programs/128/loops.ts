// Loops that use a constant of a switch whose declaration did not run.
const attempt = (name: string, run: () => unknown): void => {
  try {
    console.log(name, String(run()));
  } catch (error) {
    console.log(name, (error as Error).name, (error as Error).message);
  }
};
function double(x: number): number { return x * 2; }

function rounds(op: number, items: { x: number; y: number }[]): string {
  switch (op) {
    case 0:
      const ROUNDS = 3;
      for (let r = 0; r < ROUNDS; r++) for (let i = 0; i < 8; i++) { const o = items[i]; o.x = r + i; }
      break;
    default:
      for (let r = 0; r < ROUNDS; r++) for (let i = 0; i < 8; i++) { const o = items[i]; o.x = r + i; }
  }
  return "done";
}
function counts(op: number, items: { x: number; y: number }[]): string {
  switch (op) {
    case 0:
      const COUNT = 8;
      for (let r = 0; r < 3; r++) for (let i = 0; i < COUNT; i++) { const o = items[i]; o.x = r + i; }
      break;
    default:
      for (let r = 0; r < 3; r++) for (let i = 0; i < COUNT; i++) { const o = items[i]; o.x = r + i; }
  }
  return "done";
}
function keyed(op: number, items: any[]): string {
  switch (op) {
    case 0:
      const KEY = "x";
      for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const o = items[i]; o[KEY] = r + i; }
      break;
    default:
      for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const o = items[i]; o[KEY] = r + i; }
  }
  return "done";
}
function nested(op: number): number {
  const a = new Float64Array(64);
  for (let i = 0; i < 64; i++) a[i] = i;
  let sum = 0;
  switch (op) {
    case 0:
      const WIDTH = 8;
      for (let i = 0; i < 8; i++) { for (let j = 0; j < WIDTH; j++) { sum += a[i * 8 + j]; } }
      break;
    default:
      for (let i = 0; i < 8; i++) { for (let j = 0; j < WIDTH; j++) { sum += a[i * 8 + j]; } }
  }
  return sum;
}
function bound(op: number): number {
  const a = new Float64Array(64);
  let sum = 0;
  switch (op) {
    case 0:
      const N = 64;
      for (let i = 0; i < N; i++) { a[i] = i; sum += a[i]; }
      break;
    default:
      for (let i = 0; i < N; i++) { a[i] = i; sum += a[i]; }
  }
  return sum;
}
function callee(op: number): number {
  const a = new Float64Array(64);
  const b = new Float64Array(64);
  switch (op) {
    case 0:
      const f = double;
      for (let i = 0; i < 64; i++) { a[i] = i; }
      for (let i = 0; i < 64; i++) { b[i] = f(a[i]); }
      break;
    default:
      for (let i = 0; i < 64; i++) { a[i] = i; }
      for (let i = 0; i < 64; i++) { b[i] = f(a[i]); }
  }
  return b[63];
}
function start(op: number): number {
  const a = new Float64Array(64);
  let sum = 0;
  switch (op) {
    case 0:
      const FROM = 4;
      for (let i = FROM; i < 64; i++) { a[i] = i; sum += a[i]; }
      break;
    default:
      for (let i = FROM; i < 64; i++) { a[i] = i; sum += a[i]; }
  }
  return sum;
}
const make = () => Array.from({ length: 8 }, (_, i) => ({ x: -1, y: i }));
for (const op of [0, 1]) {
  for (const [name, run] of [["rounds", rounds], ["counts", counts], ["keyed", keyed]] as const) {
    const items = make();
    attempt(`${name} ${op}`, () => run(op, items));
    console.log(items.map((o) => o.x).join());
  }
  attempt(`nested ${op}`, () => nested(op));
  attempt(`bound ${op}`, () => bound(op));
  attempt(`callee ${op}`, () => callee(op));
  attempt(`start ${op}`, () => start(op));
}
export {};
