// Time of an element of a string[] that no array literal made, by where the array comes from.
const N = 2000; let sink = 0;
const four: string[] = ["alpha", "beta", "gamma"]; four.push("del" + "ta"); const record: any = { alpha: 1, beta: 2, gamma: 3, delta: 4 };
function f0(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = text.split(","); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f1(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = text.split(","); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f2(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = text.split(","); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f3(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = text.split(","); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f4(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = line.split(","); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f5(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = line.split(","); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f6(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = line.split(","); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f7(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = line.split(","); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f8(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = Object.keys(table); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f9(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = Object.keys(table); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f10(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = Object.keys(table); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f11(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = Object.keys(table); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f12(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.map((x) => x + "a"); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f13(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.map((x) => x + "a"); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f14(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.map((x) => x + "a"); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f15(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.map((x) => x + "a"); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f16(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.filter((x) => x.length > 1); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f17(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.filter((x) => x.length > 1); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f18(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.filter((x) => x.length > 1); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f19(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.filter((x) => x.length > 1); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f20(wanted: string, line: string, names: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta";  for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f21(wanted: string, line: string, names: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta";  for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f22(wanted: string, line: string, names: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta";  for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f23(wanted: string, line: string, names: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta";  for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f24(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.slice(); for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f25(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.slice(); for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f26(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.slice(); for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f27(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = list.slice(); for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f28(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = [...list]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f29(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = [...list]; for (let i = 0; i < N / 4; i++) for (const x of names) { t += x.length + x.charCodeAt(0); } return t; }
function f30(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = [...list]; for (let i = 0; i < N / 4; i++) for (const x of names) { if (x === wanted) t++; if (x === "beta") t++; } return t; }
function f31(wanted: string, line: string, list: string[], table: any): number { let t = 0; const text = "alpha,beta,gamma,delta"; const names = [...list]; for (let i = 0; i < N / 4; i++) for (let j = 0; j < names.length; j++) { const x: string = names[j]; if (x === wanted) t++; if (x === "beta") t++; } return t; }
const cases: [string, () => number][] = [
  ["split of a string: let, two uses", () => f0("omega", four.join(","), four, record)],
  ["split of a string: for of, two uses", () => f1("omega", four.join(","), four, record)],
  ["split of a string: for of, === twice", () => f2("omega", four.join(","), four, record)],
  ["split of a string: loop by length, === twice", () => f3("omega", four.join(","), four, record)],
  ["split of a parameter: let, two uses", () => f4("omega", four.join(","), four, record)],
  ["split of a parameter: for of, two uses", () => f5("omega", four.join(","), four, record)],
  ["split of a parameter: for of, === twice", () => f6("omega", four.join(","), four, record)],
  ["split of a parameter: loop by length, === twice", () => f7("omega", four.join(","), four, record)],
  ["Object.keys: let, two uses", () => f8("omega", four.join(","), four, record)],
  ["Object.keys: for of, two uses", () => f9("omega", four.join(","), four, record)],
  ["Object.keys: for of, === twice", () => f10("omega", four.join(","), four, record)],
  ["Object.keys: loop by length, === twice", () => f11("omega", four.join(","), four, record)],
  ["map: let, two uses", () => f12("omega", four.join(","), four, record)],
  ["map: for of, two uses", () => f13("omega", four.join(","), four, record)],
  ["map: for of, === twice", () => f14("omega", four.join(","), four, record)],
  ["map: loop by length, === twice", () => f15("omega", four.join(","), four, record)],
  ["filter: let, two uses", () => f16("omega", four.join(","), four, record)],
  ["filter: for of, two uses", () => f17("omega", four.join(","), four, record)],
  ["filter: for of, === twice", () => f18("omega", four.join(","), four, record)],
  ["filter: loop by length, === twice", () => f19("omega", four.join(","), four, record)],
  ["parameter: let, two uses", () => f20("omega", four.join(","), four, record)],
  ["parameter: for of, two uses", () => f21("omega", four.join(","), four, record)],
  ["parameter: for of, === twice", () => f22("omega", four.join(","), four, record)],
  ["parameter: loop by length, === twice", () => f23("omega", four.join(","), four, record)],
  ["slice: let, two uses", () => f24("omega", four.join(","), four, record)],
  ["slice: for of, two uses", () => f25("omega", four.join(","), four, record)],
  ["slice: for of, === twice", () => f26("omega", four.join(","), four, record)],
  ["slice: loop by length, === twice", () => f27("omega", four.join(","), four, record)],
  ["spread: let, two uses", () => f28("omega", four.join(","), four, record)],
  ["spread: for of, two uses", () => f29("omega", four.join(","), four, record)],
  ["spread: for of, === twice", () => f30("omega", four.join(","), four, record)],
  ["spread: loop by length, === twice", () => f31("omega", four.join(","), four, record)],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
