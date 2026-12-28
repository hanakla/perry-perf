// The forms of `tpl-decl.ts` without the clock, to count the calls in their IR.
const three = (n: number): string => "a" + String(n) + "b";
const four = (n: number, s: string): string => "a" + String(n) + s + "b";
const two = (n: number): string => "a" + String(n);
let sum = 0;
for (let i = 0; i < 2000; i++) {
  const n = i % 2 ? i : 1000000 + i * 37;
  sum += two(n).length + three(n).length + four(n, "xy").length;
}
const text = "12" as unknown as number;
console.log(sum, two(text), three(text), four(text, "z"), three(-0), three(NaN), three(1.5));
