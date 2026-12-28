// Time of an element of a string[] of a field, of the module and of a call result.
const N = 2000; let sink = 0;
class Box { names: string[] = ["alpha", "beta", "gamma", "delta"]; }
const one = new Box(); const two = { names: ["alpha", "beta", "gamma", "delta"] }; const fixed: string[] = ["alpha", "beta", "gamma", "delta"];
function made(): string[] { return ["alpha", "beta", "gamma", "delta"]; }
function f0(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f1(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f2(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f3(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f4(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N; i++) { const x: string = fixed[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f5(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of fixed) { t += x.length + x.charCodeAt(0); } return t; }
function f6(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of fixed) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f7(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (let j = 0; j < fixed.length; j++) { const x: string = fixed[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f8(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = made(); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f9(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = made(); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f10(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = made(); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f11(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = made(); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f12(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N; i++) { const x: string = box.names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f13(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of box.names) { t += x.length + x.charCodeAt(0); } return t; }
function f14(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of box.names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f15(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (let j = 0; j < box.names.length; j++) { const x: string = box.names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f16(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N; i++) { const x: string = bag.names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f17(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of bag.names) { t += x.length + x.charCodeAt(0); } return t; }
function f18(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (const x of bag.names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f19(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0;  for (let i = 0; i < N / 4; i++) for (let j = 0; j < bag.names.length; j++) { const x: string = bag.names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f20(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = box.names; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f21(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = box.names; for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f22(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = box.names; for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f23(wanted: string, box: Box, bag: { names: string[] }): number { let t = 0; const names = box.names; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
const cases: [string, () => number][] = [
  ["literal: let, two uses", () => f0("omega", one, two)],
  ["literal: for of, two uses", () => f1("omega", one, two)],
  ["literal: for of, === twice", () => f2("omega", one, two)],
  ["literal: loop by length, === twice", () => f3("omega", one, two)],
  ["literal of the module: let, two uses", () => f4("omega", one, two)],
  ["literal of the module: for of, two uses", () => f5("omega", one, two)],
  ["literal of the module: for of, === twice", () => f6("omega", one, two)],
  ["literal of the module: loop by length, === twice", () => f7("omega", one, two)],
  ["returned literal: let, two uses", () => f8("omega", one, two)],
  ["returned literal: for of, two uses", () => f9("omega", one, two)],
  ["returned literal: for of, === twice", () => f10("omega", one, two)],
  ["returned literal: loop by length, === twice", () => f11("omega", one, two)],
  ["field of a class: let, two uses", () => f12("omega", one, two)],
  ["field of a class: for of, two uses", () => f13("omega", one, two)],
  ["field of a class: for of, === twice", () => f14("omega", one, two)],
  ["field of a class: loop by length, === twice", () => f15("omega", one, two)],
  ["field of an object: let, two uses", () => f16("omega", one, two)],
  ["field of an object: for of, two uses", () => f17("omega", one, two)],
  ["field of an object: for of, === twice", () => f18("omega", one, two)],
  ["field of an object: loop by length, === twice", () => f19("omega", one, two)],
  ["field in a variable: let, two uses", () => f20("omega", one, two)],
  ["field in a variable: for of, two uses", () => f21("omega", one, two)],
  ["field in a variable: for of, === twice", () => f22("omega", one, two)],
  ["field in a variable: loop by length, === twice", () => f23("omega", one, two)],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
