// Time of the common uses of an element of a declared `string[]`, and of a character of a string.
const N = 2000; let sink = 0;
const names: string[] = ["alpha", "beta", "gamma"]; names.push("delta");
const map = new Map<string, number>([["alpha", 1], ["beta", 2], ["gamma", 3], ["delta", 4]]); const set = new Set<string>(["alpha", "beta", "gamma", "delta"]); const letters = new Map<string, number>([["a", 1], ["b", 2]]);
const table: any = { alpha: 1, beta: 2, gamma: 3, delta: 4 }; const chars = "abcdefgh";
function size(name: string): number { return name.length; }
function f0(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += (list[i & 3] + "x").length; } return t; }
function f1(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += ("x" + list[i & 3]).length; } return t; }
function f2(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += ("[" + list[i & 3] + "]").length; } return t; }
function f3(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += (list[i & 3] + list[(i + 1) & 3]).length; } return t; }
function f4(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += `${list[i & 3]}`.length; } return t; }
function f5(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += `x${list[i & 3]}y`.length; } return t; }
function f6(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += `${list[i & 3]}:${i & 7}`.length; } return t; }
function f7(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += map.get(list[i & 3])!; } return t; }
function f8(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (map.has(list[i & 3])) t++; } return t; }
function f9(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { map.set(list[i & 3], i); } return t; }
function f10(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (set.has(list[i & 3])) t++; } return t; }
function f11(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { set.add(list[i & 3]); } return t; }
function f12(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { switch (list[i & 3]) { case "alpha": t += 1; break; case "beta": t += 2; break; case "gamma": t += 3; break; default: t += 4; } } return t; }
function f13(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (list[i & 3] in table) t++; } return t; }
function f14(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += size(list[i & 3]); } return t; }
function f15(list: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += list[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f16(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (list[i & 3]) t++; } return t; }
function f17(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (list[i & 3] === wanted) t++; } return t; }
function f18(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (list[i & 3] !== "beta") t++; } return t; }
function f19(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += (chars[i & 7] + "x").length; } return t; }
function f20(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { switch (chars[i & 7]) { case "a": t += 1; break; case "b": t += 2; break; default: t += 3; } } return t; }
function f21(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { if (chars[i & 7] === "c") t++; } return t; }
function f22(list: string[], wanted: string): number { let t = 0; for (let i = 0; i < N; i++) { t += letters.get(chars[i & 7]) ?? 0; } return t; }
function g0(list: string[], wanted: string): number { let t = 0; const list2 = ["a", "b", "c", "d"].slice(); let s = String(wanted); for (let i = 0; i < N; i++) { s += list2[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function g1(list: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += list[i & 3] ; if (i % 200 === 199) { t += s.length; s = "a start on the heap"; } } return t; }
function g2(list: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s = s + list[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function g3(list: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += list[i & 3] + ","; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function g4(list: string[], wanted: string): number { let t = 0; let s = String(wanted); for (let i = 0; i < N; i++) { s += chars[i & 7]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
const cases: [string, () => number][] = [
  ["names[i] + text", () => f0(names, "delta")],
  ["text + names[i]", () => f1(names, "delta")],
  ["text + names[i] + text", () => f2(names, "delta")],
  ["names[i] + names[j]", () => f3(names, "delta")],
  ["template, one element", () => f4(names, "delta")],
  ["template, element and text", () => f5(names, "delta")],
  ["template, element and number", () => f6(names, "delta")],
  ["map.get", () => f7(names, "delta")],
  ["map.has", () => f8(names, "delta")],
  ["map.set", () => f9(names, "delta")],
  ["set.has", () => f10(names, "delta")],
  ["set.add", () => f11(names, "delta")],
  ["switch", () => f12(names, "delta")],
  ["in", () => f13(names, "delta")],
  ["argument of a function", () => f14(names, "delta")],
  ["s += names[i]", () => f15(names, "delta")],
  ["condition", () => f16(names, "delta")],
  ["=== a parameter", () => f17(names, "delta")],
  ["!== text", () => f18(names, "delta")],
  ["character + text", () => f19(names, "delta")],
  ["character, switch", () => f20(names, "delta")],
  ["character, === text", () => f21(names, "delta")],
  ["character, map.get", () => f22(names, "delta")],
  ["s += names[i], short", () => g0(names, "delta")],
  ["s += names[i], heap", () => g1(names, "delta")],
  ["s = s + names[i]", () => g2(names, "delta")],
  ["s += names[i] + text", () => g3(names, "delta")],
  ["s += character", () => g4(names, "delta")],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
