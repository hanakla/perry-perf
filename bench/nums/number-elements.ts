// Time of an element of a number[], by where the array comes from.
const N = 2000; let sink = 0;
const four: number[] = [1.5, 2.5, 3.5]; four.push(4.5);
function square(x: number): number { return x * x; }
function f0(list: number[]): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of list) t += x; return t; }
function f1(list: number[]): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of list) t += x * x + 1; return t; }
function f2(list: number[]): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) t += list[j]; return t; }
function f3(list: number[]): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) { const x: number = list[j]; if (x > 2) t += x * 2; } return t; }
function f4(list: number[]): number { let t = 0;  for (let i = 0; i < N; i++) { const x: number = list[i & 3]; t += x * x; } return t; }
function f5(list: number[]): number { let t = 0;  for (let i = 0; i < N; i++) t += square(list[i & 3]); return t; }
function f6(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N / 4; i++) for (const x of list) t += x; return t; }
function f7(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N / 4; i++) for (const x of list) t += x * x + 1; return t; }
function f8(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) t += list[j]; return t; }
function f9(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) { const x: number = list[j]; if (x > 2) t += x * 2; } return t; }
function f10(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { const x: number = list[i & 3]; t += x * x; } return t; }
function f11(other: number[]): number { let t = 0; const list: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) t += square(list[i & 3]); return t; }
function f12(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N / 4; i++) for (const x of list) t += x; return t; }
function f13(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N / 4; i++) for (const x of list) t += x * x + 1; return t; }
function f14(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) t += list[j]; return t; }
function f15(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) { const x: number = list[j]; if (x > 2) t += x * 2; } return t; }
function f16(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N; i++) { const x: number = list[i & 3]; t += x * x; } return t; }
function f17(other: number[]): number { let t = 0; const list: number[] = []; list.push(1.5); list.push(2.5); list.push(3.5); list.push(4.5); for (let i = 0; i < N; i++) t += square(list[i & 3]); return t; }
function f18(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N / 4; i++) for (const x of list) t += x; return t; }
function f19(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N / 4; i++) for (const x of list) t += x * x + 1; return t; }
function f20(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) t += list[j]; return t; }
function f21(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N / 4; i++) for (let j = 0; j < list.length; j++) { const x: number = list[j]; if (x > 2) t += x * 2; } return t; }
function f22(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N; i++) { const x: number = list[i & 3]; t += x * x; } return t; }
function f23(other: number[]): number { let t = 0; const list = other.map((x) => x + 1); for (let i = 0; i < N; i++) t += square(list[i & 3]); return t; }
const cases: [string, () => number][] = [
  ["parameter: for of, sum", () => f0(four)],
  ["parameter: for of, two uses", () => f1(four)],
  ["parameter: loop by length, sum", () => f2(four)],
  ["parameter: loop by length, let", () => f3(four)],
  ["parameter: masked, let", () => f4(four)],
  ["parameter: as a call argument", () => f5(four)],
  ["literal: for of, sum", () => f6(four)],
  ["literal: for of, two uses", () => f7(four)],
  ["literal: loop by length, sum", () => f8(four)],
  ["literal: loop by length, let", () => f9(four)],
  ["literal: masked, let", () => f10(four)],
  ["literal: as a call argument", () => f11(four)],
  ["pushed: for of, sum", () => f12(four)],
  ["pushed: for of, two uses", () => f13(four)],
  ["pushed: loop by length, sum", () => f14(four)],
  ["pushed: loop by length, let", () => f15(four)],
  ["pushed: masked, let", () => f16(four)],
  ["pushed: as a call argument", () => f17(four)],
  ["map: for of, sum", () => f18(four)],
  ["map: for of, two uses", () => f19(four)],
  ["map: loop by length, sum", () => f20(four)],
  ["map: loop by length, let", () => f21(four)],
  ["map: masked, let", () => f22(four)],
  ["map: as a call argument", () => f23(four)],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
