// Time of the uses of an element of an array literal of the same function.
const N = 2000; let sink = 0;
const map = new Map<string, number>();
function square(x: number): number { return x * x; }
function size(x: string): number { return x.length; }
function pick(list: number[], at: number): number { return list[at]; }
function pickText(list: string[], at: number): string { return list[at]; }
function f0(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"];let s = String(wanted); for (let i = 0; i < N; i++) { s += names[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f1(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"];names[1] = wanted;let s = String(wanted); for (let i = 0; i < N; i++) { s += names[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f2(wanted: string): number { let t = 0; const names: string[] = []; names.push("alpha", "beta", "gamma", "delta");let s = String(wanted); for (let i = 0; i < N; i++) { s += names[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f3(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"];let s = String(wanted); for (let i = 0; i < N; i++) { s = s + names[i & 3]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f4(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"];let s = String(wanted); for (let i = 0; i < N; i++) { s += names[i & 3] + ","; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function f5(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { t += nums[i & 3]; } return t; }
function f6(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5];nums[1] = wanted.length; for (let i = 0; i < N; i++) { t += nums[i & 3]; } return t; }
function f7(wanted: string): number { let t = 0; const nums: number[] = []; nums.push(1.5, 2.5, 3.5, 4.5); for (let i = 0; i < N; i++) { t += nums[i & 3]; } return t; }
function f8(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { for (let j = 0; j < nums.length; j++) t += nums[j]; } return t; }
function f9(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { t += nums[i & 3] * nums[(i + 1) & 3]; } return t; }
function f10(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { const x: number = nums[i & 3]; t += x * x; } return t; }
function f11(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { t += square(nums[i & 3]); } return t; }
function f12(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { const x: string = names[i & 3]; t += x.length + x.charCodeAt(0); } return t; }
function f13(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { t += size(names[i & 3]); } return t; }
function f14(wanted: string): number { let t = 0; const nums: number[] = [1.5, 2.5, 3.5, 4.5]; for (let i = 0; i < N; i++) { t += pick(nums, i & 3) * 2; } return t; }
function f15(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { t += pickText(names, i & 3).length; } return t; }
function f16(wanted: string): number { let t = 0; const names: string[] = ["alpha", "beta", "gamma", "delta"]; for (let i = 0; i < N; i++) { map.set(names[i & 3], i); t += map.get(names[(i + 1) & 3]) ?? 0; } return t; }
function f17(wanted: string): number { let t = 0; const m: number[][] = [[1, 2], [3, 4]]; for (let i = 0; i < N; i++) { t += m[i & 1][(i >> 1) & 1]; } return t; }
function f18(wanted: string): number { let t = 0; const ps = [{ x: 1.5, n: "a" }, { x: 2.5, n: "b" }]; for (let i = 0; i < N; i++) { t += ps[i & 1].x * 2 + ps[i & 1].n.length; } return t; }
const cases: [string, () => number][] = [
  ["s += names[i], unwritten", () => f0("omega")],
  ["s += names[i], written", () => f1("omega")],
  ["s += names[i], pushed", () => f2("omega")],
  ["s = s + names[i]", () => f3("omega")],
  ["s += names[i] + text", () => f4("omega")],
  ["sum += nums[i], unwritten", () => f5("omega")],
  ["sum += nums[i], written", () => f6("omega")],
  ["sum += nums[i], pushed", () => f7("omega")],
  ["sum of a loop by length", () => f8("omega")],
  ["product", () => f9("omega")],
  ["let of a number, two uses", () => f10("omega")],
  ["number passed on", () => f11("omega")],
  ["let of a string, two uses", () => f12("omega")],
  ["string passed on", () => f13("omega")],
  ["returned number", () => f14("omega")],
  ["returned string", () => f15("omega")],
  ["Map key", () => f16("omega")],
  ["matrix", () => f17("omega")],
  ["array of objects", () => f18("omega")],
];
for (const [name, f] of cases) {
  for (let r = 0; r < 100; r++) sink += f();
  let b = 1e9; const end = performance.now() + 150;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < 10; r++) sink += f(); b = Math.min(b, (performance.now() - t) / 10 * 1e6 / N); }
  console.log(name.padEnd(40) + b.toFixed(2));
}
if (sink === 0.5) console.log(sink);
