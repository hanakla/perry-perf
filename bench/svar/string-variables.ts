// Time of an element that a variable, a for-of or a parameter holds, by the number of its uses.
const N = 2000; let sink = 0;
function one(x: string): number { return x.length; }
function two(x: string): number { return x.length + x.charCodeAt(0); }
function many(x: string): number { let t = 0; for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); return t; }
function manyKept(x: string, depth: number): number { let t = 0; for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); return depth > 0 ? t + manyKept(x, depth - 1) : t; }
function f0(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length; } return t; }
function f1(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length; } return t; }
function f2(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f3(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f4(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); } return t; }
function f5(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); } return t; }
function f6(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f7(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f8(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += (x + "a").length + (x + "b").length; } return t; }
function f9(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { t += (x + "a").length + (x + "b").length; } return t; }
function f10(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; if (x.startsWith("a")) t += x.slice(1).length; } return t; }
function f11(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { if (x.startsWith("a")) t += x.slice(1).length; } return t; }
function f12(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x = names[i & 3]; t += x.length; } return t; }
function f13(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length; } return t; }
function f14(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length; } return t; }
function f15(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f16(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f17(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f18(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x = names[i & 3]; for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); } return t; }
function f19(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); } return t; }
function f20(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (const x of names) { for (let j = 0; j < x.length; j++) t += x.charCodeAt(j); } return t; }
function f21(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) t += one(names[i & 3]); return t; }
function f22(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) t += two(names[i & 3]); return t; }
function f23(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) t += many(names[i & 3]); return t; }
function f24(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) t += manyKept(names[i & 3], 0); return t; }
function g0(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; t += x.length; } return t; }
function g1(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; t += x.length; } return t; }
function g2(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; t += x.length + x.charCodeAt(0); } return t; }
function g3(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; t += x.length + x.charCodeAt(0); } return t; }
function g4(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function g5(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta"); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
const cases: [string, () => number][] = [
  ["loop by length, literal: length", () => g0("omega")],
  ["loop by length, pushed: length", () => g1("omega")],
  ["loop by length, literal: two uses", () => g2("omega")],
  ["loop by length, pushed: two uses", () => g3("omega")],
  ["loop by length, literal: === twice", () => g4("omega")],
  ["loop by length, pushed: === twice", () => g5("omega")],
  ["let: length", () => f0("omega")],
  ["for of: length", () => f1("omega")],
  ["let: two uses", () => f2("omega")],
  ["for of: two uses", () => f3("omega")],
  ["let: character loop", () => f4("omega")],
  ["for of: character loop", () => f5("omega")],
  ["let: === twice", () => f6("omega")],
  ["for of: === twice", () => f7("omega")],
  ["let: text twice", () => f8("omega")],
  ["for of: text twice", () => f9("omega")],
  ["let: startsWith, slice", () => f10("omega")],
  ["for of: startsWith, slice", () => f11("omega")],
  ["let, no type: length", () => f12("omega")],
  ["let, pushed array: length", () => f13("omega")],
  ["for of, pushed array: length", () => f14("omega")],
  ["let, no type: two uses", () => f15("omega")],
  ["let, pushed array: two uses", () => f16("omega")],
  ["for of, pushed array: two uses", () => f17("omega")],
  ["let, no type: character loop", () => f18("omega")],
  ["let, pushed array: character loop", () => f19("omega")],
  ["for of, pushed array: character loop", () => f20("omega")],
  ["parameter: one", () => f21("omega")],
  ["parameter: two", () => f22("omega")],
  ["parameter: many", () => f23("omega")],
  ["parameter, not inlined: many", () => f24("omega")],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
