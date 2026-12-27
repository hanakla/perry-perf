// The conversion of an operand allocates in a loop, so that a collection can move the string on the
// left and the operand that is converted already.
const count = Number("40");
let kept: any[] = [];
const allocates = (name: string): any => ({
  valueOf() {
    kept = [];
    for (let j = 0; j < count; j++) kept.push({ j, text: name + j });
    return name + "-value-" + kept.length;
  },
});
function append(a: any, b: any, rounds: number): string {
  let s = "a string that is on the heap";
  for (let i = 0; i < rounds; i++) s = s + a + b;
  return s;
}
let bad = 0;
const expected = "a string that is on the heap" + "first-value-40second-value-40".repeat(30);
for (let r = 0; r < 20; r++) if (append(allocates("first"), allocates("second"), 30) !== expected) bad++;
console.log("wrong strings", bad);
