// The text of a primitive is allocated while a fresh string waits behind it.
// The text is long, so nearly every collection happens inside that allocation.
const digits = "7".repeat(12_000);
const huge: any = BigInt(digits);
const join = (a: any, s: any): string => "<" + a + s + ">";
const four = (a: any, s: any, b: any): string => "<" + a + s + b + s + ">";
let wrong = 0, first = "";
for (let i = 0; i < 6000; i++) {
  const s = "fresh-string-" + i;
  const text = i % 2 ? join(huge, s) : four(huge, s, huge);
  const tail = "fresh-string-" + i + ">";
  const middle = text.slice(12_001, 12_001 + s.length);
  if (!text.endsWith(tail) || middle !== s) { wrong++; if (first === "") first = i + " " + JSON.stringify(middle) + " " + JSON.stringify(text.slice(-tail.length)); }
}
console.log(wrong, first);
