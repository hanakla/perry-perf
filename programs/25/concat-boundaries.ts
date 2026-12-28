// Concatenations around the lengths and kinds where the short path gives up: every code unit is checked against pieces joined by Array.prototype.join.
const units = (s: string): string => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return `${s.length}/${h}`; };
const of = (n: number, unit: string): string => unit.repeat(n);
const kept: string[] = [];
let wrong = 0, checked = 0;
function check(label: string, got: string, pieces: any[]): void {
  const want = pieces.map((p) => String(p)).join("");
  checked++;
  if (got !== want || got.length !== want.length || units(got) !== units(want)) { wrong++; console.log("wrong", label, units(got), units(want)); }
  if (checked % 7 === 0) kept.push(got);
}
const sizes = [0, 1, 4, 5, 6, 8, 9, 31, 32, 33, 255, 256, 257, 479, 480, 481, 505, 509, 510, 511, 512, 513, 600, 5000];
const values: any[] = [0, -0, 7, -42, 99999999, 100000000, 1.5, NaN, Infinity, 1e21, true, false, null, undefined, 12n, "", "z", "日", "\ud83d", "\ude00", { toString: () => "obj", valueOf: () => 1 }];
for (const n of sizes) {
  const s = of(n, "k"), w = of(n >> 1, "é");
  for (const v of values) {
    check("s v", `${s}${v}`, [s, v]); check("v s", `${v}${s}`, [v, s]);
    check("a s v", `a${s}${v}`, ["a", s, v]); check("a v s b", `a${v}${s}b`, ["a", v, s, "b"]);
    check("five", `${v}-${s}-${v}`, [v, "-", s, "-", v]); check("w v", `${w}:${v}`, [w, ":", v]);
    check("six", `<${s}${v}${w}${v}>`, ["<", s, v, w, v, ">"]);
  }
}
for (let i = -20; i < 1200; i += 61) {
  check("int", `a${i}b`, ["a", i, "b"]); check("plus", "a" + i + "b", ["a", i, "b"]); check("pair", "user-" + i, ["user-", i]);
  check("small", `a${i}`, ["a", i]); check("end", i + "px", [i, "px"]); check("two", `${i},${i + 1}`, [i, ",", i + 1]);
}
let text = ""; for (const s of kept) text = units(text + s);
console.log(checked, wrong, kept.length, text);
