// A primitive that becomes text while a fresh string waits behind it. The
// conversion allocates, so it can collect and move the string.
const N = 300_000;
let wrong = 0, total = 0;
const plus = (a: any, s: any): string => "<" + a + s + ">";
const template = (a: any, s: any): string => `<${a}${s}>`;
const fresh = (i: number): string => "fresh-string-" + i;
const kinds: [any, string][] = [[true, "true"], [undefined, "undefined"], [null, "null"], [12345678901234567890n, "12345678901234567890"], [1.5, "1.5"]];
for (let i = 0; i < N; i++) {
  const [value, text] = kinds[i % kinds.length];
  const want = ["<", text, "fresh", "-string-", String(i), ">"].join("");
  const a = plus(value, fresh(i)), b = template(value, fresh(i));
  if (a !== want || b !== want) wrong++;
  total += a.length + b.length;
}
console.log(wrong, total);
