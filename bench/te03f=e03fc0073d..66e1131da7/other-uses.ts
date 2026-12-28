// Time of the other uses of an element of a declared `string[]`.
const N = 2000; let sink = 0;
class Person { name: string; constructor(name: string) { this.name = name; } }
const texts = ["ab,cd,ef,gh", "ij,kl,mn,op", " qr,st,uv,wx", "ab,yz,ab,yz "].map((x) => x + String(sink || "")); const people = texts.map((x) => new Person(x)); const rows = texts.map((name) => ({ name }));
const digits: string[] = ["12", "345", "6", "7890"].slice(); const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
const map = new Map<string, number>(texts.map((x, k) => [x.trim(), k] as [string, number])); const table: any = {}; for (const x of texts) table[x.trim()] = 1;
function f0(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3][i & 7].length; } return t; }
function f1(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { if (lines[i & 3][i & 7] === "a") t++; } return t; }
function f2(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { if (lines[i & 3][i & 7] < "c") t++; } return t; }
function f3(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].split(",").length; } return t; }
function f4(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].split(",")[0].length; } return t; }
function f5(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const parts = lines[i & 3].split(","); for (let j = 0; j < parts.length; j++) t += parts[j].length; } return t; }
function f6(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { for (const part of lines[i & 3].split(",")) t += part.length; } return t; }
function f7(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].split(",").join(";").length; } return t; }
function f8(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].trim().length; } return t; }
function f9(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].trim(); if (u === wanted) t++; } return t; }
function f10(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].trim(); t += (u + "x").length; } return t; }
function f11(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].trim(); t += map.get(u) ?? 0; } return t; }
function f12(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].trim(); t += u.charCodeAt(1); } return t; }
function f13(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].trim(); t += table[u]; } return t; }
function f14(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { if (lines[i & 3].slice(0, 2) === "ab") t++; } return t; }
function f15(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += (lines[i & 3].slice(1) + "x").length; } return t; }
function f16(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].toUpperCase(); t += u.length + u.charCodeAt(0); } return t; }
function f17(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { if (lines[i & 3].startsWith("ab")) t++; } return t; }
function f18(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { if (lines[i & 3].includes(",")) t++; } return t; }
function f19(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].replace(",", ";").length; } return t; }
function f20(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += numbers[lines[i & 3].charCodeAt(0) & 7]; } return t; }
function f21(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { const u = lines[i & 3].charAt(1); if (u === "b") t++; } return t; }
function f22(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += lines[i & 3].concat("x").length; } return t; }
function f23(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += Number(digits[i & 3]); } return t; }
function f24(lines: string[], wanted: string): number { let t = 0;  for (let i = 0; i < N; i++) { t += parseInt(digits[i & 3], 10); } return t; }
function f25(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += lines[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f26(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s = s + lines[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f27(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += people[i & 3].name; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f28(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += rows[i & 3].name; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f29(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += wanted[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f30(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += lines[i & 3] + ";"; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f31(lines: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += `${lines[i & 3]};`; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
const cases: [string, () => number][] = [
  ["names[i][j]", () => f0(texts, texts[1])],
  ["names[i][j] === text", () => f1(texts, texts[1])],
  ["names[i][j] < text", () => f2(texts, texts[1])],
  ["split, length", () => f3(texts, texts[1])],
  ["split, first part", () => f4(texts, texts[1])],
  ["split, let and loop", () => f5(texts, texts[1])],
  ["split, for of", () => f6(texts, texts[1])],
  ["split, join", () => f7(texts, texts[1])],
  ["trim, length", () => f8(texts, texts[1])],
  ["trim, let, ===", () => f9(texts, texts[1])],
  ["trim, let, + text", () => f10(texts, texts[1])],
  ["trim, let, map.get", () => f11(texts, texts[1])],
  ["trim, let, charCodeAt", () => f12(texts, texts[1])],
  ["trim, let, object key", () => f13(texts, texts[1])],
  ["slice === text", () => f14(texts, texts[1])],
  ["slice + text", () => f15(texts, texts[1])],
  ["toUpperCase, let, two uses", () => f16(texts, texts[1])],
  ["startsWith", () => f17(texts, texts[1])],
  ["includes", () => f18(texts, texts[1])],
  ["replace", () => f19(texts, texts[1])],
  ["charCodeAt as an index", () => f20(texts, texts[1])],
  ["charAt, let, ===", () => f21(texts, texts[1])],
  ["concat method", () => f22(texts, texts[1])],
  ["Number of an element", () => f23(texts, texts[1])],
  ["parseInt of an element", () => f24(texts, texts[1])],
  ["s += names[i]", () => f25(texts, texts[1])],
  ["s = s + names[i]", () => f26(texts, texts[1])],
  ["s += obj.name", () => f27(texts, texts[1])],
  ["s += this-free field of a literal", () => f28(texts, texts[1])],
  ["s += text[i]", () => f29(texts, texts[1])],
  ["s += names[i] + text", () => f30(texts, texts[1])],
  ["s += template", () => f31(texts, texts[1])],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
